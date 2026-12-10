<script>
	import ArrowIcon from '$lib/assets/icons/ArrowIcon.svelte'
	import ResetIcon from '$lib/assets/icons/ResetIcon.svelte'

	const coreValues = [
		{
			title: 'Collaboration',
			description: 'we achieve more together as a team',
		},
		{
			title: 'Inclusion',
			description: 'we respect each other and embrace our differences',
		},
		{
			title: 'Diversity',
			description:
				'we seek out a variety in perspective, experiences and background',
		},
		{
			title: 'Ambition',
			description:
				'we strive for the best, in ourselves and in our mission',
		},
		{
			title: 'Resilience',
			description: 'we embrace our problems as learning opportunities',
		},
		{
			title: 'Curiosity',
			description:
				'we have a desire to explore, question and understand the unknown, in our mission and in ourselves',
		},
	]

	// Clicking a value scrolls its middle to the middle of the wheel
	function centerOnClick(list) {
		list.addEventListener('click', (event) => {
			const item = event.target.closest('li')
			if (!item) return

			const itemMiddle = item.offsetTop + item.offsetHeight / 2
			const wheelMiddle = list.clientHeight / 2
			list.scrollTop = itemMiddle - wheelMiddle
		})
	}
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

<section class="core-values">
	<div class="content">
		<div class="introduction">
			<h2>Six core values</h2>
			<p>
				Our core values are at the heart of NEBULA-Xplorer. They guide
				not only the development of our space observatory, but also the
				growth and development of every student contributing to the
				mission.
				<br />
				<br />
				We believe that great achievements in space science and engineering
				are built on collaboration, curiosity, and a shared ambition to explore
				the unknown. By bringing together people from diverse backgrounds
				and disciplines, we foster an inclusive environment where different
				perspectives are valued, ideas are shared, and everyone has the opportunity
				to contribute and grow.
				<br />
				<br />
				Through teamwork, resilience, and a commitment to continuous learning,
				we strive to create a supportive community that empowers students
				to take on real-world challenges and turn ambitious ideas into reality.
				Together, we are building more than an observatory: we are shaping
				the next generation of scientists, engineers, and explorers.
			</p>
		</div>
		<div class="wheel">
			<ol
				class="values"
				aria-label="Core values"
				tabindex="0"
				{@attach centerOnClick}
			>
				{#each coreValues as value, i (value.title)}
					<li>
						<h3>
							<span class="number" aria-hidden="true">
								{String(i + 1).padStart(2, '0')}
							</span>
							{value.title}
						</h3>
						<p>{value.description}</p>
					</li>
				{/each}
			</ol>

			<div class="hub" aria-hidden="true">
				<ResetIcon width={24} height={24} />
				<p>Explore</p>
			</div>
		</div>
	</div>
</section>

<style>
	.core-values {
		container: core-values / inline-size;

		.content {
			display: flex;
			flex-direction: column;
			gap: var(--spacing-lg);

			@container core-values (min-width: 48rem) {
				flex-direction: row;
				align-items: center;
				gap: var(--spacing-xl);
			}
		}

		.introduction {
			@container core-values (min-width: 48rem) {
				flex: 3;
			}
		}

		.wheel {
			height: 25rem;
			position: relative;
			overflow: clip;

			@container core-values (min-width: 48rem) {
				flex: 2;
				margin-inline-end: calc(-1 * var(--spacing-xl));
			}

			.values {
				height: 100%;
				display: flex;
				flex-direction: column;
				gap: var(--spacing-lg);
				padding-block: 12.5rem;
				overflow-y: auto;
				scroll-snap-type: y mandatory;
				scrollbar-width: none;
				position: relative;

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

				@media (prefers-reduced-motion: no-preference) {
					scroll-behavior: smooth;
				}

				.number {
					color: var(--color-accent-mid);
				}
			}

			.hub {
				position: absolute;
				top: 50%;
				right: 0;
				width: 15rem;
				aspect-ratio: 1/1;
				translate: 50% -50%;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				gap: var(--spacing-xs);
				padding-right: 5rem;
				border: 3px solid var(--color-neutral-lightest);
				border-radius: 50%;
			}
		}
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
