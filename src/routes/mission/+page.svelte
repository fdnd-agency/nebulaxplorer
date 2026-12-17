<script>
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
