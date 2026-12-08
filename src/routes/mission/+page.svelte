<script>
	import Image from '$lib/components/atoms/Image.svelte'
	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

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
	<div class="visual">
		<Image
			src={xrayReverberation}
			rounded={false}
			sizes="(min-width: 48rem) 50vw, 100vw"
		/>
	</div>
</section>

<style>
	.key-facts {
		container: key-facts / inline-size;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-xl);

		.list,
		.visual {
			flex: 1 1 100%;
		}

		@container key-facts (min-width: 64rem) {
			.list,
			.visual {
				flex-basis: 0;
			}

			.visual {
				order: -1;
			}
		}

		.list {
			dl {
				display: grid;
				grid-template-columns: 1fr;
				gap: var(--spacing-lg);

				@container key-facts (min-width: 36rem) {
					grid-template-columns: 1fr 1fr;
				}

				div {
					display: flex;
					flex-direction: column;
					gap: var(--spacing-xs);
				}

				dt {
					font-family: var(--font-heading);
					font-size: var(--step-1);
					font-weight: bold;
					text-wrap: balance;
					color: var(--color-accent-mid);
				}

				dd {
					font-size: var(--font-size-body-sm);
					text-wrap: pretty;
				}
			}
		}
	}
</style>
