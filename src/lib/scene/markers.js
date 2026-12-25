import { Vector3 } from 'three'

// Reused every frame, so moving the markers creates no garbage
const projected = new Vector3()
const toAnchor = new Vector3()
const toCamera = new Vector3()

// The numbered markers on the 3D model. Each one is a link to its part
// (#id), placed over the part on every frame.
export function createMarkers(container, { onPreview, onSelect }) {
	let markers = []

	return {
		set,
		setLabels,
		setPreview,
		setHidden: (hidden) => container.classList.toggle('is-hidden', hidden),
		update,
	}

	function set(nextMarkers) {
		markers = nextMarkers.map((marker) => ({
			...marker,
			element: createMarkerElement(marker),
		}))
		container.replaceChildren(...markers.map((marker) => marker.element))
	}

	function setLabels(getLabel) {
		for (const marker of markers)
			marker.element.querySelector('.viewer-marker-label').textContent =
				getLabel(marker.id)
	}

	function setPreview(id) {
		for (const marker of markers)
			marker.element.classList.toggle('is-previewed', marker.id === id)
	}

	function update(camera, width, height, center) {
		for (const marker of markers)
			placeMarker(marker, camera, { width, height }, center)
	}

	// The marker is skipped by Tab: the same parts are links in the explorer
	function createMarkerElement({ id, number, label }) {
		const element = document.createElement('a')

		element.className = 'viewer-marker'
		element.href = `#${id}`
		element.tabIndex = -1
		element.append(
			createSpan('viewer-marker-number', number),
			createSpan('viewer-marker-label', label),
		)
		element.addEventListener('pointerenter', () => onPreview(id))
		element.addEventListener('pointerleave', () => onPreview(null))
		element.addEventListener('click', (event) => {
			event.preventDefault()
			onSelect(id)
		})

		return element
	}
}

function createSpan(className, text) {
	const span = document.createElement('span')

	span.className = className
	span.textContent = text

	return span
}

// Hidden outside the view; dimmed when the part is on the far side of the
// model (`center`)
function placeMarker({ element, position }, camera, size, center) {
	const visible = isInView(projected.copy(position).project(camera))

	element.hidden = !visible
	if (!visible) return

	element.style.transform = getScreenTransform(projected, size)
	if (center)
		element.classList.toggle(
			'is-behind',
			isBehind(position, camera, center),
		)
}

function isInView(point) {
	return point.z < 1 && Math.abs(point.x) <= 1.02 && Math.abs(point.y) <= 1.02
}

function getScreenTransform(point, { width, height }) {
	const x = ((point.x + 1) / 2) * width
	const y = ((1 - point.y) / 2) * height

	return `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
}

function isBehind(position, camera, center) {
	toAnchor.copy(position).sub(center)
	toCamera.copy(camera.position).sub(center)

	return toAnchor.lengthSq() > 1e-6 && toAnchor.dot(toCamera) < 0
}
