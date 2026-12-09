import { MeshoptSimplifier } from 'meshoptimizer'

// Simplifies one mesh for MotionDetail.js, away from the page so the 3D view
// keeps running. The result keeps about 30 % of the triangles and the mesh's
// open edges, and answers with only the id when simplifying fails.
const targetShare = 0.3
const targetError = 0.003
const normalWeights = [0.1, 0.1, 0.1]

self.onmessage = simplify

async function simplify({ data }) {
	const { id, indices, positions, normals } = data

	try {
		await MeshoptSimplifier.ready

		const [result] = MeshoptSimplifier.simplifyWithAttributes(
			indices,
			positions,
			3,
			normals,
			3,
			normalWeights,
			null,
			getTargetIndexCount(indices),
			targetError,
			['LockBorder'],
		)

		self.postMessage({ id, indices: result }, [result.buffer])
	} catch {
		self.postMessage({ id })
	}
}

// Three indices per triangle
function getTargetIndexCount(indices) {
	return Math.floor((indices.length * targetShare) / 3) * 3
}
