<script>
	import { PartnerStar } from '../molecules'
	let { organizations } = $props()
</script>

<ul>
	{#each organizations as organization}
		<li>
			<span class="connection-line" aria-hidden="true"></span>
			<PartnerStar {organization} />
		</li>
	{/each}
</ul>

<style>
	ul {
		list-style: none;
		padding-left: 1.5rem;
	}

	li {
		position: relative;
		anchor-scope: --bullet, --figure;
		.connection-line {
			background-color: var(--color-neutral-lightest);
			height: 0.1rem;
			position-anchor: --bullet;
			position: absolute;
			top: anchor(center);
			left: anchor(right);
			right: anchor(--figure left);
		}
	}

	li::before {
		content: '';
		position: absolute;
		left: -1.5rem;
		top: 2.5rem;
		width: 1rem;
		height: 1rem;
		anchor-name: --bullet;
		border-radius: 50%;
		background: var(--color-neutral-lightest);
		@media (prefers-reduced-motion: no-preference) {
			animation: pulse 2s ease-out infinite;
		}
	}
	@keyframes pulse {
		0% {
			box-shadow: 0 0 0 0 hsl(from var(--color-neutral-lightest) h s l / 0.7);
		}

		70% {
			box-shadow: 0 0 0 10px hsl(from var(--color-neutral-lightest) h s l / 0);
		}

		100% {
			box-shadow: 0 0 0 0 hsl(from var(--color-neutral-lightest) h s l / 0);
		}
	}
</style>
