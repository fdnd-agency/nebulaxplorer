import * as THREE from 'three'
import TWEEN from 'three/examples/jsm/libs/tween.module.js'
import { getExplorerPage } from '../utils/explorerPage.js'
import { readLayoutMode } from '../utils/layoutMode.js'
import {
	prefersReducedData,
	prefersReducedMotion,
	reducedMotion,
} from '../utils/preferences.js'
import { createMarkers } from './markers.js'
import { createCamera } from './camera.js'
import { createControls, updateControls } from './controls.js'
import { createExplorerScene, getRepresentation } from './explorerScene.js'
import { createLights } from './lights.js'
import { createMotionDetail } from './objects/MotionDetail.js'
import {
	getComponentFromObject,
	getModelStats,
	loadSatellite,
} from './objects/Satellite.js'
import { createStars } from './objects/star.js'
import { createRenderQuality } from './renderQuality.js'
import { createScene } from './scene.js'
import { isCameraMoving, stopCameraTween } from './updateCamera.js'
import { createViewOffset } from './viewOffset.js'
import { createCameraOrbit } from './cameraOrbit.js'

// After the visitor lets go, the slow automatic turn waits this long (ms)
const orbitResumeDelay = 3500
// The 3D view fades out this long (ms) while it switches to another model
const switchFadeDuration = 180
// A pointer that moves further (px) between press and release drags the
// model instead of clicking a part
const dragDistance = 6
const starCount = 14000

