<script>
	import { Hero, PartnersSection } from '$lib/components/organisms'
	import { MiniSatellite } from '$lib/components/molecules'
	import missionImage from '$lib/assets/images/hero-background-01.jpg'

	let { data } = $props()
	let organizations = $derived(data.organizations)
</script>

<svelte:head>
	<title>Home - NebulaXPlorer</title>
</svelte:head>

<PartnersSection {organizations} />

<MiniSatellite />