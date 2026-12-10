<script>
	let { numbers } = $props()
</script>

{#each numbers as n}
	<span class="number" style:--num={n}></span>
{/each}

<style>
	.number {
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
