import * as THREE from 'three'
import { createSelectionHighlight } from './SelectionHighlight.js'
import { createModelLoader } from '../modelLoader.js'
import { findObjects } from '../objectTree.js'
import { getOrCreate } from '../../utils/getOrCreate.js'

// A schematic of the X-ray optics (Wolter mirrors): three nested mirror shells,
// drawn from simple profiles (radius, height) in scene units rather than CAD, so
// the path of the X-rays is easy to follow. The real CAD parts (fpm, fpcm,
// primary, secondary in assets/models/cad) are shown by createPartViewer.
const shellRadii = [0.48, 0.63, 0.78]
// The height of the focus, where the detector sits
const focusHeight = -2.5
// A ray dot takes this long (ms) from the top to the detector
const rayDuration = 1800
const ghostOpacity = 0.16

// Where the numbered markers sit, in the schematic's own coordinates
const anchors = {
	primary: new THREE.Vector3(-0.8, 0.72, 0),
	secondary: new THREE.Vector3(0.71, -0.36, 0),
	rays: new THREE.Vector3(0.48, 1.4, 0),
	tube: new THREE.Vector3(0.23, -2.02, 0),
	fpcm: new THREE.Vector3(-0.19, -2.5, 0),
	fpm: new THREE.Vector3(0.06, -2.5, 0),
}

const partUrls = {
	fpm: new URL('../../assets/models/cad/fpm.glb', import.meta.url).href,
	fpcm: new URL('../../assets/models/cad/fpcm.glb', import.meta.url).href,
	primary: new URL('../../assets/models/cad/primary.glb', import.meta.url)
		.href,
	secondary: new URL('../../assets/models/cad/secondary.glb', import.meta.url)
		.href,
}

export function createOptics(scene) {
	const { root, rays, rayDots, rayPaths } = createOpticsModel()
	const selection = createSelectionHighlight(root, { ghostOpacity })
	let playing = false

	scene.add(root)

	return {
		root,
		show,
		hide,
		select: (component) => selection.apply(getMeshes(component)),
		preview: (component) =>
			selection.preview(component ? getMeshes(component) : []),
		getAnchor,
		clearSelection: () => selection.clear(),
		setPlaying: (value) => {
			playing = value
		},
		isAnimating: () => root.visible && rays.visible && playing,
		hasRays: () => rays.visible,
		update,
	}

	function show(showRays = false) {
		selection.clear()
		root.visible = true
		rays.visible = showRays
		playing = false
		update(0)
	}

	function hide() {
		selection.clear()
		root.visible = false
		playing = false
	}

	// Moves every ray dot along its path
	function update(time) {
		rayDots.forEach((dot, index) => {
			const progress = (time / rayDuration + index * 0.13) % 1

			placeOnPath(dot, rayPaths[index], progress)
		})
	}

	function getMeshes(component) {
		return findObjects(
			root,
			(object) =>
				(object.isMesh || object.isLine) &&
				object.userData.component === component,
		)
	}

	function getAnchor(component) {
		const anchor = anchors[component]

		if (!anchor) return null

		root.updateWorldMatrix(true, false)

		return root.localToWorld(anchor.clone())
	}
}

// The real CAD parts of the optics, loaded when they are first shown
export function createPartViewer(scene) {
	const cache = new Map()
	const loaded = new Map()
	const highlights = new Map()
	let active = null

	return {
		getComponent: (mesh) =>
			mesh?.userData.opticalComponent ??
			active?.userData.opticalComponent,
		getActive: () => active,
		isLoaded: (key) => loaded.has(key),
		getLoaded: (key) => loaded.get(key) ?? null,
		hide,
		load,
		show,
		highlight,
		highlightAll,
		clearSelection,
	}

	function hide() {
		if (!active) return

		highlights.get(active)?.clear()
		active.visible = false
	}

	function show(root) {
		hide()
		active = root
		root.visible = true
	}

	async function load(key) {
		if (!partUrls[key]) throw new Error('Unknown CAD part')

		return getOrCreate(cache, key, loadPart)
	}

	function loadPart(key) {
		return createModelLoader()
			.loadAsync(partUrls[key])
			.then((gltf) => addPart(key, gltf.scene))
			.catch((error) => {
				cache.delete(key)
				throw error
			})
	}

	function addPart(key, root) {
		root.userData.opticalComponent = key
		root.traverse((object) => {
			if (object.isMesh) object.userData.opticalComponent = key
		})
		root.visible = false
		scene.add(root)
		getHighlight(root)
		loaded.set(key, root)

		return root
	}

	function highlight(meshes) {
		if (active) getHighlight(active).apply(meshes)
	}

	function highlightAll() {
		if (active) highlight(findObjects(active, (object) => object.isMesh))
	}

	function clearSelection() {
		if (active) highlights.get(active)?.clear()
	}

	function getHighlight(root) {
		return getOrCreate(highlights, root, () =>
			createSelectionHighlight(root, { ghostOpacity }),
		)
	}
}

