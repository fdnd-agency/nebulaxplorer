import { NodeIO, getBounds } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import {
	compactPrimitive,
	dedup,
	dequantize,
	meshopt,
	prune,
	weld,
} from '@gltf-transform/functions'
import {
	MeshoptEncoder,
	MeshoptDecoder,
	MeshoptSimplifier,
} from 'meshoptimizer'
import { normalizeCadName } from '../src/lib/scene/cadNames.js'
import { getComponentFromPath } from '../src/lib/scene/objects/satelliteComponents.js'

// Makes the viewer model from the CAD export. Every part is simplified until
// its shape is off by at most `errorMm` millimetres at its real size in the
// satellite. Small parts like screws and washers lose the detail you can't
// see, large surfaces stay sharp. The camera comes much closer to the
// components in their close-ups, so their parts keep more detail: an error of
// at most `closeUpShare` of the component's size, about one pixel at the
// closest zoom. Names, colours and the node tree stay the same, the 3D code relies on
// them.
//
// Usage: node scripts/optimize-model.mjs input.glb output.glb [errorMm]

// Keeps the shading of rounded parts close to the original
const normalWeights = [0.02, 0.02, 0.02]
const metresPerMillimetre = 0.001
const closeUpShare = 0.0015
const componentSizes = new Map()

const [input, output, errorMm = '0.25'] = process.argv.slice(2)
const error = Number(errorMm) * metresPerMillimetre

if (!input || !output || !(error > 0))
	throw new Error('Usage: optimize-model.mjs input.glb output.glb [errorMm]')

await Promise.all([
	MeshoptEncoder.ready,
	MeshoptDecoder.ready,
	MeshoptSimplifier.ready,
])

const io = new NodeIO()
	.registerExtensions(ALL_EXTENSIONS)
	.registerDependencies({
		'meshopt.encoder': MeshoptEncoder,
		'meshopt.decoder': MeshoptDecoder,
	})
const document = await io.read(input)
const before = countTriangles(document)

await document.transform(dequantize(), dedup(), weld())
simplifyMeshes(document, error)
await document.transform(
	prune({ keepLeaves: true }),
	meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
)
await io.write(output, document)

console.log(`${before} → ${countTriangles(document)} triangles drawn`)

function simplifyMeshes(document, error) {
	const meshErrors = getMeshErrors(document, error)

	for (const [mesh, localError] of meshErrors)
		for (const primitive of mesh.listPrimitives())
			simplifyPrimitive(primitive, localError)
}

// The error in the mesh's own units. A mesh can be used by several nodes, the
// one that needs the most detail decides.
function getMeshErrors(document, error) {
	const meshErrors = new Map()

	for (const node of document.getRoot().listNodes()) {
		const mesh = node.getMesh()

		if (!mesh) continue

		const localError = getNodeError(node, error) / getWorldScale(node)

		meshErrors.set(
			mesh,
			Math.min(meshErrors.get(mesh) ?? Infinity, localError),
		)
	}

	return meshErrors
}

// In metres. The close-up shows the whole component (one sun sensor, the
// star tracker), so its size decides, not the size of the part itself.
function getNodeError(node, error) {
	const componentNode = getComponentNode(node)

	if (!componentNode) return error

	return Math.min(error, getSize(componentNode) * closeUpShare)
}

function getSize(node) {
	if (!componentSizes.has(node)) {
		const { min, max } = getBounds(node)

		componentSizes.set(
			node,
			Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]),
		)
	}

	return componentSizes.get(node)
}

// The outermost node named after a component, e.g. one of the sun sensors
function getComponentNode(node) {
	let componentNode = null

	for (let current = node; current; current = current.getParentNode())
		if (getComponentFromPath(normalizeCadName(current.getName())))
			componentNode = current

	return componentNode
}

function getWorldScale(node) {
	const matrix = node.getWorldMatrix()

	return Math.max(
		Math.hypot(matrix[0], matrix[1], matrix[2]),
		Math.hypot(matrix[4], matrix[5], matrix[6]),
		Math.hypot(matrix[8], matrix[9], matrix[10]),
	)
}

// `localError` is in the mesh's own units, meshoptimizer wants it relative to
// the size of the mesh
function simplifyPrimitive(primitive, localError) {
	const indices = primitive.getIndices()
	const positions = primitive.getAttribute('POSITION')
	const normals = primitive.getAttribute('NORMAL')

	if (!indices || !normals || primitive.getMode() !== 4) return

	const positionArray = Float32Array.from(positions.getArray())
	const extent = MeshoptSimplifier.getScale(positionArray, 3)
	const [result] = MeshoptSimplifier.simplifyWithAttributes(
		Uint32Array.from(indices.getArray()),
		positionArray,
		3,
		Float32Array.from(normals.getArray()),
		3,
		normalWeights,
		null,
		0,
		localError / extent,
		['LockBorder'],
	)

	if (!result.length || result.length >= indices.getCount()) return

	indices.setArray(result)
	compactPrimitive(primitive)
}

function countTriangles(document) {
	const uses = new Map()
	let triangles = 0

	for (const node of document.getRoot().listNodes()) {
		const mesh = node.getMesh()

		if (mesh) uses.set(mesh, (uses.get(mesh) ?? 0) + 1)
	}

	for (const [mesh, count] of uses)
		for (const primitive of mesh.listPrimitives())
			triangles += ((primitive.getIndices()?.getCount() ?? 0) / 3) * count

	return Math.round(triangles)
}
