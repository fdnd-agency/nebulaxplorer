<script>
	import { Heading, Paragraph, Image } from '$lib/components/atoms'
	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

<section class="featured-half" aria-labelledby="one-mission">
	<div class="content prose">
		<Heading headingLevel={2} id="one-mission">
			One Mission. Six Steps. Endless Possibilities.
		</Heading>
		<Paragraph>
			From defining the scientific vision to uncovering new insights,
			every phase of NEBULA-Xplorer contributes to a shared goal: making
			scientific exploration possible through the seamless integration of
			satellite technology, ground operations, and science.
		</Paragraph>
		<Paragraph>
			Define. Design. Build & Test. Launch. Operate. Discovver.
		</Paragraph>
		<Paragraph>
			<strong>Our focus:</strong> Turn an into a mission—and a mission into
			discovery.
		</Paragraph>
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
	.featured-half {
		container: featured-half / inline-size;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-xl);

		.content,
		.visual {
			flex: 1 1 100%;
		}

		@container featured-half (min-width: 48rem) {
			.content,
			.visual {
				flex-basis: 0;
			}

			.visual {
				order: -1;
			}
		}
	}
</style>
