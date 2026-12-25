import * as THREE from 'three'
import { createSelectionHighlight } from './SelectionHighlight.js'
import { computeRenderableBounds, getVisibleBox } from '../bounds.js'
import { getFitDistance } from '../camera.js'
import { getObjectPath, normalizeCadName } from '../cadNames.js'
import { mapMaterials } from '../materials.js'
import { createModelLoader } from '../modelLoader.js'
import { findAncestor } from '../objectTree.js'
import { getOrCreate } from '../../utils/getOrCreate.js'

const satelliteModelUrl = new URL(
	'../../assets/models/satellite/Satellite.viewer.glb',
	import.meta.url,
).href
const instrumentModelUrl = new URL(
	'../../assets/models/instrument/Instrument.viewer.glb',
	import.meta.url,
).href
const satelliteName = 'NebulaSatellite'
const instrumentName = 'InstrumentAssembly'

// Which CAD nodes belong to each component. These are node names from the
// STEP assembly as they arrive in the GLB (see cadNames.js for how they are
// normalised); a name also matches its numbered instances (`_1`, `_2`, ...).
// After a new STEP export, check these names: `npm run verify:satellite`
// (scripts/verify/models.mjs) fails when a component loses its parts.
const componentMeshNames = {
	xrayInstrument: [
		'Instrument19-6_C',
		'InstrumentHexa_B',
		'Concentrator_Sunshields',
		'Concentrator_Sunshades',
		'Instrument_Electronics_Module',
	],
	starTrackerModule: [
		'ST-16RT2-LRB',
		'StarTracker_Mounting',
		'StarTracker_BracketPlate_C4',
		'StarTracker_Cap_C4',
		'Mounting_Bracket_1(STBT)',
	],
	dawn4UCubeDrive: [
		'PropulsionModule',
		'PropulsionModule_Box_SD5_1',
		'PropulsionModule_FuelTank_SD5_1',
		'PropulsionModule_OxidizerTank_SD5_1',
		'PropulsionModule_MountingPlate_SD5_1',
	],
	sBandAntenna: [
		'S-Band_PatchAntenna_ISISpace',
		'S-BandQuadPatchAntenna',
		'S-Band_Diplexer',
	],
	sunSensor: ['SunSensor_Bison64'],
	magnetorquers: ['MagnetoTorquer_MT10-2-H'],
	solarPanel: [
		'Solar Panels_step',
		'Solar Panels',
		'Deployed 910x570 Sparkwing',
		'SARA_',
		'SARA_Mounting_SolarArray',
		'SARA-v02.01.00.001_CASING_REV00_stp_1',
	],
}
const componentPaths = Object.entries(componentMeshNames).map(
	([component, names]) => [component, names.map(normalizeCadName)],
)

export const satelliteComponents = Object.keys(componentMeshNames)

// The outer panels and solar arrays that the X-ray cutaway hides, so the
// instrument inside is visible ("Outer panels" button)
const interiorHidePaths = [
	'Top_Side_Panel',
	'Upper_Side_Panel',
	'Lower_Side_Panel',
	'Bottom_Side_Panel',
	'Solar Panels_step',
	'Solar Panels',
	'Deployed 910x570 Sparkwing',
	'SARA_',
	'SARA_Mounting_SolarArray',
	'SARA-v02.01.00.001_CASING_REV00_stp_1',
	'Side_Panel',
	'side_panel',
	'Panel',
	'Concentrator_Sunshades_step',
].map(normalizeCadName)

// The side panels of the instrument model, hidden in its interior view
const instrumentPanelPaths = [
	'top_side_panel',
	'upper_side_panel',
	'lower_side_panel',
	'bottom_side_panel',
]

// The walls of the instrument's housing inside the satellite
const instrumentWallName = /^(?:P2|P3|P6|P12)\d*$/

const views = new Set(['satellite', 'interior', 'instrument'])

// Where the numbered marker of a component sits: on a named part, or on the
// centre of its largest part (a solar panel is mostly empty space in the middle)
const componentAnchorPaths = {
	xrayInstrument: 'concentrator_sunshades',
}
const componentsAnchoredOnLargestPart = new Set(['solarPanel'])

// The side the camera looks from when it has no position yet
const defaultViewDirection = new THREE.Vector3(0.8, 0.5, 1).normalize()

const meshComponents = new Map()
const componentMeshes = new Map()
let satelliteRoot = null
let instrumentRoot = null
let instrumentLoadPromise = null
let currentView = 'satellite'
let satelliteHighlight = null

