<!--
    Props:
    - title (required) string - section heading (h2)
    - items (required) array of { term, description }
    - image (required) enhanced image import (`?enhanced`)
    - alt   string - default = "" (decorative). Describe the image if it carries content

    <FactShowcase title="Key facts" {items} image={xrayReverberation} />
-->

<script>
	import { Heading, Image } from '$lib/components/atoms'
	import { FactList } from '$lib/components/molecules'

	let { title, items, image, alt = '' } = $props()

	const id = $props.id()
</script>

<section class="fact-showcase" aria-labelledby="{id}-title">
	<div class="list prose">
		<Heading headingLevel={2} id="{id}-title">{title}</Heading>
		<FactList {items} />
	</div>
	<div class="visual">
		<Image
			src={image}
			{alt}
			rounded={false}
			sizes="(min-width: 48rem) 50vw, 100vw"
		/>
	</div>
</section>

<style>
	.fact-showcase {
		container: fact-showcase / inline-size;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-xl);

		.list,
		.visual {
			flex: 1 1 100%;
		}

		@container fact-showcase (min-width: 64rem) {
			.list,
			.visual {
				flex-basis: 0;
			}

			.visual {
				order: -1;
			}
		}
	}
</style>
