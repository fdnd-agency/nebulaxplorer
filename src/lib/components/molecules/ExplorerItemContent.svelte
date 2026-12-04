<script>
	import { Paragraph } from '$lib/components/atoms'
	import { pickFor } from '$lib/state/language.svelte.js'

	let {
		blocks,
		enhanced = true,
	} = $props()
</script>

<div class="explorer-text prose">
	{#each blocks as block, index (index)}
		{#if block.kind === 'lead'}
			<Paragraph classes="explorer-lead"
				>{pickFor(enhanced, block.text)}</Paragraph
			>
		{:else if block.kind === 'note'}
			<Paragraph classes="explorer-note"
				>{pickFor(enhanced, block.text)}</Paragraph
			>
		{:else}
			<div class="explorer-about prose">
				{#each block.paragraphs as paragraph, paragraphIndex (paragraphIndex)}
					<!-- A variant can be empty when its sentence is already shown above -->
					{#if pickFor(enhanced, paragraph)}
						<Paragraph>{pickFor(enhanced, paragraph)}</Paragraph>
					{/if}
				{/each}
			</div>
		{/if}
	{/each}
</div>

<style>
	.explorer-text {
		max-width: 62ch;
	}
</style>
