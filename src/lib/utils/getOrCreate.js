// The value for `key` in a Map, made with `create` the first time
export function getOrCreate(map, key, create) {
	if (!map.has(key)) map.set(key, create(key))

	return map.get(key)
}
