const sides = ['left', 'right', 'bottom']

// The explorer (panel or sheet) covers part of the 3D view. The camera's view
// offset moves the model into the middle of the part that stays visible, and
// glides there when the explorer changes size.
export function createViewOffset(camera) {
	// The space the explorer covers on each side of the 3D view
	const current = { left: 0, right: 0, bottom: 0 }
	const target = { left: 0, right: 0, bottom: 0 }
	let width = 1
	let height = 1

	return {
		setSize,
		setTarget,
		update,
		getVisibleAspect,
	}

	function setSize(nextWidth, nextHeight) {
		width = nextWidth
		height = nextHeight
		applyOffset()
	}

	function setTarget({ left = 0, right = 0, bottom = 0 }, immediate = false) {
		Object.assign(target, { left, right, bottom })
		if (!immediate) return

		Object.assign(current, { left, right, bottom })
		applyOffset()
	}

	// Returns whether the offset is still gliding
	function update(delta) {
		const amount = 1 - Math.exp(-delta * 12)
		const moving = sides.map((side) => glide(side, amount)).some(Boolean)

		applyOffset()

		return moving
	}

	function glide(side, amount) {
		const distance = target[side] - current[side]

		if (Math.abs(distance) < 0.5) {
			current[side] = target[side]
			return false
		}

		current[side] += distance * amount

		return true
	}

	function getVisibleAspect() {
		return (
			Math.max(1, width - target.left - target.right) /
			Math.max(1, height - target.bottom)
		)
	}

	function applyOffset() {
		camera.setViewOffset(
			width,
			height,
			(current.right - current.left) / 2,
			current.bottom / 2,
			width,
			height,
		)
	}
}
