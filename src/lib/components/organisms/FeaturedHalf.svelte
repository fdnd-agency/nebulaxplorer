<!--
    Props:
    - title    (required) string - section heading (h2)
    - image    (required) enhanced image import (`?enhanced`)
    - alt      string - default = "" (decorative). Describe the image if it carries content
    - children (required) snippet - the body text, e.g. <Paragraph> atoms
    - reverse  boolean - default = false. true puts the image on the right in the two-column layout

    One column on small containers (text above the image), two columns with the
    image on the left (or right with reverse) when its container is at least 48rem wide.

    <FeaturedHalf title="One Mission." image={xrayReverberation}>
        <Paragraph>...</Paragraph>
    </FeaturedHalf>
-->

<script>
	import { Heading, Image } from '$lib/components/atoms'

	let { title, image, alt = '', reverse = false, children } = $props()

	const id = $props.id()
</script>

<section class={['featured-half', { reverse }]} aria-labelledby="{id}-title">
	<div class="content prose">
		<Heading headingLevel={2} id="{id}-title">{title}</Heading>
		{@render children?.()}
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

			&.reverse .visual {
				order: 0;
			}
		}
	}
</style>
