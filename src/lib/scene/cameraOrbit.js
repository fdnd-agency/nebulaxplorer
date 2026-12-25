import { MathUtils, Spherical, Vector3 } from 'three'

// Reused every frame, so the orbit creates no garbage
const offset = new Vector3()
const spherical = new Spherical()

// The camera keeps the elevation of the poles out of reach (radians)
const poleMargin = 0.08

// The slow automatic swing around a selected part (settings come from
// getOrbitSettings in explorerScene.js). It eases in, and only adds its own
// movement since the last frame, so a rotation by the visitor stays.
export function createCameraOrbit(camera, controls) {
	let settings = null
	let phase = 0
	let ramp = 0
	let appliedAzimuth = 0
	let appliedElevation = 0

	return {
		setSettings,
		restart,
		hasOrbit: () => Boolean(settings),
		update,
	}

	function setSettings(nextSettings) {
		settings = nextSettings
		restart()
	}

	function restart() {
		phase = 0
		ramp = 0
		appliedAzimuth = 0
		appliedElevation = 0
	}

	// Returns whether the camera moved
	function update(delta, enabled) {
		if (!settings || !enabled) {
			restart()
			return false
		}

		ramp = Math.min(1, ramp + delta / settings.easeIn)
		phase += delta * ((Math.PI * 2) / settings.period) * ramp * ramp
		turnCamera(
			MathUtils.degToRad(settings.azimuth) * Math.sin(phase),
			MathUtils.degToRad(settings.elevation) * Math.sin(phase * 0.5),
		)

		return true
	}

	function turnCamera(azimuth, elevation) {
		offset.copy(camera.position).sub(controls.target)
		spherical.setFromVector3(offset)
		spherical.theta += azimuth - appliedAzimuth
		spherical.phi = MathUtils.clamp(
			spherical.phi - (elevation - appliedElevation),
			poleMargin,
			Math.PI - poleMargin,
		)
		appliedAzimuth = azimuth
		appliedElevation = elevation
		offset.setFromSpherical(spherical)
		camera.position.copy(controls.target).add(offset)
		camera.lookAt(controls.target)
	}
}
