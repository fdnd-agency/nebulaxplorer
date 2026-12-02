// The visitor's settings for motion and data. matchMedia only exists in the
// browser (the verify scripts run these modules in Node).
export const reducedMotion = globalThis.matchMedia?.(
	'(prefers-reduced-motion: reduce)',
)

export function prefersReducedMotion() {
	return Boolean(reducedMotion?.matches)
}

// Data saver: the 3D model is only loaded after a click. In development,
// ?reduced-data in the address bar does the same.
export function prefersReducedData() {
	return (
		window.matchMedia('(prefers-reduced-data: reduce)').matches ||
		navigator.connection?.saveData === true ||
		(import.meta.env.DEV &&
			new URLSearchParams(window.location.search).has('reduced-data'))
	)
}
