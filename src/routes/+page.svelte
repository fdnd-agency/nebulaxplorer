<script>
	import { Hero, PartnersSection, StarField } from '$lib/components/organisms'
	import { Canvas } from '@threlte/core'

	let { data } = $props()
	let organizations = $derived(data.organizations)
</script>

<svelte:head>
	<title>Home - NebulaXPlorer</title>
</svelte:head>

<PartnersSection {organizations} />
