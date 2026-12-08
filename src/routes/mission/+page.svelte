<script>
	import ArrowIcon from '$lib/assets/icons/ArrowIcon.svelte'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

<section class="three-pillars">
	<div class="introduction">
		<h2>A mission built on three pillars</h2>
		<p>
			NEBULA-Xplorer is the Netherlands Educational Satellite for
			Exploration of Binary Linked Astrophysics. Our motto is “<b>
				ad astra ingenio iuventutis
			</b>” which stands for “<b>to the starts by the genius of youth</b
			>”. This is largely reflected in our mission, which stands on the
			following three pillars:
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

<style>
	.three-pillars {
		container: pillars / inline-size;
		display: flex;
		flex-direction: column;
		gap: var(--spacing-lg);

		.introduction {
			p {
				b {
					color: var(--color-accent-mid);
				}
			}
		}

		.navigation {
			display: grid;
			grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
			gap: var(--spacing-md);

			a {
				text-decoration: none;

				article {
					position: relative;
					block-size: 100%;
					display: flex;
					flex-direction: column;
					gap: var(--spacing-sm);
					padding: var(--spacing-md);
					background-color: var(--color-brand-darker);
					border: 1px solid var(--color-brand-darker);
					transition: 0.3s;

					@container pillars (min-width: 48rem) {
						padding-block-start: var(--spacing-2xl);
					}

					&:hover {
						background-color: var(--color-brand-dark);
						border: 1px solid var(--color-accent-mid);
					}

					h3 {
						padding-inline-end: var(--spacing-xl);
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
</style>
