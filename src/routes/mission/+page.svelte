<script>
	import { TilesSection } from '$lib/components/organisms'
	import { Paragraph, TextAccent, TextQuote } from '$lib/components/atoms'
	import { pages } from '$lib/data/pages'
	import { pillars } from '$lib/data/pillars'

	const page = pages.find((p) => p.href === '/mission')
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
		<TextAccent>"to the starts by the genius of youth"</TextAccent>. This is
		largely reflected in our mission, which stands on the following three
		pillars:
	</Paragraph>
</TilesSection>
