<script>
	import { tick } from 'svelte'
	import { text } from '$lib/state/language.svelte.js'

	let { explorer } = $props()

	const collapsedBreadcrumbLength = 4
	const { state, tree, getTitle } = $derived(explorer)
	const path = $derived(tree.getPath(state.selectedId))
	const collapsed = $derived(
		!state.breadcrumbExpanded && path.length > collapsedBreadcrumbLength,
	)
	const visibleItems = $derived(
		collapsed ? [path[0], null, ...path.slice(-2)] : path,
	)
	const hiddenTitles = $derived(
		path
			.slice(1, -2)
			.map((item) => getTitle(item.id))
			.join(', '),
	)

	let navigation = $state()

	// The button disappears when the full path shows, so focus moves to the
	// first level it revealed
	async function showFullPath() {
		state.breadcrumbExpanded = true
		await tick()
		navigation
			.querySelector('li:nth-child(2) :is(a, [aria-current])')
			?.focus()
	}
</script>

<nav
	class="explorer-breadcrumb"
	aria-label={text('breadcrumb')}
	bind:this={navigation}
>
	<ol>
		{#if state.enhanced}
			{#each visibleItems as item, index (item?.id ?? `more-${index}`)}
				<li>
					{#if !item}
						<button
							type="button"
							class="explorer-breadcrumb-more"
							aria-label="{text('showFullPath')}: {hiddenTitles}"
							onclick={showFullPath}>…</button
						>
					{:else if item.id === state.selectedId}
						<span aria-current="location" tabindex="-1"
							>{getTitle(item.id)}</span
						>
					{:else}
						<a href="#{item.id}">{getTitle(item.id)}</a>
					{/if}
				</li>
			{/each}
		{/if}
	</ol>
</nav>

<style>
	/* The path to the selected item, one level per line. The links go back
	   up (the one right above the current item is one level up), the current
	   item is bold and not a link. */
	.explorer-breadcrumb ol {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		margin: 0;
		padding: 0;
		color: var(--explorer-text-muted);
		font-family: var(--font-caption);
		font-size: var(--font-size-body-sm);
		line-height: var(--line-height-normal);
		list-style: none;
	}

	li {
		display: flex;
		align-items: baseline;
		max-width: 100%;
		overflow-wrap: anywhere;
	}

	/* The alternative text '' keeps screen readers from reading the arrow */
	li + li::before {
		content: '›' / '';
		flex: none;
		margin-right: var(--spacing-sm);
	}

	a {
		display: inline-block;
		padding-block: 0.125rem;
		color: inherit;
		text-decoration: underline 1px;
		text-underline-offset: 4px;

		&:hover {
			color: var(--explorer-text);
			text-decoration-color: var(--explorer-accent);
		}
	}

	[aria-current] {
		padding-block: 0.125rem;
		color: var(--explorer-text);
		font-weight: 700;
	}

	.explorer-breadcrumb-more {
		min-width: 1.5rem;
		padding: 0.125rem 2px;
		border: 0;
		color: inherit;
		background: none;
		cursor: pointer;
	}
</style>
