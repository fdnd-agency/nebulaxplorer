<script>
	let { organization } = $props()
</script>

<a class="organization" href={organization.url}>
	<figure>
		<img
			src={`https://fdnd-agency.directus.app/assets/${organization.logo}`}
			alt={organization.name}
		/>
		<span></span>
	</figure>
</a>

<style>
	.organization {
		position: relative;
		display: block;
		width: fit-content;
		padding: 1rem;
		figure {
			clip-path: inset(0 100% 0 0);
			animation: reveal 1.5s ease-out forwards;
			display: flex;
			flex-direction: column;
			gap: var(--spacing-xs);
			span {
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
	@keyframes reveal {
		to {
			clip-path: inset(0 0 0 0);
		}
	}
</style>
