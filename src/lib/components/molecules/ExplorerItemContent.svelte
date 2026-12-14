<script>
	import { Paragraph } from '$lib/components/atoms'
	import { pickFor, text } from '$lib/state/language.svelte.js'

	let {
		blocks,
		enhanced = true,
	} = $props()
</script>

<div class="explorer-text prose">
	{#each blocks as block, index (index)}
		{#if block.kind === 'lead'}
			<div class="explorer-lead">
				<Paragraph>{pickFor(enhanced, block.text)}</Paragraph>
			</div>
		{:else if block.kind === 'supplier'}
			<!-- Who makes the part, from the SRON technology document -->
			<dl class="explorer-supplier">
				{#if block.underInvestigation}
					<dt>{text('underInvestigation')}</dt>
				{:else}
					<dt>
						{text(
							block.names.length > 1 ? 'suppliers' : 'supplier',
						)}
					</dt>
					{#each block.names as name (name)}
						<dd>{name}</dd>
					{/each}
				{/if}
			</dl>
		{:else if block.kind === 'note'}
			<div class="explorer-note">
				<Paragraph>{pickFor(enhanced, block.text)}</Paragraph>
			</div>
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

	.explorer-supplier {
		margin: var(--spacing-sm) 0 0;
		font-size: var(--font-size-body-sm);

		dt {
			color: var(--explorer-text-muted);
		}

		dd {
			margin: 0;
		}
	}
</style>
