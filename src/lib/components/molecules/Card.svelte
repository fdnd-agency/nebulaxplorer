<!--
    Props:
    - index        number - position of the card, shown as "01/06"
    - total        number - total amount of cards
    - icon         string - image path (decorative, alt = "")
    - title        string - card heading
    - paragraphs   string[] - body text, separated by an empty line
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
		<div>
			<img src={icon} alt="" />
			<Heading {headingLevel} theme="dark">{title}</Heading>
		</div>

		<Paragraph theme="dark">
			{#each paragraphs as paragraph, i}
				{#if i > 0}<br /><br />{/if}{paragraph}
			{/each}
			{#if focus}
				<br /><br />
				<strong>Our focus:</strong> {focus}
			{/if}
		</Paragraph>
	</div>
</article>

<style>
	article {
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
			gap: var(--spacing-md);

			@media (min-width: 1024px) {
				flex-direction: row;
				justify-content: space-between;
			}

			div {
				display: flex;
				flex-direction: row;
				align-items: center;
				gap: var(--spacing-md);

				img {
					width: 75px;
					height: 100%;
					object-fit: contain;
				}
			}
		}
	}
</style>
