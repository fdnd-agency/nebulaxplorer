import {
	getComponentAnchor,
	getComponentFocus,
	getComponentFromObject,
	getInstrument,
	getModelFraming,
	getSatellite,
	getSelectableComponentMeshes,
	highlightComponent,
	loadInstrument,
	previewComponent,
	showInstrument,
	showInstrumentInterior,
	showSatellite,
	showSatelliteInterior,
} from './objects/Satellite.js'
import { opticalComponents } from './objects/OpticalComponents.js'
import { isVisibleWithin } from './objectTree.js'
import { moveCamera, updateCamera } from './updateCamera.js'

// Which model shows each kind of item (`scene` in explorerContent.js)
const representationsByScene = {
	satellite: 'satellite',
	'satellite-component': 'satellite',
	instrument: 'instrument',
	'instrument-component': 'instrument',
	optics: 'optics',
	'optical-path': 'optics',
	'optical-component': 'optics',
	'cad-parts': 'optics',
	'cad-part': 'part',
}

// The items that show the X-rays, and the items of the optics with a marker
// Parts in the model that the list shows as part of another item: a click on
// one selects that item
export const instrumentPartItems = {
	support: 'mounts',
	structure: 'mounts',
	baffles: 'detectors',
	calibration: 'detectors',
}
export const satellitePartItems = {
	starTrackerModule: 'attitude-and-control',
	sunSensor: 'attitude-and-control',
	magnetorquers: 'attitude-and-control',
}
const rayScenes = new Set(['optical-path', 'optical-component'])
const opticsPartScenes = new Set(['optical-component', 'cad-part'])

// The slow automatic turn while nothing is touched: a full turn takes `period`
// seconds; `azimuth`/`elevation` (degrees) limit how far it swings around a
// selected component, so the component stays in view
const orbitDefaults = { period: 46, easeIn: 3 }
const componentOrbits = {
	xrayInstrument: { azimuth: 14, elevation: 4 },
	sunSensor: { azimuth: 16, elevation: 4 },
	solarPanel: { azimuth: 20, elevation: 5 },
}
const defaultComponentOrbit = { azimuth: 24, elevation: 5 }
const sceneOrbits = {
	instrument: { azimuth: 28, elevation: 6 },
	'instrument-component': { azimuth: 18, elevation: 4 },
	'cad-part': { azimuth: 40, elevation: 8, period: 56 },
}

// Camera framing per view: `padding` is the margin around the model (1.12 =
// 12 %), `direction` the side the camera looks from (x right, y up, z front)
const satelliteFraming = { padding: 1.12, direction: [0.8, 0.5, 1] }
const instrumentFraming = { padding: 1.24, direction: [0.9, -0.25, 1] }
const opticsFraming = { padding: 1.28 }
const partFraming = { padding: 1.1 }

// The X-ray instrument part of the satellite flies a bit faster (ms)
const instrumentFlightDuration = 850

export const explorerScenes = Object.keys(representationsByScene)

export function getRepresentation(item) {
	return representationsByScene[item.scene] ?? 'satellite'
}

export function getOrbitSettings(item) {
	const settings =
		item.scene === 'satellite-component'
			? (componentOrbits[item.component] ?? defaultComponentOrbit)
			: sceneOrbits[item.scene]

	return settings ? { ...orbitDefaults, ...settings } : null
}

