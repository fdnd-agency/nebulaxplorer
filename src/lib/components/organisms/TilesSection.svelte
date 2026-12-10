<!--
    Props:
    - heading       (required) the section heading
    - headingLevel  number - default = 2 (tiles get headingLevel + 1)
    - tiles         array of { href, title, description }
    - children      snippet - optional intro content below the heading

    <TilesSection heading="A mission built on three pillars" tiles={pillars}>
        <Paragraph>Intro text</Paragraph>
    </TilesSection>
-->

<script>
	import { Heading } from '$lib/components/atoms'
	import { Tile } from '$lib/components/molecules'

	let { heading, headingLevel = 2, tiles = [], children } = $props()
</script>

<section class="tiles-section">
	<div class="introduction">
		<Heading {headingLevel}>{heading}</Heading>
		{@render children?.()}
	</div>

	<ul class="tiles">
		{#each tiles as tile (tile.href)}
			<li>
				<Tile {...tile} headingLevel={headingLevel + 1} />
			</li>
		{/each}
	</ul>
</section>

<style>
	.tiles-section {
		container: tiles / inline-size;
		display: flex;
		flex-direction: column;
		gap: var(--spacing-lg);

		.tiles {
			display: grid;
			grid-template-columns: repeat(
				auto-fit,
				minmax(min(20rem, 100%), 1fr)
			);
			gap: var(--spacing-md);
			list-style: none;
		}
	}
</style>
