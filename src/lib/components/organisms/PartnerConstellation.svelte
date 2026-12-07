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
		--pulse-duration: 2s;
		--connection-duration: 1s;
		--figure-duration: 1s;

		--connection-delay: calc(var(--pulse-duration) / 2);
		--figure-delay: calc(
			var(--connection-delay) + var(--connection-duration)
		);
		.connection-line {
			background-color: var(--color-neutral-lightest);
			height: 0.1rem;
			position-anchor: --bullet;
			position: absolute;
			top: anchor(center);
			left: anchor(right);
			right: anchor(--figure left);
			clip-path: inset(0 100% 0 0);
			@media (prefers-reduced-motion: no-preference) {
				animation: reveal var(--connection-duration) ease-out
					var(--connection-delay) forwards;
			}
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
		transform: scale(1);
		background: var(--color-neutral-lightest);
		@media (prefers-reduced-motion: no-preference) {
			animation: pulse var(--pulse-duration) ease-out 0s 2;
		}
	}
</style>
