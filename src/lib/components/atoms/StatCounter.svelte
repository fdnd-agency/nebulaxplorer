<script>
	let { numbers } = $props()
</script>

{#each numbers as n}
	<span class="number" style:--num={n} style:--digits={String(n).length}></span>
{/each}

<style>
	.number {
        display: inline-block;
        min-inline-size: calc(var(--digits) * 1ch);
		counter-reset: n var(--num);
		animation: count 2s forwards;
	}

	.number::after {
		content: counter(n);
	}

	@keyframes count {
		from {
			--num: 0;
		}
	}
</style>
