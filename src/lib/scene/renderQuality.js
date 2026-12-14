// Still frames always render at full sharpness and full detail. While the
// camera moves, quality only steps down when most recent frames are too slow
// (the first frames after loading and single hitches do not count): first to
// simplified meshes, which are hard to see in motion, then to a lower pixel
// ratio. It steps up again while frames keep up with the display. A step that
// was too slow is only retried after a wait that doubles every time it fails
// again, so it cannot flicker. When a third fewer pixels does not make the
// frames any faster, the rendering is not what holds them back (for example a
// browser that saves energy by showing 30 frames per second): quality goes back
// to full and that pace counts as the display's.
const sampleSize = 30
const warmupFrames = 60
const raiseAfterFrames = 120
const stepSize = 0.25
const firstRetryMs = 10000
const longestRetryMs = 120000
// Below 50 fps motion starts to feel sluggish; faster screens are not chased
const slowestFrameMs = 1000 / 50
// The share of pixels at which fewer pixels must show in the frame time, and
// how much faster the frames must be to count
const testedPixelShare = 0.7
const noticeableGain = 0.97

export function createRenderQuality(
	renderer,
	devicePixelRatio = window.devicePixelRatio,
) {
	const fullRatio = Math.min(devicePixelRatio, 2)
	const minimumRatio = Math.min(devicePixelRatio, 0.75)
	// Step 0 is full detail, step 1 simplified meshes, every further step a
	// lower pixel ratio
	const lowestStep =
		1 + Math.ceil((fullRatio - minimumRatio) / stepSize - 1e-9)
	const frames = []
	// Per step that was too slow: how long to wait and when to retry it
	const retryWaits = new Map()
	const retryTimes = new Map()
	let step = 0
	// Time spent moving, the clock for retries
	let movingMs = 0
	// Assume 60 Hz until faster frames show a higher refresh rate
	let frameInterval = 1000 / 60
	let measuredFrames = 0
	let fastFrames = 0
	let lastMoving = false
	// The typical frame time at full detail, when quality first stepped down
	let fullDetailMs = null

	return {
		// True once this device needs simplified meshes while moving fast
		isReduced: () => step > 0,
		update,
	}

	// `measurable` is false while models are still loading
	function update(frameMs, moving, measurable = true) {
		if (!moving || !lastMoving) frames.length = 0
		else if (frameMs > 0 && measurable) measure(frameMs)
		lastMoving = moving
		setPixelRatio(moving ? getRatio(step) : fullRatio)
	}

	function getRatio(qualityStep) {
		return Math.max(
			minimumRatio,
			fullRatio - stepSize * Math.max(0, qualityStep - 1),
		)
	}

	function setPixelRatio(ratio) {
		if (Math.abs(renderer.getPixelRatio() - ratio) > 0.01)
			renderer.setPixelRatio(ratio)
	}

	function measure(frameMs) {
		measuredFrames += 1
		movingMs += frameMs
		if (measuredFrames <= warmupFrames) return

		frames.push(frameMs)
		if (frames.length > sampleSize) frames.shift()
		if (frames.length < sampleSize) return

		frameInterval = Math.max(
			4,
			Math.min(frameInterval, percentile(frames, 0.1)),
		)
		judge(percentile(frames, 0.5))
	}

	// `typical` is the median of the recent frames
	function judge(typical) {
		const budget = Math.max(slowestFrameMs, frameInterval * 1.4)
		const retryAllowed = movingMs >= (retryTimes.get(step - 1) ?? 0)

		if (isPacedByDisplay(typical)) {
			returnToFullQuality(typical)
			return
		}
		if (typical > budget) {
			if (step < lowestStep) lower(typical)
			return
		}
		if (step > 0 && retryAllowed && typical < frameInterval * 1.15)
			fastFrames += 1
		else fastFrames = 0
		if (fastFrames >= raiseAfterFrames) raise()
	}

	function isPacedByDisplay(typical) {
		return (
			fullDetailMs !== null &&
			(getRatio(step) / fullRatio) ** 2 <= testedPixelShare &&
			typical >= fullDetailMs * noticeableGain
		)
	}

	function returnToFullQuality(typical) {
		frameInterval = typical
		fullDetailMs = null
		step = 0
		startNewSample()
	}

	function lower(typical) {
		if (step === 0) fullDetailMs = typical

		const previousWait = retryWaits.get(step)
		const wait = previousWait
			? Math.min(longestRetryMs, previousWait * 2)
			: firstRetryMs

		retryWaits.set(step, wait)
		retryTimes.set(step, movingMs + wait)
		step += 1
		startNewSample()
	}

	function raise() {
		step -= 1
		startNewSample()
	}

	function startNewSample() {
		frames.length = 0
		fastFrames = 0
	}
}

function percentile(values, fraction) {
	const sorted = [...values].sort((a, b) => a - b)

	return sorted[Math.floor((sorted.length - 1) * fraction)]
}
