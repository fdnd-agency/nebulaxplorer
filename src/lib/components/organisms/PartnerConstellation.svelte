<script>
	import { PartnerStar } from '../molecules'
	let { organizations } = $props()
</script>

<ul>
	<li>
		{#each organizations as organization}
			<PartnerStar {organization} />
		{/each}
	</li>
</ul>

<style>
	ul {
		list-style: none;
		padding-left: 1.5rem;
	}

	li {
		position: relative;
	}

	li::before {
		content: '';
		position: absolute;
		left: -1.5rem;
		top: 1.5rem;

		width: 1rem;
		height: 1rem;

		border-radius: 50%;
		background: var(--color-neutral-lightest);
        @media (prefers-reduced-motion:no-preference) {
            animation: pulse 2s ease-out infinite;
        }
	}
	@keyframes pulse {
		0% {
			box-shadow: 0 0 0 0 hsl(from var(--color-accent-mid) h s l / 0.7);
		}

		70% {
			box-shadow: 0 0 0 10px hsl(from var(--color-accent-mid) h s l / 0);
		}

		100% {
			box-shadow: 0 0 0 0 hsl(from var(--color-accent-mid) h s l / 0);
		}
	}
</style>
