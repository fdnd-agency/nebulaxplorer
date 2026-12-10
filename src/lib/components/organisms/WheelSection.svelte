<script>
	import Wheel from './Wheel.svelte'

	let { title, items = [], label = title, hubLabel, children } = $props()
</script>

<section class="wheel-section">
	<div class="content">
		<div class="introduction">
			<h2>{title}</h2>
			{@render children?.()}
		</div>
		<Wheel {items} {label} {hubLabel} />
	</div>
</section>

<style>
	.wheel-section {
		container: wheel-section / inline-size;

		.content {
			display: flex;
			flex-direction: column;
			gap: var(--spacing-lg);

			@container wheel-section (min-width: 48rem) {
				flex-direction: row;
				align-items: center;
				gap: var(--spacing-xl);
			}
		}

		.introduction {
			@container wheel-section (min-width: 48rem) {
				flex: 3;
			}
		}
	}
</style>
