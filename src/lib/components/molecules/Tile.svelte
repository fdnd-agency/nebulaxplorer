<!--
    Props:
    - href          (required) where the tile links to
    - title         (required) the tile heading, also the link text
    - description   string - text below the heading
    - headingLevel  number - default = 3

    The heading link is stretched over the whole tile, so the full tile is
    clickable while the link's accessible name stays short (just the title).
    Container query uses the `tiles` container from TilesSection.

    <Tile href="/science" title="Scientific research" description="..." />
-->

<script>
	import { Heading, Paragraph } from '$lib/components/atoms'
	import { ArrowIcon } from '$lib/assets/icons'

	let { href, title, description, headingLevel = 3 } = $props()
</script>

<article class="tile">
	<span class="arrow"><ArrowIcon width={24} height={24} /></span>
	<Heading {headingLevel} theme="dark">
		<a {href} class="tile-link">{title}</a>
	</Heading>
	<Paragraph theme="dark">{description}</Paragraph>
</article>

<style>
	.tile {
		position: relative;
		isolation: isolate;
		block-size: 100%;
		display: flex;
		flex-direction: column;
		gap: var(--spacing-sm);
		padding: var(--spacing-md);
		background-color: var(--color-brand-darker);
		border: 1px solid var(--color-brand-darker);

		@container tiles (min-width: 48rem) {
			padding-block-start: var(--spacing-2xl);
		}

		&::before {
			content: '';
			position: absolute;
			inset: -1px;
			z-index: -1;
			background-color: var(--color-brand-dark);
			border: 1px solid var(--color-accent-mid);
			opacity: 0;

			@media (prefers-reduced-motion: no-preference) {
				transition: opacity 0.3s;
			}
		}

		&:hover::before,
		&:has(.tile-link:focus-visible)::before {
			opacity: 1;
		}

		.tile-link {
			display: block;
			padding-inline-end: var(--spacing-xl);
			text-decoration: none;

			&:focus-visible {
				outline: none;
			}

			&::after {
				content: '';
				position: absolute;
				inset: 0;
			}
		}

		.arrow {
			position: absolute;
			inset-block-start: var(--spacing-md);
			inset-inline-end: var(--spacing-md);
			display: flex;
			rotate: -45deg;
		}
	}
</style>
