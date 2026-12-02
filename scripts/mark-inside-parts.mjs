// Marks the parts of the satellite that can't be seen from outside, so the 3D
// viewer can skip them in the outside view (CadInstances.js). The model is
// rendered from all sides with every part in its own colour; a part that never
// shows a single pixel gets `insideOnly: true` in its node extras.
// Run it after optimize-model.mjs:
//
//   node scripts/mark-inside-parts.mjs src/lib/assets/models/satellite/Satellite.viewer.glb
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'

// Every view is 4096 × 4096 pixels in 2 × 2 tiles: about a quarter of a
// millimetre per pixel, so parts behind narrow gaps count as visible
const tileSize = 4096
const tiles = 2
const directions = 600
const origin = 'http://parts.local'
const projectRoot = new URL('../', import.meta.url)

const page = `<!doctype html>
<script type="importmap">
	{
		"imports": {
			"three": "/node_modules/three/build/three.module.js",
			"three/addons/": "/node_modules/three/examples/jsm/"
		}
	}
</script>
<script type="module">
	import * as THREE from 'three'
	import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
	import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

	window.findHiddenNodes = async ({ tileSize, tiles, directions }) => {
		const gltf = await new GLTFLoader()
			.setMeshoptDecoder(MeshoptDecoder)
			.loadAsync('/model.glb')
		const scene = new THREE.Scene()
		const meshes = []
		const renderer = new THREE.WebGLRenderer({ antialias: false })
		const target = new THREE.WebGLRenderTarget(tileSize, tileSize)
		const pixels = new Uint8Array(tileSize * tileSize * 4)

		scene.add(gltf.scene)
		gltf.scene.updateMatrixWorld(true)
		gltf.scene.traverse((mesh) => mesh.isMesh && meshes.push(mesh))
		meshes.forEach((mesh, index) => {
			mesh.material = new THREE.MeshBasicMaterial({
				color: new THREE.Color().setHex(index + 1, THREE.LinearSRGBColorSpace),
				side: THREE.DoubleSide,
			})
		})
		renderer.outputColorSpace = THREE.LinearSRGBColorSpace
		renderer.setRenderTarget(target)

		const sphere = new THREE.Box3()
			.setFromObject(gltf.scene)
			.getBoundingSphere(new THREE.Sphere())
		const camera = new THREE.OrthographicCamera()
		const pixelCounts = new Uint32Array(meshes.length + 1)

		camera.near = 0.01
		camera.far = sphere.radius * 4
		for (const direction of getDirections(directions)) {
			camera.position
				.copy(sphere.center)
				.addScaledVector(direction, sphere.radius * 2)
			camera.up.set(0, 1, 0)
			if (Math.abs(direction.y) > 0.99) camera.up.set(1, 0, 0)
			camera.lookAt(sphere.center)
			for (let x = 0; x < tiles; x++)
				for (let y = 0; y < tiles; y++) renderTile(x, y)
		}

		// A node is only hidden when all of its meshes are
		const visibleNodes = new Set(
			meshes
				.filter((mesh, index) => pixelCounts[index + 1] > 0)
				.map(getNodeIndex),
		)

		return [...new Set(meshes.map(getNodeIndex))].filter(
			(nodeIndex) => !visibleNodes.has(nodeIndex),
		)

		function renderTile(x, y) {
			const width = (sphere.radius * 2) / tiles

			camera.left = -sphere.radius + x * width
			camera.right = camera.left + width
			camera.bottom = -sphere.radius + y * width
			camera.top = camera.bottom + width
			camera.updateProjectionMatrix()
			renderer.render(scene, camera)
			renderer.readRenderTargetPixels(target, 0, 0, tileSize, tileSize, pixels)
			for (let index = 0; index < pixels.length; index += 4)
				pixelCounts[
					(pixels[index] << 16) | (pixels[index + 1] << 8) | pixels[index + 2]
				]++
		}

		// A mesh with several materials is a group of meshes in three.js, the
		// node is the group
		function getNodeIndex(mesh) {
			for (let object = mesh; object; object = object.parent) {
				const nodeIndex = gltf.parser.associations.get(object)?.nodes

				if (nodeIndex !== undefined) return nodeIndex
			}

			return null
		}
	}

	// Evenly spread over a sphere (Fibonacci sphere)
	function getDirections(count) {
		const goldenAngle = Math.PI * (3 - Math.sqrt(5))

		return Array.from({ length: count }, (_, index) => {
			const y = 1 - (index / (count - 1)) * 2
			const radius = Math.sqrt(1 - y * y)
			const angle = goldenAngle * index

			return new THREE.Vector3(
				Math.cos(angle) * radius,
				y,
				Math.sin(angle) * radius,
			)
		})
	}

	window.ready = true
</script>`

const [modelPath] = process.argv.slice(2)

if (!modelPath) throw new Error('Usage: mark-inside-parts.mjs model.glb')

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready])

const io = new NodeIO()
	.registerExtensions(ALL_EXTENSIONS)
	.registerDependencies({
		'meshopt.decoder': MeshoptDecoder,
		'meshopt.encoder': MeshoptEncoder,
	})
const document = await io.read(modelPath)
const nodes = document.getRoot().listNodes()
const hiddenNodes = await findHiddenNodes(modelPath)

for (const node of nodes) {
	const { insideOnly, ...extras } = node.getExtras()

	node.setExtras(extras)
}
for (const index of hiddenNodes) {
	if (index === null) throw new Error('A mesh without a node')

	nodes[index].setExtras({ ...nodes[index].getExtras(), insideOnly: true })
}
await io.write(modelPath, document)

console.log(
	`${hiddenNodes.length} of ${nodes.filter((node) => node.getMesh()).length} parts are only visible inside`,
)

// Every file comes straight from the project folder, without a server
async function findHiddenNodes(modelPath) {
	const browser = await chromium.launch({ channel: 'chrome' })
	const browserPage = await browser.newPage()

	await browserPage.route(`${origin}/**`, (route) =>
		serveFile(route, modelPath),
	)
	await browserPage.goto(`${origin}/`)
	await browserPage.waitForFunction(() => window.ready)

	const hidden = await browserPage.evaluate(
		(options) => window.findHiddenNodes(options),
		{ tileSize, tiles, directions },
	)

	await browser.close()

	return hidden
}

async function serveFile(route, modelPath) {
	const { pathname } = new URL(route.request().url())

	if (pathname === '/')
		return route.fulfill({ contentType: 'text/html', body: page })
	if (pathname === '/model.glb')
		return route.fulfill({ body: await fs.readFile(modelPath) })
	if (pathname.startsWith('/node_modules/three/'))
		return route.fulfill({
			contentType: 'text/javascript',
			body: await fs.readFile(
				fileURLToPath(new URL(`.${pathname}`, projectRoot)),
			),
		})

	return route.fulfill({ status: 404 })
}
