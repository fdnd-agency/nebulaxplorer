import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

// A studio setup: soft reflections from a room, and a key, fill and rim light
// that stay in the same place relative to the camera, so the model is lit the
// same way from every side
export function createLights(scene, renderer) {
	const environment = createEnvironment(renderer)
	const hemisphere = new THREE.HemisphereLight(0xdfe8f2, 0x253140, 0.18)
	const key = new THREE.DirectionalLight(0xfff4e8, 1.9)
	const fill = new THREE.DirectionalLight(0xd3e1f2, 0.45)
	const rim = new THREE.DirectionalLight(0xd7e8ff, 1.2)
	// Where each light sits, seen from the camera (x right, y up, z toward it)
	const offsets = [
		[key, new THREE.Vector3(-3, 4, 6)],
		[fill, new THREE.Vector3(4, 1, 3)],
		[rim, new THREE.Vector3(1, 3, -4)],
	]

	scene.environment = environment
	scene.environmentIntensity = 0.65
	scene.add(hemisphere, key, fill, rim, key.target, fill.target, rim.target)

	return { update }

	function update(camera, target) {
		for (const [light, offset] of offsets) {
			light.position
				.copy(offset)
				.applyQuaternion(camera.quaternion)
				.add(target)
			light.target.position.copy(target)
		}
	}
}

function createEnvironment(renderer) {
	const room = new RoomEnvironment()
	const generator = new THREE.PMREMGenerator(renderer)
	const texture = generator.fromScene(room, 0.04).texture

	generator.dispose()
	room.dispose()

	return texture
}
