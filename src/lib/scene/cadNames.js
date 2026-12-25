// CAD node names lowercased, with spaces, colons, dots and dashes as
// underscores (GLTFLoader also renames nodes), so they can be matched reliably
export function normalizeCadName(name) {
	return name.toLowerCase().replace(/[\s:.-]+/g, '_')
}

// The normalised names of a node and its parents, separated by spaces
export function getObjectPath(object) {
	const names = []

	for (let current = object; current; current = current.parent)
		if (current.name) names.push(normalizeCadName(current.name))

	return names.join(' ')
}
