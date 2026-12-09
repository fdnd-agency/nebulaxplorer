import TWEEN from 'three/examples/jsm/libs/tween.module.js'
import * as THREE from 'three'
import { getFitDistance } from './camera.js'

let cameraTween

export function stopCameraTween() {
	cameraTween?.stop()
	cameraTween = undefined
}

export function isCameraMoving() {
	return Boolean(cameraTween?.isPlaying())
}

// Flies the camera to a framing of a whole model (getModelFraming). During
// the flight the camera's limits are wide enough for where it starts and
// where it ends; at the end they become the framing's own limits.
export function moveCamera(controls, camera, framing, duration = 1000) {
	const direction = framing.position.clone().sub(framing.target)
	const distance = direction.length()

	stopCameraTween()
	camera.up.set(0, 1, 0)
	camera.near = Math.min(camera.near, framing.near)
	camera.far = Math.max(camera.far, framing.far)
	camera.updateProjectionMatrix()
	controls.minDistance = Math.min(controls.minDistance, framing.minDistance)
	controls.maxDistance = Math.max(controls.maxDistance, framing.maxDistance)
	flyCamera(
		controls,
		camera,
		{ target: framing.target, direction: direction.normalize(), distance },
		duration,
		() => settleCamera(controls, camera, framing),
	)
}

// Flies the camera to a selected component. The distance is a mix of the
// current distance and one that fits the component in view (componentRadius),
// within limits based on the whole satellite (satelliteRadius), so the camera
// never ends up inside the model or so far away that the part is a dot. Small
// parts (`detailView`, like the sun sensor) get a real close-up.
export function updateCamera(
	controls,
	camera,
	focus,
	duration = 1100,
	{ aspect = camera.aspect } = {},
) {
	const maximumDistance = focus.satelliteRadius * 2.75
	const distance = focus.detailView
		? getCloseUpDistance(camera, focus, aspect)
		: getComponentDistance(controls, camera, focus, aspect)

	stopCameraTween()
	camera.up.set(0, 1, 0)
	if (focus.detailView) {
		controls.minDistance = distance * 0.65
		controls.maxDistance = maximumDistance
	} else {
		controls.minDistance = focus.satelliteRadius * 0.75
		controls.maxDistance = Math.max(controls.maxDistance, distance * 1.25)
	}
	flyCamera(
		controls,
		camera,
		{
			target: focus.componentCenter,
			direction: focus.direction,
			distance,
		},
		duration,
	)
}

function getComponentDistance(controls, camera, focus, aspect) {
	const currentDistance = camera.position.distanceTo(controls.target)
	const minimumDistance = Math.max(
		focus.satelliteRadius * 1.2,
		focus.componentRadius * 4.5,
	)
	const maximumDistance = focus.satelliteRadius * 2.75
	const componentDistance = THREE.MathUtils.clamp(
		focus.satelliteRadius * 1.55 + focus.componentRadius * 4.5,
		minimumDistance,
		maximumDistance,
	)
	const distance = THREE.MathUtils.clamp(
		THREE.MathUtils.lerp(currentDistance, componentDistance, 0.35),
		minimumDistance,
		maximumDistance,
	)

	return Math.max(
		distance,
		getFitDistance(camera, focus.componentRadius, aspect) * 1.15,
	)
}

function getCloseUpDistance(camera, focus, aspect) {
	return getFitDistance(camera, focus.componentRadius, aspect) * 2.5
}

// The camera circles around to the new side while it moves to the new target
// and distance, instead of flying straight through the model
function flyCamera(controls, camera, end, duration, onComplete = () => {}) {
	if (duration === 0) {
		placeCamera(controls, camera, end.target, end.direction, end.distance)
		onComplete()
		return
	}

	cameraTween = createOrbitTween(controls, camera, end, duration)
		.onComplete(() => {
			cameraTween = undefined
			onComplete()
		})
		.start()
}

function createOrbitTween(controls, camera, end, duration) {
	const startTarget = controls.target.clone()
	const startDirection = camera.position.clone().sub(startTarget).normalize()
	const startDistance = camera.position.distanceTo(startTarget)
	const orbitRotation = new THREE.Quaternion().setFromUnitVectors(
		startDirection,
		end.direction,
	)
	const orbitQuaternion = new THREE.Quaternion()
	const direction = new THREE.Vector3()
	const target = new THREE.Vector3()

	return new TWEEN.Tween({ progress: 0 })
		.to({ progress: 1 }, duration)
		.easing(TWEEN.Easing.Cubic.InOut)
		.onUpdate(({ progress }) => {
			target.lerpVectors(startTarget, end.target, progress)
			orbitQuaternion.identity().slerp(orbitRotation, progress)
			direction.copy(startDirection).applyQuaternion(orbitQuaternion)
			placeCamera(
				controls,
				camera,
				target,
				direction,
				THREE.MathUtils.lerp(startDistance, end.distance, progress),
			)
		})
}

function placeCamera(controls, camera, target, direction, distance) {
	camera.position.copy(target).addScaledVector(direction, distance)
	controls.target.copy(target)
	controls.update()
}

function settleCamera(controls, camera, framing) {
	camera.near = framing.near
	camera.far = framing.far
	camera.updateProjectionMatrix()
	controls.minDistance = framing.minDistance
	controls.maxDistance = framing.maxDistance
}
