import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

// Size (px per cube side) and blur of the reflections from the room
const environmentSize = 256
const environmentBlur = 0.04

// A studio setup: soft reflections from a room, and a key, fill and rim light
// that stay in the same place relative to the camera, so the model is lit the
// same way from every side. `ready` resolves once the reflections are there.
export function createLights(scene, renderer) {
	const ready = createEnvironment(renderer).then((environment) => {
		scene.environment = environment
	})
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

	scene.environmentIntensity = 0.65
	scene.add(hemisphere, key, fill, rim, key.target, fill.target, rim.target)

	return { ready, update }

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

// The room as reflections (PMREM). Rendering it is quick, but compiling its
// shaders blocked the page for most of a second on a slow phone, so those
// are compiled first in the background
async function createEnvironment(renderer) {
	const room = new RoomEnvironment()
	const generator = new THREE.PMREMGenerator(renderer)

	await compileEnvironmentShaders(renderer, generator, room)
	const texture = generator.fromScene(room, environmentBlur, 0.1, 100, {
		size: environmentSize,
	}).texture

	generator.dispose()
	room.dispose()

	return texture
}

// compileAsync uses KHR_parallel_shader_compile. PMREMGenerator has no public
// way to compile in advance, so this uses its GGX and blur materials. If a
// three.js update changes those, fromScene still works: it then compiles
// on the main thread again.
async function compileEnvironmentShaders(renderer, generator, room) {
	const shaders = new THREE.Scene()
	const camera = new THREE.PerspectiveCamera()
	// PMREM renders into a render target, so compile for one as well
	// (no tone mapping, linear colors), or the shaders do not match
	const target = new THREE.WebGLRenderTarget(1, 1, {
		type: THREE.HalfFloatType,
	})
	const previousTarget = renderer.getRenderTarget()

	try {
		generator._setSize(environmentSize)
		generator._allocateTargets().dispose()
		for (const material of [
			generator._ggxMaterial,
			generator._blurMaterial,
		])
			if (material)
				shaders.add(
					new THREE.Mesh(generator._lodMeshes[0].geometry, material),
				)
		renderer.setRenderTarget(target)
		const compiling = Promise.all([
			renderer.compileAsync(shaders, camera),
			renderer.compileAsync(room, camera),
		])
		renderer.setRenderTarget(previousTarget)
		await compiling
	} catch (error) {
		renderer.setRenderTarget(previousTarget)
		console.warn('Reflection shaders not compiled in advance', error)
	}
	target.dispose()
}
