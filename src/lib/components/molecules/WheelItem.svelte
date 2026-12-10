<script>
	let { number, title, description } = $props()
</script>

<li>
	<h3>
		<span class="number" aria-hidden="true">
			{String(number).padStart(2, '0')}
		</span>
		{title}
	</h3>
	<p>{description}</p>
</li>

<style>
	li {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-sm);
		scroll-snap-align: center;
		max-width: 65%;
		cursor: pointer;

		@supports (animation-timeline: view()) {
			animation: circlepath linear both;
			animation-timeline: view();
		}
	}

	.number {
		color: var(--color-accent-mid);
	}

	@keyframes circlepath {
		0%,
		100% {
			translate: 10rem 0;
		}
		25%,
		75% {
			translate: 5rem 0;
			opacity: 0.3;
		}
		50% {
			translate: 0 0;
			opacity: 1;
		}
	}
</style>
