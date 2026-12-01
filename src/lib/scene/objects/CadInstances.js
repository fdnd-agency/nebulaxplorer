import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { toFloat32Array } from '../geometry.js'
import { findAncestor, isVisibleWithin } from '../objectTree.js'
import { getOrCreate } from '../../utils/getOrCreate.js'

// Performance: the CAD model has about 1800 separate meshes, which would be
// as many draw calls per frame. Meshes that share geometry and material (bolts,
// panels, detector modules) become one InstancedMesh, the rest are merged per
// material and component, which gives about 150 draw calls. The original meshes
// stay (hidden) for picking and highlights; `sync` keeps the batches in step
// with what is visible and highlighted.
//
// Parts that can't be seen from outside are marked `insideOnly` in the model
// (scripts/mark-inside-parts.mjs). They get their own batches, which are only
// drawn when the model's `userData.showInside` is on: in the interior view or
// while the other parts are see-through ghosts.

// Groups with this many meshes or fewer are merged instead of instanced
const largestMergedGroup = 8
// The layer of the original meshes: the camera does not draw it, but the
// raycaster for picking still sees it
const sourceLayer = 1

export function createCadInstances(root, getComponent) {
	const { groups, sources } = collectSources(root, getComponent)
	const renderRoot = new THREE.Group()
	const batches = createBatches(groups, getComponent)

	renderRoot.name = 'CAD render instances'
	renderRoot.matrixAutoUpdate = false
	for (const batch of batches) addBatch(renderRoot, batch, getComponent)
	root.add(renderRoot)
	sync()

	return {
		sync,
		renderRoot,
		stats: {
			sourceMeshes: sources.length,
			instancedMeshes: batches
				.filter((batch) => batch.instanced)
				.reduce((sum, batch) => sum + batch.entries.length, 0),
			batches: batches.length,
		},
		dispose,
	}

	function sync() {
		if (!root.visible) return

		for (const batch of batches) syncBatch(batch, root)
	}

	function dispose() {
		for (const source of sources) source.mesh.layers.mask = source.mask
		for (const batch of batches) disposeBatch(batch)
		root.remove(renderRoot)
	}
}

// Every mesh of the model with its matrix inside the model, grouped by
// geometry, material and component
function collectSources(root, getComponent) {
	const groups = new Map()
	const sources = []
	const inverseRoot = getInverseWorldMatrix(root)

	root.traverse((mesh) => {
		if (!mesh.isMesh || mesh.isInstancedMesh) return

		const matrix = new THREE.Matrix4().multiplyMatrices(
			inverseRoot,
			mesh.matrixWorld,
		)

		// Mirrored meshes and meshes with several materials stay as they are
		if (matrix.determinant() <= 0 || Array.isArray(mesh.material)) return

		const insideOnly = Boolean(findAncestor(mesh, isInsideOnly, root))
		const key = `${mesh.geometry.uuid}/${mesh.material.uuid}/${getComponent(mesh) ?? 'other'}/${insideOnly}`
		const entry = {
			mesh,
			matrix,
			mask: mesh.layers.mask,
			insideOnly,
			visible: undefined,
		}

		getOrCreate(groups, key, () => []).push(entry)
		sources.push(entry)
	})

	return { groups, sources }
}

function isInsideOnly(object) {
	return object.userData.insideOnly === true
}

function getInverseWorldMatrix(object) {
	object.updateWorldMatrix(true, true)

	return object.matrixWorld.clone().invert()
}

// Large groups become one InstancedMesh each; small groups with the same
// material, component and attributes are merged into one mesh
function createBatches(groups, getComponent) {
	const instanced = []
	const merged = new Map()

	for (const entries of groups.values()) {
		if (isMergeable(entries, getComponent))
			getOrCreate(
				merged,
				getMergeKey(entries[0], getComponent),
				() => [],
			).push(...entries)
		else instanced.push(createInstancedBatch(entries))
	}

	return [
		...instanced,
		...[...merged.values()]
			.map((entries) => createMergedBatch(entries))
			.filter(Boolean),
	]
}

function isMergeable(entries, getComponent) {
	const first = entries[0].mesh

	return (
		entries.length <= largestMergedGroup &&
		!first.geometry.groups.length &&
		getComponent(first) !== 'solarPanel'
	)
}

