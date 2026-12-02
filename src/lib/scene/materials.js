// A mesh has one material or a list of materials. This changes each of them
// with `change` and returns the result in the same form.
export function mapMaterials(source, change) {
	return Array.isArray(source) ? source.map(change) : change(source)
}