export function loadSatellite(scene, { onLoad, onError } = {}) {
	loadModel(satelliteModelUrl, satelliteName)
		.then((satellite) => {
			satelliteRoot = satellite
			satelliteHighlight = createSelectionHighlight(satelliteRoot)
			setView('satellite')
			scene.add(satelliteRoot)
			onLoad?.(satelliteRoot, getModelStats(satelliteRoot))
		})
		.catch((error) => {
			console.error('[scene] model failure', error)
			onError?.(error)
		})
}

export function loadInstrument(scene) {
	if (instrumentRoot) return Promise.resolve(instrumentRoot)

	instrumentLoadPromise ??= loadModel(instrumentModelUrl, instrumentName)
		.then((instrument) => {
			instrumentRoot = instrument
			instrumentRoot.visible = false
			scene.add(instrumentRoot)
			return instrumentRoot
		})
		.catch((error) => {
			instrumentLoadPromise = null
			throw error
		})

	return instrumentLoadPromise
}

export function getSatellite() {
	return satelliteRoot
}

export function getInstrument() {
	return instrumentRoot
}

export function getCurrentView() {
	return currentView
}

export function getModelStats(object) {
	if (!object) return null

	object.updateMatrixWorld(true, true)

	const box = computeRenderableBounds(object)
	const size = box.getSize(new THREE.Vector3())

	return {
		box,
		center: box.getCenter(new THREE.Vector3()),
		size,
		radius: box.getBoundingSphere(new THREE.Sphere()).radius,
		maxDimension: Math.max(size.x, size.y, size.z),
	}
}

// Where the camera goes to show a whole model: `padding` is the margin around
// it, `direction` the side the camera looks from
export function getModelFraming(
	camera,
	object,
	{ padding = 1.6, direction, aspect = camera.aspect } = {},
) {
	const stats = getModelStats(object)

	if (!stats) return null

	const distance = getFitDistance(camera, stats.radius, aspect) * padding
	const cameraOffset = direction
		? new THREE.Vector3(...direction).normalize().multiplyScalar(distance)
		: new THREE.Vector3(0, stats.radius * 0.18, distance)
	const target = stats.center.clone()

	return {
		stats,
		target,
		position: target.clone().add(cameraOffset),
		minDistance: distance * 0.25,
		maxDistance: distance * 1.55,
		near: Math.max(0.1, stats.radius * 0.02),
		far: distance + stats.radius * 10,
	}
}

// 'satellite', 'interior' (the X-ray cutaway without the outer panels) or
// 'instrument' (the separate instrument model)
export function setView(viewName) {
	currentView = views.has(viewName) ? viewName : 'satellite'

	if (satelliteRoot) {
		satelliteRoot.visible = currentView !== 'instrument'
		setSatelliteInterior(currentView === 'interior')
	}
	if (instrumentRoot) instrumentRoot.visible = currentView === 'instrument'

	return currentView
}

export function showSatellite() {
	setView('satellite')
}

export function showSatelliteInterior() {
	setView('interior')
}

export function showInstrument() {
	setView('instrument')
	setInstrumentPanels(false)
}

export function showInstrumentInterior() {
	setView('instrument')
	setInstrumentPanels(true)
}

export function getComponentFromObject(object) {
	const owner = findAncestor(object, (current) => meshComponents.has(current))

	return meshComponents.get(owner) ?? null
}

export function getSelectableComponentMeshes() {
	return [...meshComponents.keys()]
}

export function highlightComponent(component) {
	satelliteHighlight?.apply(componentMeshes.get(component) ?? [])
}

export function previewComponent(component) {
	satelliteHighlight?.preview(componentMeshes.get(component) ?? [])
}

// Where the camera looks when a component is selected
export function getComponentFocus(component, { camera, object } = {}) {
	if (!satelliteRoot) return null

	satelliteRoot.updateWorldMatrix(true, true)

	if (component === 'sunSensor') return getSunSensorFocus(camera, object)

	return getComponentBoxFocus(component)
}

export function getComponentAnchor(component, camera) {
	const meshes = componentMeshes.get(component) ?? []
	const anchorPath = componentAnchorPaths[component]

	if (!satelliteRoot) return null
	if (component === 'sunSensor')
		return getComponentFocus(component, { camera })?.componentCenter ?? null

	satelliteRoot.updateWorldMatrix(true, true)

	if (componentsAnchoredOnLargestPart.has(component))
		return getLargestMeshCenter(meshes)
	if (anchorPath) return getNamedPartCenter(meshes, anchorPath)

	return getSurfacePoint(meshes)
}

