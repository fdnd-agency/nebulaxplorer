<!--
    Props:
    - term        (required) string - rendered as <dt>
    - description (required) string - rendered as <dd>

    Must be placed inside a <dl> (see FactList).

    <FactItem term="What is it?" description="Scientific X-ray observatory" />
-->

<script>
	let { term, description } = $props()
</script>

<div>
	<dt>{term}</dt>
	<dd>{description}</dd>
</div>

<style>
	div {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
	}

	dt {
		font-family: var(--font-heading);
		font-size: var(--font-size-body-sm);
		font-weight: bold;
		text-wrap: balance;
		--fact-term-text: light-dark(
			var(--color-accent-dark),
			var(--color-accent-mid)
		);
		color: var(--fact-term-text);
	}

	dd {
		font-size: var(--font-size-body-sm);
		text-wrap: pretty;
		--fact-description-text: light-dark(
			var(--color-brand-darkest),
			var(--color-neutral-lightest)
		);
		color: var(--fact-description-text);
	}
</style>
