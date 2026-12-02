// The tree of explorerContent.js as a flat list of items, parents before
// their children, with only what the explorer and the 3D view need
export function readExplorerItems(content) {
	const items = []

	addItem(items, content)

	return items
}

function addItem(items, item) {
	items.push({
		id: item.id,
		scene: item.scene,
		component: item.component ?? null,
		aliases: item.aliases ?? [],
		title: item.title,
		childIds: item.children.map((child) => child.id),
	})
	for (const child of item.children) addItem(items, child)
}
