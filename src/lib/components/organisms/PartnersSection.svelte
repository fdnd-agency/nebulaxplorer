<script>
	import { Heading, Paragraph } from '../atoms'
	import { PartnerStar, OrbitingSatellite } from '../molecules'
	import { StarField, PartnerConstellation } from '../organisms'
	import { Canvas } from '@threlte/core'
	let { organizations } = $props()
</script>

<section class="partner-container">
	<div class="partner-stage">
		<div class="starfield-contianer">
			<Canvas>
				<StarField
					count={13700}
					radius={50}
					depth={200}
					factor={6}
					saturation={1}
					lightness={1}
					opacity={1}
					fade={true}
					rounded={false}
					speed={0.05}
				/>
				<StarField
					count={1500}
					factor={20}
					radius={50}
					depth={200}
					speed={0}
				/>
			</Canvas>
		</div>
		<div class="prose text">
			<Heading
				headingLevel={2}
				subheading="Sponsors & partners"
				subheadingPosition="above"
			>
				Every star has a face
			</Heading>
			<Paragraph>
				Thanks to these organisations, NEBULA-Xplorer can discover what
				lies beyond our sight.
			</Paragraph>
		</div>

		<OrbitingSatellite />
		<PartnerConstellation {organizations} />
	</div>
</section>

<style>
	section {
		position: relative;
		margin: 0 -3rem;
		min-height: 400svh;

		.text {
			position: relative;
			align-self: center;
			max-width: 30rem;
			background-color: black;
			z-index: 1;
		}
	}
	.partner-stage {
		position: sticky;
		top: 0;
		height: 100svh;
		padding: 3rem;
		display: flex;
		overflow: hidden;
		background-color: black;
	}
	.starfield-contianer {
		position: absolute;
		inset: 0;
		z-index: 0;
		background-color: black;
	}
</style>
