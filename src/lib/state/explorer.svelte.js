import { flushSync, tick } from 'svelte'
import { createExplorerTree } from './explorerTree.js'
import { readExplorerItems } from './explorerItems.js'
import { SHEET_STATES, createViewerState } from './viewerState.svelte.js'
import { pick, restoreLanguage, text } from './language.svelte.js'
import { getExplorerPage } from '../utils/explorerPage.js'
import { readLayoutMode } from '../utils/layoutMode.js'

// Where a selection can come from that folds the phone sheet back
const selectionSources = new Set(['list', 'marker', 'canvas'])

// The explorer's state and everything that changes it: the selected item,
// the address bar (#item), focus, the phone sheet and full screen. The 3D
// view follows this state (viewerController.js).
export function createExplorer(content) {
	const items = readExplorerItems(content)
	const tree = createExplorerTree(items)
	const state = createViewerState(tree.rootId)

	return {
		content,
		tree,
		state,
		isMobile,
		isDocked,
		isVisible,
		getTitle,
		getFullTitle,
		getPath,
		focusItem,
		navigate,
		toggleSelectedItem,
		setPreview,
		setSheetState,
		setExplorerHidden,
		toggleFullscreen,
		handleKeydown,
		handlePopstate,
		initialize,
		enhance,
		showFallback,
		connect,
	}

	function isMobile() {
		return state.layoutMode === 'sheet'
	}

	function isDocked() {
		return state.layoutMode.startsWith('docked')
	}

	// On the page the explorer is always open: a panel beside the 3D view, or
	// on a phone a sheet that folds back to its peek row. Only in full screen
	// can it be hidden, so the satellite has the whole screen.
	function isVisible() {
		return !state.explorerHidden
	}

	async function setExplorerHidden(hidden) {
		state.explorerHidden = hidden && state.fullscreen
		await tick()
		if (state.explorerHidden)
			document.querySelector('.explorer-toggle')?.focus()
		else focusItem(state.selectedId)
	}

	function getFullTitle(id) {
		return pick(tree.get(id)?.title)
	}

	function getTitle(id) {
		return id === tree.rootId ? pick(content.shortLabel) : getFullTitle(id)
	}

	// The item in the address bar; an earlier anchor is replaced by the current one
	function getHashId() {
		const hash = readHash()
		const id = tree.resolve(hash)

		if (id && id !== hash) history.replaceState(history.state, '', `#${id}`)

		return id ?? ''
	}

	function getPath(id) {
		return new Set(tree.getPath(id).map((item) => item.id))
	}

	async function focusItem(id) {
		await tick()
		if (id === tree.rootId) focusTitle()
		else
			document
				.getElementById(id)
				?.querySelector(':scope > .explorer-node-heading a')
				?.focus({ preventScroll: true })
	}

	function focusTitle() {
		const title = document.querySelector('.explorer-title .heading')

		title.tabIndex = -1
		title.focus({ preventScroll: true })
	}

	function requestScroll(id, smooth = true) {
		state.scrollRequest = {
			id,
			smooth,
			count: state.scrollRequest.count + 1,
		}
	}

	// Screen readers hear the selection: "02, Sun Sensor, selected". The
	// message is emptied first, so the same message is read again.
	function announce(id) {
		const parts = [tree.getNumber(id), getFullTitle(id), text('selected')]

		state.announcement = ''
		setTimeout(() => {
			state.announcement = parts.filter(Boolean).join(', ')
		}, 60)
	}

	function setSheetState(sheetState, { focus = false } = {}) {
		state.sheetState = sheetState
		if (focus) focusItem(state.selectedId)
	}

	// On a phone a selected part without parts of its own folds the sheet back,
	// so the part itself is in view
	function revealSelection(id, source, keyboard) {
		if (!isMobile() || !selectionSources.has(source) || keyboard) return

		if (tree.getChildren(id).length === 0) setSheetState(SHEET_STATES.PEEK)
	}

	// Selects an item (from the list, a marker, the model, the breadcrumb or
	// Back and Forward)
	function navigate(
		id,
		{ source = 'list', push = true, focus = false, keyboard = false } = {},
	) {
		const nextId = tree.resolve(id) ?? tree.rootId
		const changed = nextId !== state.selectedId

		if (push && changed) history.pushState(null, '', `#${nextId}`)
		if (changed) state.breadcrumbExpanded = false
		state.selectedId = nextId
		state.selectedCollapsed = false
		state.previewId = null
		requestScroll(nextId)
		revealSelection(nextId, source, keyboard)
		if (changed || source === 'history') state.sceneRequest += 1
		if (focus) focusItem(nextId)
		if (changed) announce(nextId)
	}

	function toggleSelectedItem() {
		state.selectedCollapsed = !state.selectedCollapsed
		if (!state.selectedCollapsed) requestScroll(state.selectedId)
	}

	function setPreview(id) {
		if (state.previewId !== id) state.previewId = id
	}

	// Esc goes one level up in the explorer, or folds the phone sheet back
	function handleKeydown(event) {
		const parent = tree.getParent(state.selectedId)
		const explorer = document.getElementById('explorer')

		if (event.key !== 'Escape' || !state.enhanced) return

		if (parent && explorer?.contains(document.activeElement)) {
			event.preventDefault()
			navigate(parent.id, {
				source: 'breadcrumb',
				focus: true,
				keyboard: true,
			})
		} else if (isMobile() && state.sheetState === SHEET_STATES.EXPANDED)
			setSheetState(SHEET_STATES.PEEK)
	}

	function handlePopstate() {
		if (!state.enhanced) return

		navigate(getHashId(), { source: 'history', push: false })
		showViewer()
	}

	// A link to a part (#sun-sensor) and the Back button show the 3D view right
	// below the site header, instead of where the browser put the part's
	// anchor. One frame later, once the page has its final layout.
	function showViewer() {
		requestAnimationFrame(() =>
			getExplorerPage()?.scrollIntoView({
				block: 'start',
				behavior: 'instant',
			}),
		)
	}

	function initialize(layoutMode) {
		const initialId = getHashId() || tree.rootId

		state.layoutMode = layoutMode
		state.selectedId = initialId
		requestScroll(initialId, false)
	}

	// The 3D view is running: the page switches from the version without
	// JavaScript to the viewer layout
	function enhance() {
		const page = getExplorerPage()
		const layoutMode = readLayoutMode()

		initialize(layoutMode)
		state.enhanced = true
		page.dataset.layout = layoutMode
		page.classList.remove('js-pending')
		page.classList.add('js-enhanced')
		flushSync()
		if (state.selectedId !== tree.rootId) showViewer()
	}

	function showFallback() {
		state.fallback = true
		getExplorerPage()?.classList.remove('js-pending')
	}

	// Full screen shows the 3D view and the explorer without the rest of the
	// site, like a video player. Esc or the same button returns to the page.
	function toggleFullscreen() {
		if (document.fullscreenElement) document.exitFullscreen()
		else
			getExplorerPage()
				?.requestFullscreen()
				.catch(() => {})
	}

	// Starts listening to the page; returns the function that stops it
	function connect() {
		const page = getExplorerPage()
		const coarsePointer = window.matchMedia('(pointer: coarse)')

		// Not on iPhones: Safari only shows video full screen there
		state.fullscreenAvailable = Boolean(document.fullscreenEnabled)
		page.classList.add('js')
		state.scriptActive = true
		restoreLanguage()
		updatePointer()
		coarsePointer.addEventListener('change', updatePointer)
		document.addEventListener('fullscreenchange', updateFullscreen)
		document.addEventListener('keydown', handleKeydown)
		window.addEventListener('popstate', handlePopstate)

		// The explorer is one page of the site: stop listening when it closes
		return disconnect

		function updatePointer() {
			state.coarsePointer = coarsePointer.matches
		}

		// Leaving full screen shows the explorer again
		function updateFullscreen() {
			state.fullscreen = document.fullscreenElement === page
			if (!state.fullscreen) state.explorerHidden = false
		}

		function disconnect() {
			coarsePointer.removeEventListener('change', updatePointer)
			document.removeEventListener('fullscreenchange', updateFullscreen)
			if (document.fullscreenElement === page) document.exitFullscreen()
			document.removeEventListener('keydown', handleKeydown)
			window.removeEventListener('popstate', handlePopstate)
		}
	}
}

function readHash() {
	try {
		return decodeURIComponent(window.location.hash.slice(1))
	} catch {
		return ''
	}
}
