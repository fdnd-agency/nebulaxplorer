<script>
	import { PartnerStar } from '../molecules'
	let { organizations } = $props()

	const xPositions = [65, 85, 45, 72, 90, 40, 60, 78, 55, 88]
</script>

<ul class="partner-constellation">
	{#each organizations as organization, i}
		{@const xPosition = xPositions[i % xPositions.length]}
		{@const yPosition = ((i + 0.5) / organizations.length) * 100}
		<li
			style={`
		--x: ${xPosition}%; 
		--y: ${yPosition}%;
		`}
		>
			<span class="connection-line" aria-hidden="true"></span>
			<PartnerStar {organization} />
		</li>
	{/each}
</ul>

<style>
	.partner-constellation {
		position: absolute;
		inset: 0;
		list-style: none;
		padding: 0;
		margin: 0;
	}

	li {
		position: absolute;
		left: var(--x);
		top: var(--y);
		anchor-scope: --bullet, --figure;

		--pulse-duration: 2s;
		--connection-duration: 1s;
		--figure-duration: 1s;

		--connection-delay: calc(var(--pulse-duration) / 2);
		--figure-delay: calc(
			var(--connection-delay) + var(--connection-duration)
		);

		.connection-line {
			position: absolute;
			position-anchor: --bullet;
			top: anchor(center);
			left: anchor(right);
			right: anchor(--figure left);

			height: 0.1rem;
			background-color: var(--color-neutral-lightest);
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
		top: 2.5rem;
		left: -1.5rem;

		width: 1rem;
		height: 1rem;
		border-radius: 50%;

		anchor-name: --bullet;
		transform: scale(1);
		background: var(--color-neutral-lightest);

		@media (prefers-reduced-motion: no-preference) {
			animation: pulse var(--pulse-duration) ease-out 0s 2;
		}
	}
</style>
