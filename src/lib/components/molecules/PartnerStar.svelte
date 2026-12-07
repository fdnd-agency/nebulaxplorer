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
			display: flex;
			flex-direction: column;
			gap: var(--spacing-xs);

			anchor-name: --figure;
			clip-path: inset(0 100% 0 0);

			border-left: solid var(--color-neutral-lightest) 0.12rem;
			padding-left: var(--spacing-xs);

			@media (prefers-reduced-motion: no-preference) {
				animation: reveal var(--figure-duration) ease-out
					var(--figure-delay) forwards;
			}

			.figure-underline {
				display: block;
				width: 100%;
				height: 0.4rem;
				background-color: var(--color-accent-mid);
			}
		}
	}

	.organization img {
		display: block;
		width: 5rem;
		height: auto;
		aspect-ratio: 6/3;
		background: black;
		padding: 0.4rem;
		padding-bottom: 0.5rem;
	}
</style>