// The schematic: per mirror radius two shells (primary and secondary) and two
// X-rays, then the detector, the stray-light tube and the camera housing
function createOpticsModel() {
	const root = new THREE.Group()
	const rays = new THREE.Group()
	const rayDots = []
	const rayPaths = []
	const shellMaterial = new THREE.MeshStandardMaterial({
		color: 0xbad3e7,
		metalness: 0.25,
		roughness: 0.45,
		side: THREE.DoubleSide,
	})

	root.name = 'WolterExplanation'
	root.visible = false
	for (const radius of shellRadii) {
		root.add(...createMirrorShells(radius, shellMaterial))
		for (const sign of [-1, 1]) {
			const path = createRayPath(radius, sign)
			const line = createRayLine(path)
			const dot = createRayDot()

			rays.add(line, dot)
			rayPaths.push(path)
			rayDots.push(dot)
		}
	}
	root.add(
		createDetector(),
		createTube(shellMaterial),
		createCameraHousing(shellMaterial),
		rays,
	)

	return { root, rays, rayDots, rayPaths }
}

// A mirror shell is a curve turned around the optical axis: the primary
// mirror is its upper part, the secondary its lower part
function createMirrorShells(radius, material) {
	const profile = [
		new THREE.Vector2(radius * 1.03, 1),
		new THREE.Vector2(radius, 0.45),
		new THREE.Vector2(radius * 0.92, -0.2),
		new THREE.Vector2(radius * 0.87, -0.55),
	]

	return [
		createShell(profile.slice(0, 3), material, 'primary'),
		createShell(profile.slice(2), material, 'secondary'),
	]
}

function createShell(points, material, component) {
	const shell = new THREE.Mesh(
		new THREE.LatheGeometry(points, 48, Math.PI / 2, Math.PI),
		material,
	)

	shell.userData.component = component

	return shell
}

// An X-ray comes in straight, reflects on both mirrors and meets the others
// in the focus
function createRayPath(radius, sign) {
	return [
		new THREE.Vector3(sign * radius, 1.7, 0),
		new THREE.Vector3(sign * radius, 0.45, 0),
		new THREE.Vector3(sign * radius * 0.92, -0.2, 0),
		new THREE.Vector3(0, focusHeight, 0),
	]
}

function createRayLine(path) {
	const line = new THREE.Line(
		new THREE.BufferGeometry().setFromPoints(path),
		new THREE.LineBasicMaterial({ color: 0xffdb67 }),
	)

	line.userData.component = 'rays'

	return line
}

function createRayDot() {
	const dot = new THREE.Mesh(
		new THREE.SphereGeometry(0.026, 8, 6),
		new THREE.MeshBasicMaterial({ color: 0xfff5b1 }),
	)

	dot.userData.component = 'rays'

	return dot
}

function createDetector() {
	const detector = new THREE.Mesh(
		new THREE.CylinderGeometry(0.12, 0.12, 0.05, 32),
		new THREE.MeshStandardMaterial({
			color: 0x75c8ff,
			emissive: 0x155577,
			roughness: 0.45,
		}),
	)

	detector.userData.component = 'fpm'
	detector.position.y = focusHeight

	return detector
}

// The stray-light tube narrows toward the detector
function createTube(material) {
	const tube = new THREE.Mesh(
		new THREE.CylinderGeometry(
			0.2,
			0.25,
			0.6,
			32,
			1,
			true,
			Math.PI / 2,
			Math.PI,
		),
		material,
	)

	tube.userData.component = 'tube'
	tube.position.y = -2.02
	tube.rotation.z = Math.PI

	return tube
}

function createCameraHousing(material) {
	const housing = new THREE.Mesh(
		new THREE.CylinderGeometry(0.19, 0.19, 0.12, 32, 1, true),
		material,
	)

	housing.userData.component = 'fpcm'
	housing.position.y = focusHeight

	return housing
}

// Puts a dot at `progress` (0-1) of the way along a path of straight segments
function placeOnPath(dot, points, progress) {
	const lengths = points
		.slice(1)
		.map((point, index) => point.distanceTo(points[index]))
	let distance = progress * lengths.reduce((a, b) => a + b, 0)
	let segment = 0

	while (segment < lengths.length - 1 && distance > lengths[segment]) {
		distance -= lengths[segment]
		segment += 1
	}
	dot.position.lerpVectors(
		points[segment],
		points[segment + 1],
		distance / lengths[segment],
	)
}
