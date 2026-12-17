<!--
    Props:
    - index        number - position of the card, shown as "01/06"
    - total        number - total amount of cards
    - icon         enhanced image import (`?enhanced`), decorative (alt = "")
    - title        string - card heading
    - paragraphs   string[] - body text, one <p> per item
    - focus        string - optional "Our focus:" closing line
    - headingLevel number - default = 3

    <Card index={1} total={6} icon={DefineIcon} title="DEFINE" paragraphs={['...']} focus="..." />
-->

<script>
	import { Heading, Paragraph } from '$lib/components/atoms'

	let {
		index,
		total,
		icon,
		title,
		paragraphs = [],
		focus = '',
		headingLevel = 3,
	} = $props()

	const pad = (number) => String(number).padStart(2, '0')
</script>

<article>
	<div class="count"><span>{pad(index)}/{pad(total)}</span></div>
	<div class="card-content">
		<div class="card-title">
			<enhanced:img src={icon} alt="" loading="lazy" />
			<Heading {headingLevel} theme="dark">{title}</Heading>
		</div>

		<div class="card-text">
			{#each paragraphs as paragraph}
				<Paragraph theme="dark">{paragraph}</Paragraph>
			{/each}
			{#if focus}
				<Paragraph theme="dark"
					><strong>Our focus:</strong> {focus}</Paragraph
				>
			{/if}
		</div>
	</div>
</article>

<style>
	article {
		container-type: inline-size;
		container-name: card;

		.count {
			background-color: var(--color-accent-mid);
			padding: var(--spacing-xs) var(--spacing-md);

			span {
				color: var(--color-brand-darkest);
				font-size: var(--font-size-body-sm);
				font-family: var(--font-heading);
				font-weight: 600;
			}
		}

		.card-content {
			padding: var(--spacing-lg);
			background-color: var(--color-brand-darker);
			display: flex;
			flex-direction: column;
			gap: var(--spacing-lg);

			@container card (min-width: 60rem) {
				display: grid;
				grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
				gap: var(--spacing-2xl);
			}
		}

		.card-title {
			display: flex;
			flex-direction: row;
			align-items: center;
			gap: var(--spacing-md);

			picture {
				flex-shrink: 0;
			}

			img {
				display: block;
				width: 75px;
				height: auto;
				object-fit: contain;
			}
		}

		.card-text {
			display: flex;
			flex-direction: column;
			gap: var(--spacing-md);
		}
	}
</style>