function getMergeKey({ mesh, insideOnly }, getComponent) {
	const attributes = Object.entries(mesh.geometry.attributes)
		.map(
			([name, attribute]) =>
				`${name}:${attribute.itemSize}:${attribute.normalized}`,
		)
		.sort()
		.join(',')

	return `${mesh.material.uuid}/${getComponent(mesh) ?? 'other'}/${Boolean(mesh.geometry.index)}/${insideOnly}/${attributes}`
}

function createInstancedBatch(entries) {
	const first = entries[0].mesh
	const mesh = new THREE.InstancedMesh(
		first.geometry.clone(),
		first.material,
		entries.length,
	)

	mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

	return { mesh, entries, instanced: true }
}

// Returns null when the geometries cannot be merged
function createMergedBatch(entries) {
	const parts = entries.map((entry) =>
		toFloat32Geometry(entry.mesh.geometry).applyMatrix4(entry.matrix),
	)
	const geometry = parts.length === 1 ? parts[0] : mergeGeometries(parts)

	if (!geometry) {
		for (const part of parts) part.dispose()
		return null
	}

	return {
		mesh: new THREE.Mesh(geometry, entries[0].mesh.material),
		entries,
		parts,
		fullGeometry: geometry,
		instanced: false,
	}
}

// Merged meshes need the same attribute types: the compressed integers of
// the models become plain floats
function toFloat32Geometry(source) {
	const geometry = source.clone()

	for (const [name, attribute] of Object.entries(geometry.attributes))
		geometry.setAttribute(
			name,
			new THREE.Float32BufferAttribute(
				toFloat32Array(attribute),
				attribute.itemSize,
			),
		)

	return geometry
}

// The batches are drawn instead of the original meshes, which move to a
// layer the camera does not draw. Picking uses the originals (raycast is off).
function addBatch(renderRoot, { mesh, entries }, getComponent) {
	mesh.name = `Render batch: ${entries[0].mesh.name}`
	mesh.userData.renderBatch = true
	mesh.userData.cadComponent = getComponent(entries[0].mesh)
	mesh.matrixAutoUpdate = false
	mesh.raycast = () => {}
	for (const entry of entries) entry.mesh.layers.set(sourceLayer)
	renderRoot.add(mesh)
}

// A batch shows only the original meshes that are visible, with the material
// of the first one (which is the highlight or ghost material while a
// component is selected)
function syncBatch(batch, root) {
	const changed = updateVisibility(batch.entries, root)
	const visibleEntries = batch.entries.filter((entry) => entry.visible)

	batch.mesh.material =
		visibleEntries[0]?.mesh.material ?? batch.entries[0].mesh.material
	if (!changed) return

	batch.mesh.visible = visibleEntries.length > 0
	if (batch.instanced) updateInstances(batch.mesh, visibleEntries)
	else if (visibleEntries.length)
		updateMergedGeometry(batch, visibleEntries.length)
}

// Returns whether any entry turned visible or hidden
function updateVisibility(entries, root) {
	let changed = false

	for (const entry of entries) {
		const visible = isDrawn(entry, root)

		if (entry.visible !== visible) {
			entry.visible = visible
			changed = true
		}
	}

	return changed
}

function isDrawn(entry, root) {
	return (
		isVisibleWithin(entry.mesh, root) &&
		(!entry.insideOnly || root.userData.showInside === true)
	)
}

function updateInstances(mesh, visibleEntries) {
	visibleEntries.forEach((entry, index) =>
		mesh.setMatrixAt(index, entry.matrix),
	)
	mesh.count = visibleEntries.length
	mesh.instanceMatrix.needsUpdate = true
	if (mesh.count) {
		mesh.computeBoundingBox()
		mesh.computeBoundingSphere()
	}
}

function updateMergedGeometry(batch, visibleCount) {
	const previous = batch.mesh.geometry

	batch.mesh.geometry =
		visibleCount === batch.entries.length
			? batch.fullGeometry
			: mergeGeometries(
					batch.parts.filter(
						(_, index) => batch.entries[index].visible,
					),
				)
	if (previous !== batch.fullGeometry && previous !== batch.mesh.geometry)
		previous.dispose()
}

function disposeBatch(batch) {
	if (batch.instanced) {
		batch.mesh.dispose()
		batch.mesh.geometry.dispose()
		return
	}
	if (batch.mesh.geometry !== batch.fullGeometry)
		batch.mesh.geometry.dispose()
	batch.fullGeometry.dispose()
	for (const part of batch.parts)
		if (part !== batch.fullGeometry) part.dispose()
}
