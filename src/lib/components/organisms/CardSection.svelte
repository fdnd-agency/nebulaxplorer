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
	<Heading headingLevel={2}>{title}</Heading>
	<Paragraph>{intro}</Paragraph>

	<!-- role="list" keeps list semantics in Safari/VoiceOver despite list-style: none -->
	<ol role="list">
		{#each cards as card, index}
			<li>
				<Card {...card} index={index + 1} total={cards.length} />
			</li>
		{/each}
	</ol>
</section>

<style>
	ol {
		list-style: none;
		margin-top: var(--spacing-xl);
	}
</style>
