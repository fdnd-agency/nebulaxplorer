import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

// Decoding the models runs in this many workers instead of on the page
const decoderWorkers = 2

let workersStarted = false

// A loader for the GLB models, which are compressed with meshopt
// (scripts/optimize-model.mjs)
export function createModelLoader() {
	startDecoderWorkers()

	return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
}

// Without workers (the checks in Node) the decoder works on the main thread
function startDecoderWorkers() {
	if (workersStarted || typeof Worker === 'undefined') return

	workersStarted = true
	MeshoptDecoder.useWorkers(decoderWorkers)
}
