<script>
	let { numbers } = $props()
</script>

{#each numbers as n}
	<span class="visually-hidden">{n}</span>
	<span
		aria-hidden="true"
		class="number"
		style:--num={n}
		style:--digits={String(n).length}
	></span>
{/each}

<style>
	.number {
		display: inline-block;
		inline-size: calc(var(--digits) * 1ch);
		counter-reset: n var(--num);

		&::after {
			content: counter(n);
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.number {
			animation: count 2s forwards;
		}

		@keyframes count {
			from {
				--num: 0;
			}
		}
	}
</style>
