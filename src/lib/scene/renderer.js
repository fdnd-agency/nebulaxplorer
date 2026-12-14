import * as THREE from 'three'
import { sortGhostsFrontToBack } from './objects/SelectionHighlight.js'

// Sharper than this costs a lot of speed for detail that is hard to see
const maximumPixelRatio = 2

// Returns null without a canvas or without WebGL; the explorer then works
// without the 3D view
export function createRenderer() {
	const canvas = document.querySelector('#app')

	if (!canvas) return null

	try {
		return configureRenderer(
			new THREE.WebGLRenderer({
				canvas,
				antialias: true,
				alpha: true,
				powerPreference: 'high-performance',
			}),
		)
	} catch {
		return null
	}
}

function configureRenderer(renderer) {
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, maximumPixelRatio))
	renderer.outputColorSpace = THREE.SRGBColorSpace
	renderer.toneMapping = THREE.ACESFilmicToneMapping
	renderer.toneMappingExposure = 0.9
	renderer.setTransparentSort(sortGhostsFrontToBack)

	return renderer
}
