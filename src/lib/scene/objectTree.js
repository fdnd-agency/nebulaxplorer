// Helpers for the tree of objects in a three.js scene

// The object itself or the nearest of its parents that `matches`, stopping
// below `root`
export function findAncestor(object, matches, root = null) {
	for (
		let current = object;
		current && current !== root;
		current = current.parent
	)
		if (matches(current)) return current

	return null
}

// Whether the object and its parents (up to `root`) are all visible
export function isVisibleWithin(object, root = null) {
	return !findAncestor(object, (current) => !current.visible, root)
}

// All objects in the tree of `root` that `match`
export function findObjects(root, matches) {
	const found = []

	root.traverse((object) => {
		if (matches(object)) found.push(object)
	})

	return found
}
