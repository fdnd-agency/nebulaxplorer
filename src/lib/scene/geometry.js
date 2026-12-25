// The values of a geometry attribute as plain 32-bit floats. The models store
// positions and normals as compressed (normalised) integers; getComponent
// turns them back into the real values.
export function toFloat32Array(attribute) {
	const { count, itemSize } = attribute
	const values = new Float32Array(count * itemSize)

	for (let index = 0; index < count; index++)
		for (let component = 0; component < itemSize; component++)
			values[index * itemSize + component] = attribute.getComponent(
				index,
				component,
			)

	return values
}
