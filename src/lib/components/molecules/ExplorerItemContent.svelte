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
		{:else if block.kind === 'parts'}
			<!-- The parts of a subsystem and who makes them, from the SRON
			     technology document -->
			<div class="explorer-parts">
				<p class="explorer-parts-label">{text('parts')}</p>
				<ul>
					{#each block.parts as part, partIndex (partIndex)}
						<li>
							<span class="explorer-part-name"
								>{pickFor(enhanced, part.name)}</span
							>
							{#if part.underInvestigation}
								<span class="explorer-part-supplier"
									>{text('underInvestigation')}</span
								>
							{:else if part.suppliers?.length}
								<span class="explorer-part-supplier"
									>{part.suppliers.join(' · ')}</span
								>
							{/if}
						</li>
					{/each}
				</ul>
			</div>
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

	.explorer-parts {
		margin-top: var(--spacing-md);
		font-size: var(--font-size-body-sm);

		ul {
			margin: var(--spacing-xs) 0 0;
			padding: 0;
			list-style: none;
		}

		li {
			display: flex;
			flex-direction: column;
			padding: var(--spacing-xs) 0;
			border-top: 1px solid var(--explorer-line);
		}
	}

	.explorer-parts-label,
	.explorer-part-supplier {
		margin: 0;
		color: var(--explorer-text-muted);
	}
</style>
