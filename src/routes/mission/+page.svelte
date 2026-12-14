<script>
	import { Paragraph } from '$lib/components/atoms'
	import { FeaturedHalf } from '$lib/components/organisms'
	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

<FeaturedHalf
	title="One Mission. Six Steps. Endless Possibilities."
	image={xrayReverberation}
	alt="Simulation of a black hole"
>
	<Paragraph>
		From defining the scientific vision to uncovering new insights, every
		phase of NEBULA-Xplorer contributes to a shared goal: making scientific
		exploration possible through the seamless integration of satellite
		technology, ground operations, and science.
	</Paragraph>
	<Paragraph>
		Define. Design. Build & Test. Launch. Operate. Discovver.
	</Paragraph>
	<Paragraph>
		<strong>Our focus:</strong> Turn an into a mission—and a mission into discovery.
	</Paragraph>
</FeaturedHalf>
