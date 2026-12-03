<script>
import { Heading, Paragraph, Button } from '../atoms'
	import { Star } from '../molecules'
	let { organizations } = $props()
</script>

<section>
	<div class="prose">
		<Heading headingLevel={1} subheading="Sponsors & partners" subheadingPosition="above">
			Every star has a face
		</Heading>
		<Paragraph>
			Thanks to these organisations, NEBULA-Xplorer can discover what lies beyond our sight.
		</Paragraph>
		<Button href="/" text="See all partners and sponsors" variant="secondary-solid" />
	</div>

</section>

{#each organizations as organization}
	<Star {organization} />
{/each}