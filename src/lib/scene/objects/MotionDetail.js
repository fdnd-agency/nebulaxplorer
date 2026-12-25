import { BufferAttribute } from 'three'
import { toFloat32Array } from '../geometry.js'

// Performance on slower devices: while the satellite is dragged or the camera
// flies, the heaviest meshes are swapped for simplified versions (made in a
// web worker with meshoptimizer), and swapped back when the movement stops. It
// is only used when renderQuality has stepped down (renderQuality.js).

// Meshes with fewer indices (three per triangle) are not worth simplifying
const smallestIndexCount = 300

export function createMotionDetail() {
	const worker = createWorker()
	const records = new Map()
	const queue = []
	let active = null
	let nextId = 0
	let stopped = false

	if (!worker) return { update() {} }

	worker.onmessage = handleResult
	worker.onerror = stop

	return { getStats, update }

	function getStats() {
		return {
			pending: queue.length + (active ? 1 : 0),
			geometries: records.size,
			ready: [...records.values()].filter((record) => record.motion)
				.length,
		}
	}

	// `moving`: use the simplified meshes that are ready, or else the full ones
	function update(roots, moving) {
		for (const root of roots) {
			if (!root?.visible) continue

			root.userData.cadInstances?.renderRoot.traverse((mesh) =>
				updateMesh(mesh, moving),
			)
		}
	}

	function updateMesh(mesh, moving) {
		const record = isSimplifiable(mesh) ? getRecord(mesh.geometry) : null

		if (record)
			mesh.geometry.setIndex(
				moving && record.motion ? record.motion : record.full,
			)
	}

	function getRecord(geometry) {
		if (records.has(geometry)) return records.get(geometry)

		return isLargeEnough(geometry) ? addRecord(geometry) : null
	}

	function addRecord(geometry) {
		const record = {
			geometry,
			id: nextId,
			full: geometry.index,
			motion: null,
		}

		nextId += 1
		records.set(geometry, record)
		queue.push(record)
		schedule()
		geometry.addEventListener('dispose', () => removeRecord(record))

		return record
	}

	function removeRecord(record) {
		const index = queue.indexOf(record)

		records.delete(record.geometry)
		if (index >= 0) queue.splice(index, 1)
	}

	// One mesh at a time, when the browser has nothing else to do
	function schedule() {
		if (typeof requestIdleCallback === 'function')
			requestIdleCallback(sendNext, { timeout: 1000 })
		else setTimeout(sendNext, 0)
	}

	function sendNext() {
		if (active || stopped || !queue.length) return

		active = queue.shift()

		const positions = toFloat32Array(active.geometry.attributes.position)
		const normals = toFloat32Array(active.geometry.attributes.normal)
		const indices = new Uint32Array(active.full.array)

		worker.postMessage({ id: active.id, positions, normals, indices }, [
			positions.buffer,
			normals.buffer,
			indices.buffer,
		])
	}

	// A simplified mesh is only kept when it has fewer triangles
	function handleResult({ data }) {
		if (active?.id !== data.id) return

		if (data.indices && data.indices.length < active.full.count)
			active.motion = new BufferAttribute(data.indices, 1)
		active = null
		schedule()
	}

	function stop() {
		stopped = true
		active = null
		queue.length = 0
		worker.terminate()
	}
}

function createWorker() {
	try {
		return new Worker(new URL('./simplify.worker.js', import.meta.url), {
			type: 'module',
		})
	} catch {
		return null
	}
}

// The solar panels keep their full detail
function isSimplifiable(mesh) {
	return (
		mesh.isMesh &&
		mesh.visible &&
		mesh.userData.cadComponent !== 'solarPanel'
	)
}

function isLargeEnough(geometry) {
	return (
		geometry.index &&
		geometry.attributes.normal &&
		geometry.index.count >= smallestIndexCount
	)
}
