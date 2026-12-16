<!--
    Props:
    - title  string - section heading (h2)
    - intro  string - introduction text below the heading
    - cards  array  - objects with the props of the Card molecule (icon, title, paragraphs, focus)

    <CardSection title="From concept to discoveries" intro="..." cards={steps} />
-->

<script>
	import { Heading, Paragraph } from '$lib/components/atoms'
	import { Card } from '$lib/components/molecules'

	let { title, intro, cards = [] } = $props()
</script>

<section>
	<div class="introduction">
		<Heading headingLevel={2}>{title}</Heading>
		<Paragraph>{intro}</Paragraph>
	</div>

	<div class="cards">
		{#each cards as card, index}
			<Card {...card} index={index + 1} total={cards.length} />
		{/each}
	</div>
</section>

<style>
	.introduction {
		margin-bottom: var(--spacing-xl);
	}
</style>
