<script>
    import { Star } from '../molecules';
    let { organizations } = $props();
</script>

{#each organizations as organization}
    <Star { organization } />
{/each}