async function loadModel(url, modelName) {
	const gltf = await createModelLoader()
		.loadAsync(url)
		.catch((error) => {
			console.error(`Error loading ${modelName} GLB:`, url, error)
			throw error
		})
	const root = gltf.scene || gltf.scenes?.[0]

	if (!root) throw new Error(`No scene found for ${modelName}`)

	root.name = modelName
	root.visible = true
	prepareMaterials(root)
	freezeMatrices(root)

	return root
}

// The model keeps the colours from the STEP file, with metal and roughness
// per colour, and the satellite's meshes are sorted into components
function prepareMaterials(root) {
	const displayMaterials = new Map()

	root.traverse((object) => {
		if (!object.isMesh || !object.material) return

		object.material = mapMaterials(object.material, (source) =>
			getOrCreate(displayMaterials, source, createDisplayMaterial),
		)
		if (root.name === satelliteName) registerMeshComponent(object)
	})
}

// Grey colours become metal, other colours painted parts, and very dark
// colours a rougher surface
function createDisplayMaterial(source) {
	const material = source.clone()
	const { r, g, b } = material.color
	const neutral = Math.max(r, g, b) - Math.min(r, g, b) < 0.035
	const dark = Math.max(r, g, b) < 0.08

	material.metalness = neutral && !dark ? 0.72 : 0.28
	material.roughness = getRoughness(neutral, dark)
	material.envMapIntensity = 0.9

	return material
}

function getRoughness(neutral, dark) {
	if (dark) return 0.46
	if (neutral) return 0.3

	return 0.4
}

// The model does not move, so its matrices are calculated once
function freezeMatrices(root) {
	root.traverse((object) => {
		if (object === root) return

		object.updateMatrix()
		object.matrixAutoUpdate = false
	})
}

function registerMeshComponent(mesh) {
	const objectPath = getObjectPath(mesh)
	const match = componentPaths.find(([, paths]) =>
		matchesComponentPath(objectPath, paths),
	)

	if (!match) return

	meshComponents.set(mesh, match[0])
	getOrCreate(componentMeshes, match[0], () => []).push(mesh)
}

function matchesComponentPath(objectPath, paths) {
	const tokens = objectPath.split(' ')

	return paths.some((path) => tokens.some((token) => token.startsWith(path)))
}

// The X-ray cutaway hides the outer panels and the instrument's housing
function setSatelliteInterior(interior) {
	satelliteRoot.traverse((object) => {
		if (!object.isMesh) return

		if (interior && isOuterPart(object)) {
			object.userData.wasHiddenByInterior = true
			object.visible = false
		} else if (object.userData.wasHiddenByInterior) {
			object.visible = true
			delete object.userData.wasHiddenByInterior
		}
	})
}

function isOuterPart(mesh) {
	return isInstrumentWall(mesh) || isOuterPanel(mesh)
}

function isInstrumentWall(mesh) {
	return (
		mesh.parent?.name.startsWith('InstrumentHexa_B') &&
		instrumentWallName.test(mesh.name)
	)
}

function isOuterPanel(mesh) {
	const objectPath = getObjectPath(mesh)

	return interiorHidePaths.some((path) => objectPath.includes(path))
}

function setInstrumentPanels(hidden) {
	if (!instrumentRoot) return

	instrumentRoot.traverse((object) => {
		if (!object.isMesh) return

		const objectPath = getObjectPath(object)

		if (instrumentPanelPaths.some((path) => objectPath.includes(path)))
			object.visible = !hidden
	})
}

// The camera looks at a component from the side it sits on, turned a little
// and from slightly above
function getComponentBoxFocus(component) {
	const componentBox = getVisibleBox(componentMeshes.get(component) ?? [])

	if (componentBox.isEmpty()) return null

	const satelliteBox = new THREE.Box3().setFromObject(satelliteRoot)
	const componentCenter = componentBox.getCenter(new THREE.Vector3())
	const satelliteCenter = satelliteBox.getCenter(new THREE.Vector3())
	const direction = componentCenter.clone().sub(satelliteCenter)

	if (direction.lengthSq() === 0)
		direction.set(0, 0, 1).applyQuaternion(satelliteRoot.quaternion)
	direction.normalize()
	direction.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.35)
	direction.y = Math.max(direction.y, 0.22)
	direction.normalize()

	return {
		componentCenter,
		direction,
		componentRadius: componentBox.getSize(new THREE.Vector3()).length() / 2,
		satelliteRadius: satelliteBox.getSize(new THREE.Vector3()).length() / 2,
	}
}

