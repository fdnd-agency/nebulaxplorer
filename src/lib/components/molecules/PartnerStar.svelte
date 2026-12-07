<script>
	let { organization } = $props()
</script>

<a class="organization" href={organization.url}>
	<figure>
		<img
			src={`https://fdnd-agency.directus.app/assets/${organization.logo}`}
			alt={organization.name}
		/>
	</figure>
</a>

<style>
	.organization {
		position: relative;
		display: block;
		width: fit-content;
		padding: 1rem;

		border: 2px solid #888;
		background: black;
	}

	.organization img {
		width: 5rem;
		aspect-ratio: 8/3;
		height: auto;
	}
</style>
