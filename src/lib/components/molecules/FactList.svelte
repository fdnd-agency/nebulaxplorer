<!--
    Props:
    - items (required) array of { term, description }

    Switches to 2 columns when its nearest container is at least 36rem wide.

    <FactList items={[{ term: 'What is it?', description: 'Scientific X-ray observatory' }]} />
-->

<script>
	import { FactItem } from '$lib/components/atoms'

	let { items } = $props()
</script>

<dl>
	{#each items as item (item.term)}
		<FactItem {...item} />
	{/each}
</dl>

<style>
	dl {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--spacing-lg);

		@container (min-width: 36rem) {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
