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
		font-size: var(--step-1);
		font-weight: bold;
		text-wrap: balance;
		color: var(--color-accent-mid);
	}

	dd {
		font-size: var(--font-size-body-sm);
		text-wrap: pretty;
	}
</style>