// Runs the 3D view next to the explorer: it renders a frame only when
// something moves, follows the explorer's selection and reports clicks on the
// model back to it
export function createViewerController(
	explorer,
	{ renderer, viewer, canvas, visibleArea, markersElement },
) {
	const { state, tree } = explorer
	const reducedData = prefersReducedData()
	const scene = createScene(requestRender, { loadBackground: !reducedData })
	const camera = createCamera()
	const controls = createControls(camera, renderer)
	const lighting = createLights(scene, renderer)
	const renderQuality = createRenderQuality(renderer)
	const motionDetail = createMotionDetail()
	const viewOffset = createViewOffset(camera)
	const cameraOrbit = createCameraOrbit(camera, controls)
	const explorerScene = createExplorerScene({ scene, camera, controls })
	const starfield = createStars(starCount, scene)
	const raycaster = new THREE.Raycaster()
	const pointer = new THREE.Vector2()
	const viewerSize = { width: 1, height: 1 }
	const runtime = {
		interacting: false,
		lastInteractionTime: -Infinity,
		viewRequest: 0,
		frameRequest: null,
		lastFrameTime: null,
		pointerStart: null,
		pointerDragged: false,
		compilingShaders: false,
	}
	const markers = createMarkers(markersElement, {
		onPreview: (id) => explorer.setPreview(id),
		onSelect: (id) => explorer.navigate(id, { source: 'marker' }),
	})
	const cleanups = []
	let markerCenter = null
	let cadStateKey = null
	let resizeObserver = null

	// The raycaster also sees the original CAD meshes (CadInstances.js)
	raycaster.layers.enable(1)
	controls.autoRotateSpeed = 0.32

	return {
		start,
		destroy,
		applySceneState,
		preview,
		updateMarkerLabels,
		updateViewOffsetTarget,
		resetView,
		toggleRotation,
		toggleOuterPanels,
		toggleRays,
		loadModel,
	}

	function start() {
		bindCanvasEvents()
		bindRenderPipeline()
		if (reducedData) state.posterVisible = true
		else loadInitialSatellite()
		requestRender()
		if (import.meta.env.DEV) exposeForDebugging()
	}

	function destroy() {
		resizeObserver?.disconnect()
		for (const cleanup of cleanups) cleanup()
		if (runtime.frameRequest !== null)
			cancelAnimationFrame(runtime.frameRequest)
		controls.dispose?.()
		renderer.dispose()
	}

	// In development the scene can be inspected in the console
	function exposeForDebugging() {
		window.__nebulaDebug = {
			scene,
			camera,
			controls,
			renderer,
			motionDetail,
			cameraOrbit,
			state,
			tree,
		}
	}

	function getSelectedItem() {
		return tree.get(state.selectedId)
	}

	function listen(target, type, handler, options) {
		target.addEventListener(type, handler, options)
		cleanups.push(() => target.removeEventListener(type, handler, options))
	}

	// Loading -------------------------------------------------------------

	function loadInitialSatellite() {
		state.status = 'loading'
		loadSatellite(scene, {
			onLoad: handleSatelliteLoaded,
			onError: activateFallback,
		})
	}

	async function handleSatelliteLoaded(satellite) {
		const bounds = getModelStats(satellite)

		runtime.compilingShaders = true
		starfield.position.copy(bounds.center)
		starfield.scale.setScalar(bounds.radius / 4.5)
		await batchSatellite(satellite)
		// The shaders depend on the reflections, so those come first
		await lighting.ready
		await compileShaders()
		state.satelliteReady = true
		state.status = null
		applySceneState()
	}

	// Fewer draw calls (CadInstances.js); without it the model still works
	async function batchSatellite(satellite) {
		try {
			const { createCadInstancesInSteps } =
				await import('./objects/CadInstances.js')

			satellite.userData.cadInstances = await createCadInstancesInSteps(
				satellite,
				getComponentFromObject,
			)
		} catch (error) {
			console.error('CAD batching unavailable', error)
		}
	}

	// The first frame with the satellite would compile all its shaders at once
	// and block the page. compileAsync compiles them in the background
	// (KHR_parallel_shader_compile); until then no frame is drawn.
	async function compileShaders() {
		try {
			await renderer.compileAsync(scene, camera)
		} catch (error) {
			console.error('Shaders could not be compiled in advance', error)
		}
		runtime.compilingShaders = false
		requestRender()
	}

	// Data saver: the 3D model loads after the button in the poster
	function loadModel() {
		state.posterVisible = false
		scene.userData.loadBackground()
		loadInitialSatellite()
		// The load button is gone: continue in the explorer
		requestAnimationFrame(() =>
			document.querySelector('#explorer a, #explorer button')?.focus(),
		)
	}

	// Without the 3D model the page without JavaScript takes over
	function activateFallback() {
		getExplorerPage()?.classList.remove('js-pending', 'js-enhanced')
		state.enhanced = false
		state.fallback = true
		markers.set([])
		state.status = null
	}

	// Showing the selection -------------------------------------------------

	// Shows the selected item. A newer selection that arrives while a model
	// loads (`request`) wins.
	async function applySceneState() {
		const request = runtime.viewRequest + 1
		const item = getSelectedItem()
		const switching = isSwitchingModel(item)

		if (!state.satelliteReady) return

		runtime.viewRequest = request
		clearView()
		if (!(await prepareView(item, request))) return
		if (switching && !prefersReducedMotion() && !(await fadeOut(request)))
			return
		showView(item)
	}

	function isCurrentRequest(request) {
		return request === runtime.viewRequest
	}

	function isSwitchingModel(item) {
		const currentRepresentation = explorerScene.getCurrentRepresentation()

		return (
			currentRepresentation !== null &&
			(getRepresentation(item) !== currentRepresentation ||
				item.scene === 'cad-part')
		)
	}

	function clearView() {
		state.outerPanelsVisible = false
		state.cameraAdjusted = false
		state.previewId = null
		markers.set([])
	}

	// Returns false when loading failed or a newer selection came in
	async function prepareView(item, request) {
		if (!explorerScene.isReady(item)) state.status = 'loading'
		try {
			await explorerScene.prepare(item)
		} catch (error) {
			console.error('3D view failed to load', error)
			if (isCurrentRequest(request)) state.status = 'error'
			return false
		}
		if (!isCurrentRequest(request)) return false

		state.status = null

		return true
	}

	async function fadeOut(request) {
		state.switching = true
		await wait(switchFadeDuration)

		return isCurrentRequest(request)
	}

	function showView(item) {
		stopCameraTween()

		const result = applyItem(item, 1000)

		state.switching = false
		state.representation = result.representation
		state.availableControls = result.controls
		updateMarkers(item)
		requestRender()
	}

	// Frames the selection again, for example after the layout changed
	function reframeSelection() {
		const item = getSelectedItem()

		applyItem(item, 600)
		updateMarkers(item)
		requestRender()
	}

	function applyItem(item, duration) {
		const result = explorerScene.apply(item, getSceneOptions(duration))

		cameraOrbit.setSettings(result.orbit)

		return result
	}

	function getSceneOptions(duration) {
		return {
			outerPanelsVisible: state.outerPanelsVisible,
			raysPlaying: raysShouldPlay(),
			duration: prefersReducedMotion() ? 0 : duration,
			aspect: viewOffset.getVisibleAspect(),
		}
	}

	function raysShouldPlay() {
		return state.raysPlaying && !prefersReducedMotion()
	}

	function preview(id) {
		markers.setPreview(id)
		explorerScene.preview(id ? tree.get(id) : null)
		requestRender()
	}

	// Markers ---------------------------------------------------------------

	// A numbered marker for every part of the selected item
	function updateMarkers(item) {
		const anchors = explorerScene.getMarkerAnchors(
			tree.getChildren(item.id),
		)
		const activeObject = explorerScene.getActiveObject()

		markers.set(anchors.map(createMarker))
		markerCenter =
			anchors.length && activeObject
				? getModelStats(activeObject).center
				: null
	}

	function createMarker({ id, position }) {
		return {
			id,
			position,
			number: tree.getNumber(id),
			label: explorer.getFullTitle(id),
		}
	}

	function updateMarkerLabels() {
		markers.setLabels(explorer.getFullTitle)
	}

	// Viewer buttons ----------------------------------------------------------

	function resetView() {
		state.cameraAdjusted = false
		reframeSelection()
		runtime.lastInteractionTime = -Infinity
		requestRender()
	}

	function toggleRotation() {
		state.rotationPaused = !state.rotationPaused
		requestRender()
	}

	function toggleOuterPanels() {
		const item = getSelectedItem()

		state.outerPanelsVisible = !state.outerPanelsVisible
		explorerScene.setOuterPanels(item, state.outerPanelsVisible)
		updateMarkers(item)
		requestRender()
	}

	function toggleRays() {
		state.raysPlaying = !state.raysPlaying
		explorerScene.setRaysPlaying(raysShouldPlay())
		requestRender()
	}

	// Dragging and clicking on the model ------------------------------------

	function bindCanvasEvents() {
		controls.addEventListener('start', handleControlsStart)
		controls.addEventListener('end', handleControlsEnd)
		controls.addEventListener('change', requestRender)
		listen(canvas, 'pointerdown', handlePointerDown)
		listen(canvas, 'pointermove', handlePointerMove)
		listen(canvas, 'pointercancel', resetPointer)
		listen(canvas, 'click', handleCanvasClick)
	}

	function handleControlsStart() {
		stopCameraTween()
		runtime.interacting = true
		runtime.lastInteractionTime = performance.now()
		state.cameraAdjusted = true
		state.hintDismissed = true
		requestRender()
	}

	// The automatic turn starts again after orbitResumeDelay
	function handleControlsEnd() {
		runtime.interacting = false
		runtime.lastInteractionTime = performance.now()
		setTimeout(requestRender, orbitResumeDelay + 50)
		requestRender()
	}

	function handlePointerDown(event) {
		runtime.pointerStart = { x: event.clientX, y: event.clientY }
		runtime.pointerDragged = false
	}

	function handlePointerMove(event) {
		if (!runtime.pointerStart) return

		runtime.pointerDragged ||=
			Math.hypot(
				event.clientX - runtime.pointerStart.x,
				event.clientY - runtime.pointerStart.y,
			) > dragDistance
	}

	function resetPointer() {
		runtime.pointerStart = null
		runtime.pointerDragged = false
	}

	// A click (not a drag) on a part selects it in the explorer
	function handleCanvasClick(event) {
		const clicked = !runtime.pointerDragged

		resetPointer()
		if (!clicked || !state.satelliteReady) return

		const item = findItemAt(event)

		if (item && item.id !== state.selectedId)
			explorer.navigate(item.id, { source: 'canvas' })
	}

	function findItemAt({ clientX, clientY }) {
		const bounds = canvas.getBoundingClientRect()

		pointer.x = ((clientX - bounds.left) / bounds.width) * 2 - 1
		pointer.y = -((clientY - bounds.top) / bounds.height) * 2 + 1
		raycaster.setFromCamera(pointer, camera)

		const target = explorerScene.pick(raycaster, getSelectedItem())

		return target && tree.find(target.scene, target.component)
	}

	// Size and layout ---------------------------------------------------------

	function bindRenderPipeline() {
		listen(document, 'visibilitychange', handleVisibilityChange)
		listen(reducedMotion, 'change', handleMotionPreferenceChange)
		listen(window, 'resize', syncLayout)
		resizeObserver = new ResizeObserver(resizeRenderer)
		resizeObserver.observe(viewer)
		resizeRenderer()
	}

	function handleVisibilityChange() {
		runtime.lastFrameTime = null
		requestRender()
	}

	function handleMotionPreferenceChange() {
		explorerScene.setRaysPlaying(raysShouldPlay())
		requestRender()
	}

	function resizeRenderer() {
		const { width, height } = viewer.getBoundingClientRect()

		if (width === 0 || height === 0) return

		viewerSize.width = width
		viewerSize.height = height
		camera.aspect = width / height
		renderer.setSize(width, height, false)
		viewOffset.setSize(width, height)
		syncLayout()
		updateViewOffsetTarget(true)
	}

	// The layout (panel, sheet, docked) follows the explorer's container
	// queries (layoutMode.js)
	function syncLayout() {
		const nextMode = readLayoutMode()
		const page = getExplorerPage()

		if (page) page.dataset.layout = nextMode
		if (nextMode === state.layoutMode) return

		state.layoutMode = nextMode
		if (state.satelliteReady && !state.cameraAdjusted) reframeSelection()
	}

	// The model is centred in the part of the 3D view that the explorer
	// (panel or sheet) does not cover
	function updateViewOffsetTarget(immediate = false) {
		const viewerBounds = viewer.getBoundingClientRect()
		const visibleBounds = visibleArea.getBoundingClientRect()

		viewOffset.setTarget(
			{
				left: Math.max(0, visibleBounds.left - viewerBounds.left),
				right: Math.max(0, viewerBounds.right - visibleBounds.right),
				bottom: Math.max(0, viewerBounds.bottom - visibleBounds.bottom),
			},
			immediate || prefersReducedMotion(),
		)
		requestRender()
	}

	// Rendering -----------------------------------------------------------------

	// One frame at a time, and only while the page is visible
	function requestRender() {
		if (runtime.frameRequest !== null || document.hidden) return

		runtime.frameRequest = requestAnimationFrame(renderFrame)
	}

	function renderFrame(time) {
		const frameMs =
			runtime.lastFrameTime === null ? 0 : time - runtime.lastFrameTime

		runtime.frameRequest = null
		if (document.hidden) return

		runtime.lastFrameTime = time
		TWEEN.update(time)
		if (runtime.compilingShaders) return
		drawFrame(time, frameMs)
	}

	// Moves everything that moves, renders, and asks for the next frame while
	// something is still moving
	function drawFrame(time, frameMs) {
		const tweening = TWEEN.getAll().some((tween) => tween.isPlaying())
		const turning = turnCamera(time, frameMs, tweening)
		const offsetMoving = viewOffset.update(getFrameDelta(frameMs) || 1 / 60)
		const viewMoving = runtime.interacting || tweening || offsetMoving
		const moving = turning || viewMoving || explorerScene.isAnimating()

		renderQuality.update(frameMs, moving, state.satelliteReady)
		syncCadInstances()
		// Simplified meshes only while the view moves fast on a device that
		// cannot keep up with full detail; everywhere else the model keeps full
		// detail, also while dragging
		motionDetail.update(
			explorerScene.getRoots(),
			viewMoving && renderQuality.isReduced(),
		)
		lighting.update(camera, controls.target)
		explorerScene.update(time)
		renderer.render(scene, camera)
		markers.setHidden(isCameraMoving())
		markers.update(
			camera,
			viewerSize.width,
			viewerSize.height,
			markerCenter,
		)
		if (moving) requestRender()
	}

	function getFrameDelta(frameMs) {
		return Math.min(frameMs / 1000, 0.1)
	}

	// The slow automatic turn: OrbitControls' auto-rotate around the whole
	// satellite, cameraOrbit.js around a selected part. Returns whether the
	// camera turns.
	function turnCamera(time, frameMs, tweening) {
		const ambientMotion = isAmbientMotionAllowed(time, tweening)
		const orbiting = updateOrbit(ambientMotion, frameMs)

		updateControls(getFrameDelta(frameMs))

		return controls.autoRotate || orbiting
	}

	function updateOrbit(ambientMotion, frameMs) {
		controls.autoRotate =
			ambientMotion && getSelectedItem().scene === 'satellite'

		return cameraOrbit.update(Math.min(frameMs / 1000, 0.25), ambientMotion)
	}

	// Not while the visitor or the camera moves, not right after the visitor
	// let go, and not when the visitor prefers less motion
	function isAmbientMotionAllowed(time, tweening) {
		return (
			state.satelliteReady &&
			!state.rotationPaused &&
			!runtime.interacting &&
			!prefersReducedMotion() &&
			!tweening &&
			time - runtime.lastInteractionTime > orbitResumeDelay
		)
	}

	// The batched meshes only follow the visibility and highlights of the CAD
	// model when the selection, preview or view changed
	function syncCadInstances() {
		const nextCadStateKey = [
			state.selectedId,
			state.previewId,
			state.outerPanelsVisible,
			explorerScene.getCurrentRepresentation(),
		].join('|')

		if (nextCadStateKey === cadStateKey) return

		for (const root of explorerScene.getRoots())
			root?.userData.cadInstances?.sync()
		cadStateKey = nextCadStateKey
	}
}

function wait(milliseconds) {
	return new Promise((resolve) => setTimeout(resolve, milliseconds))
}
