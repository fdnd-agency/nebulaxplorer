import * as THREE from 'three'
import { createSelectionHighlight } from './SelectionHighlight.js'
import { computeRenderableBounds, getVisibleBox } from '../bounds.js'
import { getObjectPath } from '../cadNames.js'
import { getOrCreate } from '../../utils/getOrCreate.js'

// Which part of the X-ray instrument a mesh belongs to, found in the CAD names
// of the mesh and its parents. The first match wins; everything else is
// 'structure'.
const componentPatterns = [
	['support', /sandwich_panel/],
	['calibration', /callibration|calibration|fe55|caltube/],
	['baffles', /science_baffle/],
	['electronics', /preamplifier|pa210|pa_230|housing_/],
	['detectors', /fpm_|fpcm_|sensor_/],
	['mounts', /rod|fitting|foot|feet/],
]

export function createInstrumentComponents(root) {
	const groups = new Map()
	const meshGroups = new Map()
	const selection = createSelectionHighlight(root, { ghostOpacity: 0.44 })

	root.traverse((mesh) => {
		if (mesh.isMesh) addMesh(mesh)
	})

	return {
		getComponent: (mesh) => meshGroups.get(mesh),
		getMeshes,
		highlight: (component) => selection.apply(getMeshes(component)),
		preview: (component) => selection.preview(getMeshes(component)),
		getAnchor,
		getFocus,
		clearHighlight: selection.clear,
	}

	function addMesh(mesh) {
		const component = getMeshComponent(mesh)

		getOrCreate(groups, component, () => []).push(mesh)
		meshGroups.set(mesh, component)
	}

	function getMeshes(component) {
		return groups.get(component) ?? []
	}

	function getComponentBox(component) {
		root.updateWorldMatrix(true, true)

		return getVisibleBox(getMeshes(component))
	}

	function getAnchor(component) {
		const box = getComponentBox(component)

		return box.isEmpty() ? null : box.getCenter(new THREE.Vector3())
	}

	// The camera keeps looking from where it is now (`direction`)
	function getFocus(component, camera, target) {
		const box = getComponentBox(component)

		if (box.isEmpty()) return null

		return {
			componentCenter: box.getCenter(new THREE.Vector3()),
			componentRadius: box.getBoundingSphere(new THREE.Sphere()).radius,
			satelliteRadius: computeRenderableBounds(root).getBoundingSphere(
				new THREE.Sphere(),
			).radius,
			direction: camera.position.clone().sub(target).normalize(),
		}
	}
}

function getMeshComponent(mesh) {
	const path = getObjectPath(mesh)
	const match = componentPatterns.find(([, pattern]) => pattern.test(path))

	return match?.[0] ?? 'structure'
}
