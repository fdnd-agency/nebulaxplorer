import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import { createExplorerTree } from '../../src/lib/state/explorerTree.js'
import { readExplorerItems } from '../../src/lib/state/explorerItems.js'
import { explorerContent } from '../../src/lib/server/explorerContent.js'
import {
	explorerScenes,
	instrumentPartItems,
	satellitePartItems,
} from '../../src/lib/scene/explorerScene.js'
import { opticalComponents } from '../../src/lib/scene/objects/OpticalComponents.js'
import { satelliteComponents } from '../../src/lib/scene/objects/Satellite.js'

const instrumentComponents = [
	'detectors',
	'baffles',
	'electronics',
	'calibration',
	'structure',
	'mounts',
	'support',
]
const voidElements = new Set([
	'img',
	'meta',
	'link',
	'br',
	'input',
	'path',
	'source',
])
const page = await fs
	.readFile(
		new URL(
			'../../.svelte-kit/output/prerendered/pages/technology.html',
			import.meta.url,
		),
		'utf8',
	)
	.catch(() => {
		throw new Error('Run npm run build before verifying the explorer')
	})
const html = page.slice(page.indexOf('<main'), page.indexOf('</main>') + 7)
const attribute = (attributes, name) =>
	attributes.match(new RegExp(`(?:^|\\s)${name}(?:="([^"]*)")?(?=\\s|$)`))
		? (attributes.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1] ??
			'')
		: null

const items = []
const itemStack = []
const elementStack = []
let capture = null
for (const match of html.matchAll(
	/<(\/?)([a-z0-9]+)([^>]*?)(\/?)>|([^<]+)/gi,
)) {
	const [, closing, tagName, rawAttributes = '', selfClosing, text] = match
	if (text !== undefined) {
		if (capture) capture.target[capture.key] += text
		continue
	}
	const tag = tagName.toLowerCase()
	const attributes = rawAttributes.trim()
	if (closing) {
		if (voidElements.has(tag)) continue
		const element = elementStack.pop()
		assert.equal(element.tag, tag, `unbalanced </${tag}>`)
		if (element.item) itemStack.pop()
		if (element.capture) capture = null
		continue
	}
	if (voidElements.has(tag) || selfClosing) continue
	const element = { tag }
	elementStack.push(element)
	const current = itemStack.at(-1)
	if (attribute(attributes, 'data-explorer-item') !== null) {
		const item = {
			id: attribute(attributes, 'id'),
			tag,
			scene: attribute(attributes, 'data-scene'),
			component: attribute(attributes, 'data-component'),
			parentId: current?.id ?? null,
			childIds: [],
			title: '',
			number: '',
			count: '',
			headingLevel: null,
			hasBody: false,
		}
		current?.childIds.push(item.id)
		items.push(item)
		itemStack.push(item)
		element.item = true
		continue
	}
	if (!current) continue
	// Svelte adds a scope class (svelte-…), so look at the first class
	const className = (attribute(attributes, 'class') ?? '').split(/\s+/)[0]
	if (className === 'explorer-node-heading')
		current.headingLevel ??= Number(tag.slice(1))
	if (className === 'explorer-node-body') current.hasBody = true
	const field =
		className === 'explorer-node-title' || className === 'explorer-title'
			? 'title'
			: className === 'explorer-list-number'
				? 'number'
				: className === 'explorer-list-meta'
					? 'count'
					: null
	if (field && !current[`${field}Done`]) {
		current[`${field}Done`] = true
		capture = { target: current, key: field }
		element.capture = true
	}
}
assert.equal(elementStack.length, 0, 'unclosed elements')

assert(items.length > 0, 'No explorer items found')
assert.equal(new Set(items.map((item) => item.id)).size, items.length)
const tree = createExplorerTree(items)
assert.equal(tree.rootId, 'satellite')
for (const item of items) {
	const title = item.title.trim()
	assert(title, `${item.id} has no title`)
	assert(explorerScenes.includes(item.scene), `${item.id}: unknown scene`)
	if (item.scene === 'satellite-component')
		assert(satelliteComponents.includes(item.component), item.id)
	if (item.scene === 'instrument-component')
		assert(instrumentComponents.includes(item.component), item.id)
	if (item.scene === 'optical-component')
		assert(item.component in opticalComponents, item.id)
	if (item.scene === 'cad-part')
		assert(opticalComponents[item.component]?.cadPart, item.id)
	if (item.id === tree.rootId) continue
	const depth = tree.getDepth(item.id)
	assert.equal(item.tag, 'li', `${item.id} must be a list item`)
	assert(item.hasBody, `${item.id} has no expandable body`)
	assert.equal(
		item.headingLevel,
		Math.min(depth + 2, 6),
		`${item.id} heading`,
	)
	assert.equal(
		item.number.replace(',', '').trim(),
		tree.getNumber(item.id),
		`${item.id} number`,
	)
	const children = tree.getChildren(item.id).length
	assert.equal(
		Number.parseInt(item.count, 10) || 0,
		children,
		`${item.id} child count`,
	)
}
// The tree of the SRON technology document: Satellite > Structure, Bus and
// Payload > subsystems; the parts of a subsystem are listed in its text
const childIds = (id) => tree.getChildren(id).map((item) => item.id)
assert.deepEqual(childIds('satellite'), ['spacecraft'])
assert.deepEqual(childIds('spacecraft'), [
	'structure',
	'bus',
	'x-ray-instrument',
])
assert.deepEqual(childIds('bus'), [
	'power-system',
	'command-and-data-handling',
	'attitude-and-control',
	'communication',
	'thermal-subsystem',
	'propulsion',
])
assert.deepEqual(childIds('x-ray-instrument'), [
	'instrument-mounts',
	'focal-plane-assembly',
	'optical-unit',
	'instrument-electronics',
])
assert.deepEqual(
	tree.getPath('focal-plane-assembly').map((item) => item.id),
	['satellite', 'spacecraft', 'x-ray-instrument', 'focal-plane-assembly'],
)
for (const id of [
	...childIds('bus'),
	'structure',
	...childIds('x-ray-instrument'),
])
	assert.deepEqual(childIds(id), [], `${id} has no parts in the tree`)
