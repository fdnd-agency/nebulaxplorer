<script>
	let { organization } = $props()
</script>

<a class="organization" href={organization.url}>
	<figure>
		<img
			src={`https://fdnd-agency.directus.app/assets/${organization.logo}`}
			alt={organization.name}
		/>
		<span class="figure-underline" aria-hidden="true"></span>
	</figure>
</a>

<style>
	.organization {
		position: relative;
		display: block;
		width: fit-content;
		padding: 1rem;
		figure {
			anchor-name: --figure;
			clip-path: inset(0 100% 0 0);
			@media (prefers-reduced-motion: no-preference) {
				animation: reveal var(--figure-duration) ease-out
					var(--figure-delay) forwards;
			}
			display: flex;
			flex-direction: column;
			gap: var(--spacing-xs);
			border-left: solid var(--color-neutral-lightest) 0.12rem;
			padding-left: var(--spacing-xs);
			.figure-underline {
				background-color: var(--color-accent-mid);
				height: 0.4rem;
				width: 100%;
				display: block;
			}
		}
	}
	.organization img {
		display: block;
		width: 5rem;
		aspect-ratio: 6/3;
		height: auto;
		background: black;
		padding: 0.4rem;
		padding-bottom: 0.5rem;
	}
</style>