// The sun sensor is four identical sensors on different sides: the camera goes
// to the one that was clicked, or else the one facing the camera most
function getSunSensorFocus(camera, clickedObject) {
	const sensors = getSunSensors()
	const satelliteBox = new THREE.Box3().setFromObject(satelliteRoot)
	const satelliteCenter = satelliteBox.getCenter(new THREE.Vector3())
	const satelliteRadius = satelliteBox.getBoundingSphere(
		new THREE.Sphere(),
	).radius
	const viewDirection = camera
		? camera.position.clone().sub(satelliteCenter).normalize()
		: defaultViewDirection.clone()
	const clickedSensor = findAncestor(clickedObject, (current) =>
		sensors.has(current),
	)
	let best = null
	let bestScore = -Infinity

	for (const sensor of sensors) {
		const side = measureSensor(sensor, satelliteCenter)
		const score =
			sensor === clickedSensor ? 2 : side.normal.dot(viewDirection)

		if (score > bestScore) {
			bestScore = score
			best = side
		}
	}

	return best && createSensorFocus(best, viewDirection, satelliteRadius)
}

function getSunSensors() {
	const sensors = new Set()

	for (const mesh of componentMeshes.get('sunSensor') ?? []) {
		const sensor = findAncestor(
			mesh,
			(node) => node.name.startsWith('SunSensor_Bison64'),
			satelliteRoot,
		)

		if (sensor) sensors.add(sensor)
	}

	return sensors
}

// A sensor is flat: it faces outward along its thinnest side
function measureSensor(sensor, satelliteCenter) {
	const box = new THREE.Box3().setFromObject(sensor)
	const size = box.getSize(new THREE.Vector3())
	const center = box.getCenter(new THREE.Vector3())
	const axis = [0, 1, 2].reduce((a, b) =>
		size.getComponent(a) < size.getComponent(b) ? a : b,
	)
	const outward =
		Math.sign(
			center.getComponent(axis) - satelliteCenter.getComponent(axis),
		) || 1

	return {
		sensor,
		size,
		center,
		normal: new THREE.Vector3().setComponent(axis, outward),
	}
}

// The camera looks at the sensor's face, turned a little toward where it was
function createSensorFocus(
	{ sensor, size, center, normal },
	viewDirection,
	satelliteRadius,
) {
	const tangent = viewDirection
		.clone()
		.addScaledVector(normal, -viewDirection.dot(normal))

	return {
		componentCenter: center,
		direction: normal.clone().addScaledVector(tangent, 0.45).normalize(),
		componentRadius: size.length() / 2,
		satelliteRadius,
		detailView: true,
		focusedObject: sensor,
	}
}

function getLargestMeshCenter(meshes) {
	const box = new THREE.Box3()
	const size = new THREE.Vector3()
	let largest = null
	let largestArea = -1

	for (const mesh of meshes) {
		if (!mesh.visible) continue

		box.setFromObject(mesh).getSize(size)

		const area = size.x * size.y + size.y * size.z + size.x * size.z

		if (area > largestArea) {
			largestArea = area
			largest = box.getCenter(new THREE.Vector3())
		}
	}

	return largest
}

function getNamedPartCenter(meshes, anchorPath) {
	const visibleMeshes = meshes.filter((mesh) => mesh.visible)
	const namedMeshes = visibleMeshes.filter((mesh) =>
		getObjectPath(mesh).includes(anchorPath),
	)
	const box = getVisibleBox(namedMeshes.length ? namedMeshes : visibleMeshes)

	return box.isEmpty() ? null : box.getCenter(new THREE.Vector3())
}

// The point where a line from the satellite's centre through the component
// leaves the component's box, so the marker sits on its outside
function getSurfacePoint(meshes) {
	const box = getVisibleBox(meshes)

	if (box.isEmpty()) return null

	const center = box.getCenter(new THREE.Vector3())
	const direction = center.clone().sub(getModelStats(satelliteRoot).center)

	if (direction.lengthSq() < 1e-8) return center

	direction.normalize()

	const halfSize = box.getSize(new THREE.Vector3()).multiplyScalar(0.5)

	return center.addScaledVector(
		direction,
		getSurfaceDistance(halfSize, direction),
	)
}

function getSurfaceDistance(halfSize, direction) {
	let distance = Infinity

	for (const axis of ['x', 'y', 'z']) {
		const component = Math.abs(direction[axis])

		if (component > 1e-6)
			distance = Math.min(distance, halfSize[axis] / component)
	}

	return Number.isFinite(distance) ? distance : 0
}
