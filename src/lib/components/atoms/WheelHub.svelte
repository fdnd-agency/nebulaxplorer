<script>
	import ResetIcon from '$lib/assets/icons/ResetIcon.svelte'

	let { label = 'Explore' } = $props()
</script>

<div class="hub" aria-hidden="true">
	<ResetIcon width={24} height={24} />
	<p>{label}</p>
</div>

<style>
	.hub {
		position: absolute;
		top: 50%;
		right: 0;
		width: 15rem;
		aspect-ratio: 1/1;
		translate: 50% -50%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--spacing-xs);
		padding-right: 5rem;
		border: 3px solid var(--color-neutral-lightest);
		border-radius: 50%;
	}
</style>
