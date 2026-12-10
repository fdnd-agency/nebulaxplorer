<script>
	import { Heading, Paragraph } from '$lib/components/atoms'

	let { number, title, description, headingLevel = 3 } = $props()
</script>

<li>
	<Heading {headingLevel}>
		<span class="number" aria-hidden="true">
			{String(number).padStart(2, '0')}
		</span>
		{title}
	</Heading>
	<Paragraph>{description}</Paragraph>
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
