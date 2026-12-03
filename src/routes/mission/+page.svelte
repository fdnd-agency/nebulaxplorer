<script>
	import ArrowIcon from '$lib/assets/icons/ArrowIcon.svelte'
	import Image from '$lib/components/atoms/Image.svelte'

	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'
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

<section class="three-pillars">
	<div class="introduction">
		<h2>A mission built on three pillars</h2>
		<p>
			NEBULA-Xplorer is the Netherlands Educational Satellite for
			Exploration of Binary Linked Astrophysics. Our motto is “ad astra
			ingenio iuventutis” which stands for “to the starts by the genius of
			youth”. This is largely reflected in our mission, which stands on
			the following three pillars:
		</p>
	</div>

	<div class="navigation">
		<a href="#">
			<article>
				<span class="arrow"><ArrowIcon width={24} height={24} /></span>
				<h3>Scientific research</h3>
				<p>
					Understand how compact objects, like blackholes and neutron
					stars, capture matter from companion stars and how this
					process produces powerful jets by observing X-ray emissions
					from binary star systems. NEBULA-Xplorer will fill the
					observation gap between the current XMM, Chandrah, XRISM and
					NICER X-ray observatories, and the future NewAthena mission.
				</p>
			</article>
		</a>

		<a href="#">
			<article>
				<span class="arrow"><ArrowIcon width={24} height={24} /></span>
				<h3>Student education and training</h3>
				<p>
					give students hands-on experience in designing, building,
					and testing a real space mission, from start to finish.
					NEBULA-Xplorer helps training the next generation of
					scientists, engineers, and technicians.
				</p>
			</article>
		</a>

		<a href="#">
			<article>
				<span class="arrow"><ArrowIcon width={24} height={24} /></span>
				<h3>Advancing Dutch space technology</h3>
				<p>
					develop a Dutch-controlled small satellite and its X-ray
					telescope in collaboration with educational institutions,
					research scientists, and industry partners, contributing to
					the future of space research in the Netherlands.
					NEBULA-Xplorer brings the best of Dutch space industry
					together.
				</p>
			</article>
		</a>
	</div>
</section>

<section class="key-facts" aria-labelledby="key-facts-title">
	<div class="list">
		<h2 id="key-facts-title">Key facts</h2>
		<dl>
			<div>
				<dt>What is it?</dt>
				<dd>Scientific X-ray observatory</dd>
			</div>
			<div>
				<dt>Where is this done?</dt>
				<dd>Fully developed in the Netherlands</dd>
			</div>
			<div>
				<dt>When will this happen?</dt>
				<dd>
					Development is on its way. We expect launch to be around
					2032 – 2034
				</dd>
			</div>
			<div>
				<dt>Who is doing this?</dt>
				<dd>
					Students of Dutch educational institutions, Dutch industry
					and SRON
				</dd>
			</div>
			<div>
				<dt>Why do we do this?</dt>
				<dd>
					To investigate time dependent, high-energy phenomena in the
					Universe, and to help students with assignments on a real
					space mission
				</dd>
			</div>
			<div>
				<dt>What will it deliver?</dt>
				<dd>
					Scientific observation, and discoveries on the hot Universe.
					A new generation of scientists, engineers and technicians
				</dd>
			</div>
		</dl>
	</div>
	<Image
		src={xrayReverberation}
		rounded={false}
		sizes="(min-width: 48rem) 50vw, 100vw"
	/>
</section>

<section class="core-values">
	<div class="introduction">
		<h2>Six core values</h2>
		<p>
			Our core values are at the heart of NEBULA-Xplorer. They guide not
			only the development of our space observatory, but also the growth
			and development of every student contributing to the mission.
			<br />
			<br />
			We believe that great achievements in space science and engineering are
			built on collaboration, curiosity, and a shared ambition to explore the
			unknown. By bringing together people from diverse backgrounds and disciplines,
			we foster an inclusive environment where different perspectives are valued,
			ideas are shared, and everyone has the opportunity to contribute and grow.
			<br />
			<br />
			Through teamwork, resilience, and a commitment to continuous learning,
			we strive to create a supportive community that empowers students to take
			on real-world challenges and turn ambitious ideas into reality. Together,
			we are building more than an observatory: we are shaping the next generation
			of scientists, engineers, and explorers.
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
</section>

<style>
	.three-pillars {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-lg);

		.navigation {
			display: flex;
			flex-direction: column;
			gap: var(--spacing-md);

			a {
				text-decoration: none;
				article {
					background-color: var(--color-brand-darker);
					padding: var(--spacing-md);
					display: flex;
					flex-direction: column;
					gap: var(--spacing-sm);
					position: relative;

					h3 {
						padding-inline-end: var(--spacing-lg);
					}

					.arrow {
						position: absolute;
						inset-block-start: var(--spacing-md);
						inset-inline-end: var(--spacing-md);
						display: flex;
						rotate: -45deg;
					}
				}
			}
		}
	}

	.key-facts {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-lg);

		.list {
			dl {
				display: grid;
				grid-template-columns: 1fr;
				grid-template-rows: auto;
				gap: var(--spacing-md);

				dt {
					font-size: var(--step-1);
					color: var(--color-accent-mid);
					font-weight: bold;
				}

				dd {
					font-size: var(--font-size-body-sm);
					text-wrap: pretty;
				}
			}
		}
	}

	.core-values {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-lg);

		.wheel {
			height: 25rem;
			position: relative;
			overflow: clip;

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
