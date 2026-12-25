import {
	Scene,
	Color,
	Texture,
	TextureLoader,
	SRGBColorSpace,
	MirroredRepeatWrapping,
	ShaderMaterial,
	BackSide,
	Mesh,
	SphereGeometry,
} from 'three'
import { prefersReducedMotion } from '../utils/preferences.js'

const skyUrl = '/media/nebula-orbital-background-v2.webp'
const spaceColor = 0x05080e

// The nebula photo on a large sphere around the scene, always behind
// everything else
const SKY_VERTEX_SHADER = `
  varying vec3 skyDirection;

  void main() {
    skyDirection = position;
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position.z = gl_Position.w * 0.99999;
  }
`

// The photo covers the front of the sphere and fades out behind it; it
// drifts very slowly
const SKY_FRAGMENT_SHADER = `
  uniform sampler2D skyMap;
  uniform float skyTime;
  varying vec3 skyDirection;

  void main() {
    vec3 d = normalize(skyDirection);
    float longitude = atan(d.x, -d.z);
    float latitude = asin(clamp(d.y, -1.0, 1.0));
    vec2 uv = vec2(0.5 + longitude / 1.1, 0.5 + latitude / 0.65);
    uv += vec2(sin(skyTime * 0.007), cos(skyTime * 0.005)) * 0.003;

    vec4 texel = texture2D(skyMap, uv);
    float fade = 1.0 - smoothstep(2.7, 3.1415927, abs(longitude));

    gl_FragColor = vec4(texel.rgb * 0.22 * fade, 1.0);
    #include <colorspace_fragment>
  }
`

// With data saver on (`loadBackground: false`) the photo is only loaded
// with the 3D model, through scene.userData.loadBackground
export function createScene(
	requestRender = () => {},
	{ loadBackground = true } = {},
) {
	const scene = new Scene()
	const texture = loadBackground
		? createSkyTexture(requestRender)
		: configureSkyTexture(new Texture())
	const material = createSkyMaterial(texture)
	const sky = createSkyMesh(material, loadBackground)

	scene.background = new Color(spaceColor)
	scene.add(sky)
	scene.userData.loadBackground = createBackgroundLoader(
		sky,
		material,
		requestRender,
	)

	return scene
}

function createSkyTexture(onLoad, onError) {
	const texture = new TextureLoader().load(skyUrl, onLoad, undefined, onError)

	return configureSkyTexture(texture)
}

function configureSkyTexture(texture) {
	texture.colorSpace = SRGBColorSpace
	texture.wrapS = MirroredRepeatWrapping
	texture.wrapT = MirroredRepeatWrapping

	return texture
}

function createSkyMaterial(texture) {
	return new ShaderMaterial({
		uniforms: {
			skyMap: { value: texture },
			skyTime: { value: 0 },
		},
		side: BackSide,
		depthWrite: false,
		depthTest: false,
		toneMapped: false,
		vertexShader: SKY_VERTEX_SHADER,
		fragmentShader: SKY_FRAGMENT_SHADER,
	})
}

function createSkyMesh(material, visible) {
	const sky = new Mesh(new SphereGeometry(500, 32, 16), material)

	sky.renderOrder = -1100
	sky.name = 'NebulaSky'
	sky.frustumCulled = false
	sky.visible = visible
	sky.onBeforeRender = () => updateSkyTime(material)

	return sky
}

function updateSkyTime(material) {
	material.uniforms.skyTime.value = prefersReducedMotion()
		? 0
		: performance.now() / 1000
}

// Loads the photo once, also when the button is pressed again while it loads
function createBackgroundLoader(sky, material, requestRender) {
	let isLoading = false

	return function loadBackground() {
		if (sky.visible || isLoading) return

		isLoading = true
		material.uniforms.skyMap.value = createSkyTexture(
			() => {
				sky.visible = true
				isLoading = false
				requestRender()
			},
			() => {
				isLoading = false
			},
		)
	}
}
