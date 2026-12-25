import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

// A loader for the GLB models, which are compressed with meshopt
// (scripts/optimize-model.mjs)
export function createModelLoader() {
	return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
}
