<script>
    let { organization } = $props();
</script>

<a class="organization" href={organization.url}>
    <img
        src={`https://fdnd-agency.directus.app/assets/${organization.logo}`}
        alt={organization.name}
    />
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

/* Het rondje */
.organization::before {
    content: "";
    position: absolute;
    width: 12px;
    height: 12px;
    top: 50%;
    left: -2rem;
    transform: translateY(-50%);
    border: 2px solid var(--color-neutral-lightest);
    border-radius: 50%;
    background: var(--color-neutral-lightest);
}

/* Het verbindingslijntje */
.organization::after {
    content: "";
    position: absolute;
    width: 2rem;
    height: 2px;
    top: 50%;
    left: -2rem;

    background: var(--color-neutral-lightest);
}

.organization img {
    width: 5rem;
    aspect-ratio: 8/3;
    height: auto;
}
</style>