// Shows the model for each item of the explorer, with its highlights, camera
// and markers. The instrument and the optics load when they are first needed.
export function createExplorerScene({ scene, camera, controls }) {
	let representation = null
	let activeObject = null
	let optics = null
	let parts = null
	let instrumentComponents = null
	let opticsPromise = null
	let instrumentPromise = null

	return {
		apply,
		getMarkerAnchors,
		getRepresentation,
		hasOuterPanels,
		isReady,
		pick,
		prepare,
		preview,
		setOuterPanels,
		getActiveObject: () => activeObject,
		getCurrentRepresentation: () => representation,
		getRoots: () => [getSatellite(), getInstrument()],
		isAnimating: () => Boolean(optics?.isAnimating()),
		setRaysPlaying: (playing) => optics?.setPlaying(playing),
		update: (time) => {
			if (optics?.isAnimating()) optics.update(time)
		},
	}

	function isReady(item) {
		const next = getRepresentation(item)

		if (next === 'instrument') return Boolean(instrumentComponents)
		if (next === 'optics') return Boolean(optics)
		if (next === 'part') return Boolean(parts?.isLoaded(item.component))

		return Boolean(getSatellite())
	}

	async function prepare(item) {
		const next = getRepresentation(item)

		if (next === 'instrument') await loadInstrumentView()
		if (next === 'optics' || next === 'part') await loadOptics()
		if (next === 'part') await parts.load(item.component)
	}

	function loadOptics() {
		opticsPromise ??= import('./objects/Optics.js')
			.then(({ createOptics, createPartViewer }) => {
				optics = createOptics(scene)
				parts = createPartViewer(scene)
			})
			.catch((error) => {
				opticsPromise = null
				throw error
			})

		return opticsPromise
	}

	function loadInstrumentView() {
		instrumentPromise ??= Promise.all([
			loadInstrument(scene),
			import('./objects/InstrumentComponents.js'),
			import('./objects/CadInstances.js'),
		])
			.then(setUpInstrument)
			.catch((error) => {
				instrumentPromise = null
				throw error
			})

		return instrumentPromise
	}

	function setUpInstrument([
		instrument,
		{ createInstrumentComponents },
		{ createCadInstances },
	]) {
		instrumentComponents = createInstrumentComponents(instrument)
		instrument.userData.cadInstances = createCadInstances(
			instrument,
			instrumentComponents.getComponent,
		)
	}

	// Shows an item. `switching` is true when it needs another model than
	// before: the new model is framed at once instead of flying there.
	function apply(item, options) {
		const next = getRepresentation(item)
		const switching =
			next !== representation ||
			(next === 'part' &&
				activeObject?.userData.opticalComponent !== item.component)
		const orbit = getOrbitSettings(item)

		clearHighlights()
		if (next !== 'optics') optics?.hide()
		if (next !== 'part') parts?.hide()
		activeObject = showRepresentation(next, item, options, switching)
		representation = next

		return {
			representation: next,
			orbit,
			controls: {
				rotation: item.scene === 'satellite' || Boolean(orbit),
				outerPanels: hasOuterPanels(item),
				rays: rayScenes.has(item.scene),
			},
		}
	}

	// Returns the object that is shown
	function showRepresentation(next, item, options, switching) {
		if (next === 'satellite')
			return showSatelliteItem(item, options, switching)
		if (next === 'instrument')
			return showInstrumentItem(item, options, switching)
		if (next === 'optics') return showOpticsItem(item, options, switching)

		return showPart(item, options)
	}

	function showSatelliteItem(item, options, switching) {
		const satellite = getSatellite()
		const whole = item.scene === 'satellite'
		const duration = switching && whole ? 0 : options.duration

		if (whole) {
			showSatellite()
			frame(satellite, satelliteFraming, duration, options.aspect)
			return satellite
		}
		if (switching) frame(satellite, satelliteFraming, 0, options.aspect)
		showSatelliteComponent(item, options.outerPanelsVisible)
		flyToSatelliteComponent(item, duration, options.aspect)

		return satellite
	}

	function showSatelliteComponent(item, outerPanelsVisible) {
		if (item.component === 'xrayInstrument')
			setOuterPanels(item, outerPanelsVisible)
		else showSatellite()
		highlightComponent(item.component)
	}

	function flyToSatelliteComponent(item, duration, aspect) {
		const focus = getComponentFocus(item.component, { camera })

		if (focus) updateCamera(controls, camera, focus, duration, { aspect })
	}

	function showInstrumentItem(item, options, switching) {
		const instrument = getInstrument()
		const whole = item.scene === 'instrument'
		const duration = switching && whole ? 0 : options.duration

		if (switching) {
			showInstrumentInterior()
			frame(instrument, instrumentFraming, 0, options.aspect)
		}
		setOuterPanels(item, options.outerPanelsVisible)
		if (whole)
			frame(instrument, instrumentFraming, duration, options.aspect)
		else {
			instrumentComponents.highlight(item.component)
			flyToInstrumentComponent(item, duration, options.aspect)
		}

		return instrument
	}

	function flyToInstrumentComponent(item, duration, aspect) {
		const focus = instrumentComponents.getFocus(
			item.component,
			camera,
			controls.target,
		)

		if (focus)
			updateCamera(
				controls,
				camera,
				focus,
				Math.min(duration, instrumentFlightDuration),
				{ aspect },
			)
	}

	function showOpticsItem(item, options, switching) {
		const showRays = rayScenes.has(item.scene)

		hideModels()
		if (!optics.root.visible || optics.hasRays() !== showRays)
			optics.show(showRays)
		optics.setPlaying(showRays && options.raysPlaying)
		if (item.scene === 'optical-component') optics.select(item.component)
		frame(
			optics.root,
			opticsFraming,
			switching ? 0 : options.duration,
			options.aspect,
		)

		return optics.root
	}

	function showPart(item, options) {
		const part = parts.getLoaded(item.component)

		hideModels()
		parts.show(part)
		parts.clearSelection()
		frame(part, partFraming, 0, options.aspect)

		return part
	}

	function hideModels() {
		const satellite = getSatellite()
		const instrument = getInstrument()

		if (satellite) satellite.visible = false
		if (instrument) instrument.visible = false
	}

	function clearHighlights() {
		highlightComponent(null)
		instrumentComponents?.clearHighlight()
		optics?.clearSelection()
		parts?.clearSelection()
	}

	function frame(object, options, duration, aspect) {
		const framing = getFramingFor(object, options, aspect)

		if (framing) moveCamera(controls, camera, framing, duration)
	}

	// The batched meshes are synced first, so the framing measures what is
	// shown
	function getFramingFor(object, options, aspect) {
		object.userData.cadInstances?.sync()

		return getModelFraming(camera, object, { ...options, aspect })
	}

	// "Outer panels" button: the panels of the satellite (X-ray instrument)
	// or of the instrument model
	function setOuterPanels(item, visible) {
		if (item.scene === 'satellite-component') {
			if (visible) showSatellite()
			else showSatelliteInterior()
		} else if (getRepresentation(item) === 'instrument') {
			if (visible) showInstrument()
			else showInstrumentInterior()
		}
	}

	function hasOuterPanels(item) {
		return (
			(item.scene === 'satellite-component' &&
				item.component === 'xrayInstrument') ||
			getRepresentation(item) === 'instrument'
		)
	}

	function getMarkerAnchors(children) {
		return children
			.map((child) => ({ id: child.id, position: getAnchor(child) }))
			.filter((marker) => marker.position)
	}

	function getAnchor(child) {
		const satelliteComponent = getSatelliteComponent(child)

		if (satelliteComponent)
			return getComponentAnchor(satelliteComponent, camera)
		if (child.scene === 'instrument-component')
			return instrumentComponents?.getAnchor(child.component) ?? null
		if (opticsPartScenes.has(child.scene))
			return optics?.getAnchor(child.component) ?? null

		return null
	}

	// A component under the pointer (in the list or on a marker) lights up
	function preview(item) {
		previewComponent(null)
		instrumentComponents?.preview(null)
		optics?.preview(null)
		if (!item) return

		if (representation === 'satellite') previewSatelliteItem(item)
		else if (
			representation === 'instrument' &&
			item.scene === 'instrument-component'
		)
			instrumentComponents.preview(item.component)
		else if (
			representation === 'optics' &&
			opticsPartScenes.has(item.scene)
		)
			optics.preview(item.component)
	}

	function previewSatelliteItem(item) {
		const component = getSatelliteComponent(item)

		if (component) previewComponent(component)
	}

	// The item that was clicked in the 3D view, as a scene and component
	function pick(raycaster, item) {
		if (representation === 'satellite') return pickSatellite(raycaster)
		if (representation === 'instrument') return pickInstrument(raycaster)
		if (representation === 'optics') return pickOptics(raycaster, item)

		return null
	}

	function pickSatellite(raycaster) {
		const hit = findVisibleHit(
			raycaster.intersectObjects(getSelectableComponentMeshes(), false),
		)
		const component = hit && getComponentFromObject(hit.object)

		if (satellitePartItems[component])
			return { id: satellitePartItems[component] }

		return component ? { scene: 'satellite-component', component } : null
	}

	function pickInstrument(raycaster) {
		const hit = findVisibleHit(
			raycaster.intersectObject(getInstrument(), true),
		)
		const component = hit && instrumentComponents.getComponent(hit.object)

		return component
			? {
					scene: 'instrument-component',
					component: instrumentPartItems[component] ?? component,
				}
			: null
	}

	// In the overview of the CAD parts only parts with a CAD model can be
	// picked
	function pickOptics(raycaster, item) {
		raycaster.params.Line.threshold = 0.035

		const hits = raycaster
			.intersectObject(optics.root, true)
			.filter((intersection) => intersection.object.userData.component)
		const component = findVisibleHit(hits)?.object.userData.component

		if (!component) return null
		if (item.scene !== 'cad-parts')
			return { scene: 'optical-component', component }

		return opticalComponents[component]?.cadPart
			? { scene: 'cad-part', component }
			: null
	}
}

// The satellite component an item points at: a component, or the X-ray
// instrument for the instrument's own item
function getSatelliteComponent(item) {
	if (item.scene === 'satellite-component') return item.component
	if (item.scene === 'instrument') return 'xrayInstrument'

	return null
}

function findVisibleHit(intersections) {
	return intersections.find((intersection) =>
		isVisibleWithin(intersection.object),
	)
}
