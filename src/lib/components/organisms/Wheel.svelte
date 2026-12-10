<script>
	import { WheelHub } from '$lib/components/atoms'
	import { WheelItem } from '$lib/components/molecules'

	let { items = [], label, hubLabel, headingLevel = 3 } = $props()

	function centerOnClick(list) {
		list.addEventListener('click', (event) => {
			const item = event.target.closest('li')
			if (!item) return

			const itemMiddle = item.offsetTop + item.offsetHeight / 2
			const wheelMiddle = list.clientHeight / 2
			list.scrollTop = itemMiddle - wheelMiddle
		})
	}
</script>

<div class="wheel">
	<ol class="items" aria-label={label} tabindex="0" {@attach centerOnClick}>
		{#each items as item, i (item.title)}
			<WheelItem
				number={i + 1}
				title={item.title}
				description={item.description}
				{headingLevel}
			/>
		{/each}
	</ol>

	<WheelHub label={hubLabel} />
</div>

<style>
	.wheel {
		height: 25rem;
		position: relative;
		overflow: clip;

		@container wheel-section (min-width: 48rem) {
			flex: 2;
			margin-inline-end: calc(-1 * var(--spacing-xl));
		}

		.items {
			height: 100%;
			display: flex;
			flex-direction: column;
			gap: var(--spacing-lg);
			padding-block: 12.5rem;
			overflow-y: auto;
			scroll-snap-type: y mandatory;
			scrollbar-width: none;
			position: relative;

			&:focus-visible {
				outline-offset: -0.3em;
			}

			@media (prefers-reduced-motion: no-preference) {
				scroll-behavior: smooth;
			}
		}
	}
</style>
