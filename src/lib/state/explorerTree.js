// The number in front of an item: its place among its siblings (01, 02, ...)
export function formatItemNumber(index) {
	return String(index + 1).padStart(2, '0')
}

// Looks up items of the explorer by id, with their parents, children and
// numbers. `items` comes from readExplorerItems (explorerItems.js); the first
// item is the root.
export function createExplorerTree(items) {
	const itemsById = new Map(
		items.map((item) => [item.id, { ...item, parentId: null }]),
	)
	const rootId = items[0]?.id ?? null
	const idsByAlias = new Map(
		items.flatMap((item) =>
			(item.aliases ?? []).map((alias) => [alias, item.id]),
		),
	)

	linkParents(itemsById)

	return {
		rootId,
		get,
		getChildren,
		getIndex,
		getParent,
		getPath,
		getSiblings,
		has: (id) => itemsById.has(id),
		// The item for an id or an earlier anchor of it, or null
		resolve: (id) =>
			itemsById.has(id) ? id : (idsByAlias.get(id) ?? null),
		getDepth: (id) => getPath(id).length - 1,
		getNumber,
		find,
	}

	function get(id) {
		return itemsById.get(id) ?? null
	}

	function getParent(id) {
		return get(get(id)?.parentId)
	}

	function getChildren(id) {
		return (get(id)?.childIds ?? []).map(get)
	}

	function getSiblings(id) {
		const parent = getParent(id)

		return parent ? getChildren(parent.id) : []
	}

	function getIndex(id) {
		return getSiblings(id).findIndex((item) => item.id === id)
	}

	// The item and its parents, from the root down
	function getPath(id) {
		const path = []

		for (let item = get(id); item; item = getParent(item.id))
			path.unshift(item)

		return path
	}

	function getNumber(id) {
		const index = getIndex(id)

		return index < 0 ? null : formatItemNumber(index)
	}

	// The item that shows this component in this scene (a click on the model)
	function find(scene, component) {
		for (const item of itemsById.values())
			if (item.scene === scene && item.component === component)
				return item

		return null
	}
}

// Children that are missing from the list are left out; a child keeps its
// first parent
function linkParents(itemsById) {
	for (const item of itemsById.values()) {
		item.childIds = item.childIds.filter((childId) =>
			itemsById.has(childId),
		)
		for (const childId of item.childIds)
			itemsById.get(childId).parentId ??= item.id
	}
}
