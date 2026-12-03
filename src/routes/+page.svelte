<script>
	import { Hero, PartnersSection, StarField } from '$lib/components/organisms'
	import { MiniSatellite } from '$lib/components/molecules'

	import { Canvas } from '@threlte/core'

	let { data } = $props()
	let organizations = $derived(data.organizations)
</script>

<svelte:head>
	<title>Home - NebulaXPlorer</title>
</svelte:head>

<PartnersSection {organizations} />

<MiniSatellite />