// Every subsystem links to its own page, and suppliers are named
const contentItems = []
const collectContent = (item) => {
	contentItems.push(item)
	item.children?.forEach(collectContent)
}
collectContent(explorerContent)
const subsystems = contentItems.filter((item) => item.slug)
assert.equal(subsystems.length, 9, 'subsystems with a page')
for (const { slug } of subsystems)
	assert(page.includes(`href="/technology/${slug}"`), `read more: ${slug}`)
for (const id of [...childIds('bus'), 'structure'])
	assert(
		contentItems
			.find((item) => item.id === id)
			.blocks.some((block) => block.kind === 'parts'),
		`${id} lists its parts`,
	)
assert(page.includes('SparkWing – Airbus (NL)'), 'supplier')
// The anchors other pages and the site navigation link to
for (const id of [
	'x-ray-instrument',
	'star-tracker',
	'sun-sensor',
	'solar-panel',
])
	assert(new RegExp(`id="${id}"`).test(page), id)
// Earlier anchors still lead to the item that holds them
const contentTree = createExplorerTree(readExplorerItems(explorerContent))
assert.equal(contentTree.resolve('xray-instrument'), 'x-ray-instrument')
assert.equal(contentTree.resolve('star-tracker-module'), 'attitude-and-control')
assert.equal(contentTree.resolve('sun-sensor'), 'attitude-and-control')
assert.equal(contentTree.resolve('solar-panel'), 'power-system')
assert.equal(contentTree.resolve('s-band-antenna'), 'communication')
assert.equal(contentTree.resolve('dawn-4u-cubedrive'), 'propulsion')
assert.equal(contentTree.resolve('thrusters'), 'propulsion')
assert.equal(contentTree.resolve('shutter'), 'structure')
assert.equal(
	contentTree.resolve('instrument-components'),
	'focal-plane-assembly',
)
assert.equal(contentTree.resolve('instrument-support'), 'instrument-mounts')
assert.equal(contentTree.resolve('optical-primary'), 'optical-unit')
assert.equal(contentTree.resolve('unknown'), null)
// Every image the page without JavaScript shows exists: the close-ups in all
// widths, the "On the spacecraft" view of every main component and every
// instrument part (with a label position inside the image), the instrument
// map and both hero compositions
const stills = []
const located = []
const collect = (item) => {
	if (item.image) stills.push(item.image.name)
	if (item.location) located.push(item)
	item.children?.forEach(collect)
}
collect(explorerContent)
assert(stills.length >= 8, `${stills.length} stills`)
const media = (path) =>
	fs.access(new URL(`../../static/media/${path}`, import.meta.url))
for (const name of new Set(stills))
	for (const width of [320, 640, 1200])
		await media(`components/${name}-${width}.webp`)
assert.equal(located.length, 7, 'location views')
for (const item of contentItems)
	if (item.scene === 'satellite-component')
		assert(item.location && item.summary, `${item.id} view and summary`)
for (const item of located) {
	for (const width of [640, 1200])
		await media(`locations/${item.id}-${width}.webp`)
	assert(
		item.location.anchor.every((value) => value > 0.02 && value < 0.98),
		`${item.id} label inside the image`,
	)
}
const { hero } = explorerContent
for (const file of [
	hero.animation,
	hero.tall.animation,
	...[960, 1440, 2160].map((width) => `${hero.still}-${width}.webp`),
	...[900, 1350].map((width) => `${hero.tall.still}-${width}.webp`),
])
	await fs.access(new URL(`../../static${file}`, import.meta.url))
// A click on any part of the model selects an item
for (const component of satelliteComponents)
	assert(
		satellitePartItems[component]
			? tree.has(satellitePartItems[component])
			: tree.find('satellite-component', component),
		component,
	)
for (const component of instrumentComponents)
	assert(
		tree.find(
			'instrument-component',
			instrumentPartItems[component] ?? component,
		),
		component,
	)
assert(/role="status"[^>]*data-explorer-status/.test(page), 'status region')

console.log(
	JSON.stringify({
		items: items.length,
		depth: Math.max(...items.map((item) => tree.getDepth(item.id))),
		subsystems: subsystems.length,
		checks: 'balanced nested markup, unique ids, nesting defines hierarchy, tree of the technology document, scene mapping, parts listed per subsystem, read more links, suppliers, heading levels, numbers, child counts, expandable bodies, status region',
	}),
)
