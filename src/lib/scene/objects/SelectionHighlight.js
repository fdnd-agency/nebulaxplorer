import * as THREE from 'three'
import { mapMaterials } from '../materials.js'
import { getOrCreate } from '../../utils/getOrCreate.js'

// The selected component keeps its own CAD colours with a soft orange glow;
// everything else becomes a translucent grey "ghost", so the selection stands
// out without hiding where it sits. Materials are made once and reused.
// Ghosts are drawn front to back and hide what is behind them, so only the
// nearest layer shows: dozens of layers on top of each other turn into a grey
// haze in which no shape can be recognised.
const highlightColor = new THREE.Color(0xffaa70)
const ghostColor = new THREE.Color(0x607080)

// The glow is brightest at the edges of a part (a rim light), added to the
// emissive light of three.js's own standard shader
const RIM_UNIFORM_SHADER = 'uniform vec3 selectionColor;\n'
const RIM_FRAGMENT_SHADER = `#include <emissivemap_fragment>
	float selectionRim = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
	totalEmissiveRadiance += selectionColor * selectionRim * 0.9;`

export function createSelectionHighlight(root, { ghostOpacity = 0.26 } = {}) {
	const originals = new Map()
	const temporaryMaterials = new Set()
	const glowing = new Map()
	const ghosted = new Map()
	const previewed = new Map()

	root.traverse((object) => {
		if ((object.isMesh || object.isLine) && object.material)
			originals.set(object, object.material)
	})

	return {
		apply,
		clear,
		preview,
		clearPreview,
		dispose,
	}

	// Every mesh glows (selected) or becomes a ghost (the rest)
	function apply(meshes) {
		const selected = new Set(meshes)

		clear()
		if (!selected.size) return
		for (const [object, source] of originals)
			object.material = getMaterials(source, selected.has(object))
	}

	// A component under the pointer glows too, until the pointer leaves
	function preview(meshes) {
		clearPreview()
		for (const object of meshes) {
			const source = originals.get(object)

			if (!source) continue

			previewed.set(object, object.material)
			object.material = getMaterials(source, true)
		}
	}

	function clearPreview() {
		for (const [object, material] of previewed) object.material = material
		previewed.clear()
	}

	function clear() {
		previewed.clear()
		for (const [object, material] of originals) object.material = material
	}

	function dispose() {
		clear()
		for (const material of temporaryMaterials) material.dispose()
		temporaryMaterials.clear()
		glowing.clear()
		ghosted.clear()
	}

	function getMaterials(source, active) {
		return mapMaterials(source, (base) => getMaterial(base, active))
	}

	function getMaterial(base, active) {
		return getOrCreate(active ? glowing : ghosted, base, () =>
			createTemporaryMaterial(base, active),
		)
	}

	function createTemporaryMaterial(base, active) {
		const material = active
			? createGlowMaterial(base)
			: createGhostMaterial(base, ghostOpacity)

		temporaryMaterials.add(material)

		return material
	}
}

function createGlowMaterial(base) {
	const material = base.clone()

	material.userData.selectionHighlight = true
	material.color?.lerp(
		highlightColor,
		material.isLineBasicMaterial ? 0.85 : 0.28,
	)
	if (material.emissive) {
		material.emissive.copy(highlightColor)
		material.emissiveIntensity = Math.max(
			material.emissiveIntensity ?? 0,
			0.42,
		)
	}
	if (material.isMeshStandardMaterial || material.isMeshPhysicalMaterial)
		addRimLight(material)

	return material
}

function addRimLight(material) {
	material.onBeforeCompile = (shader) => {
		shader.uniforms.selectionColor = { value: highlightColor.clone() }
		shader.fragmentShader = RIM_UNIFORM_SHADER + shader.fragmentShader
		shader.fragmentShader = shader.fragmentShader.replace(
			'#include <emissivemap_fragment>',
			RIM_FRAGMENT_SHADER,
		)
	}
	material.customProgramCacheKey = () => 'nebula-selection-rim-v1'
}

function createGhostMaterial(base, ghostOpacity) {
	const material = base.clone()

	material.color?.lerp(ghostColor, 0.85)
	material.metalness = 0.1
	material.roughness = 0.8
	material.transparent = true
	material.opacity = base.opacity * ghostOpacity
	material.depthWrite = true
	material.forceSinglePass = true
	material.userData.ghost = true

	return material
}

// For renderer.setTransparentSort: three.js's own order (back to front), with
// the ghosts after the other transparent objects and front to back among
// themselves
export function sortGhostsFrontToBack(a, b) {
	if (a.groupOrder !== b.groupOrder) return a.groupOrder - b.groupOrder
	if (a.renderOrder !== b.renderOrder) return a.renderOrder - b.renderOrder

	const aGhost = Boolean(a.material.userData.ghost)
	const bGhost = Boolean(b.material.userData.ghost)

	if (aGhost !== bGhost) return aGhost ? 1 : -1
	if (aGhost && a.z !== b.z) return a.z - b.z
	if (!aGhost && a.z !== b.z) return b.z - a.z

	return a.id - b.id
}
