<script>
    let { organization } = $props();
</script>

<a href="{ organization.url }">
    <img src="https://fdnd-agency.directus.app/assets/{organization.logo}" alt={organization.name} />
</a>

<style>
    img{
        height: 5rem;
        filter: grayscale(1);
    }
</style>