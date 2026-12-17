<script>
	import { Paragraph } from '$lib/components/atoms'
	import { FeaturedHalf } from '$lib/components/organisms'
	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'
	import { WheelSection } from '$lib/components/organisms'
	import { coreValues } from '$lib/data/coreValues'
	import { FactShowcase } from '$lib/components/organisms'
	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'

	const keyFacts = [
		{ term: 'What is it?', description: 'Scientific X-ray observatory' },
		{
			term: 'Where is this done?',
			description: 'Fully developed in the Netherlands',
		},
		{
			term: 'When will this happen?',
			description:
				'Development is on its way. We expect launch to be around 2032 – 2034',
		},
		{
			term: 'Who is doing this?',
			description:
				'Students of Dutch educational institutions, Dutch industry and SRON',
		},
		{
			term: 'Why do we do this?',
			description:
				'To investigate time dependent, high-energy phenomena in the Universe, and to help students with assignments on a real space mission',
		},
		{
			term: 'What will it deliver?',
			description:
				'Scientific observation, and discoveries on the hot Universe. A new generation of scientists, engineers and technicians',
		},
	]
	import { TilesSection } from '$lib/components/organisms'
	import { Paragraph, TextAccent, TextQuote } from '$lib/components/atoms'
	import { pillars } from '$lib/data/pillars'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
	<meta
		name="description"
		content="The six core values behind NEBULA-Xplorer: collaboration, inclusion, diversity, ambition, resilience and curiosity."
	/>
</svelte:head>



<TilesSection heading="A mission built on three pillars" tiles={pillars}>
	<Paragraph>
		NEBULA-Xplorer is the Netherlands Educational Satellite for Exploration
		of Binary Linked Astrophysics. Our motto is
		<TextAccent>"ad astra ingenio iuventutis"</TextAccent>
		which stands for
		<TextAccent>"to the stars by the genius of youth"</TextAccent>. This is
		largely reflected in our mission, which stands on the following three
		pillars:
	</Paragraph>
</TilesSection>

<FactShowcase title="Key facts" items={keyFacts} image={xrayReverberation} />

<WheelSection title="Six core values" items={coreValues} label="Core values">
	<Paragraph>
		Our core values are at the heart of NEBULA-Xplorer. They guide not only
		the development of our space observatory, but also the growth and
		development of every student contributing to the mission.
	</Paragraph>
	<Paragraph>
		We believe that great achievements in space science and engineering are
		built on collaboration, curiosity, and a shared ambition to explore the
		unknown. By bringing together people from diverse backgrounds and
		disciplines, we foster an inclusive environment where different
		perspectives are valued, ideas are shared, and everyone has the
		opportunity to contribute and grow.
	</Paragraph>
	<Paragraph>
		Through teamwork, resilience, and a commitment to continuous learning,
		we strive to create a supportive community that empowers students to
		take on real-world challenges and turn ambitious ideas into reality.
		Together, we are building more than an observatory: we are shaping the
		next generation of scientists, engineers, and explorers.
	</Paragraph>
</WheelSection>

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
		Define. Design. Build & Test. Launch. Operate. Discover.
	</Paragraph>
	<Paragraph>
		<strong>Our focus:</strong> Turn an into a mission—and a mission into discovery.
	</Paragraph>
</FeaturedHalf>
