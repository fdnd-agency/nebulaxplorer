<script>
	import { Hero, PartnerSection } from '$lib/components/organisms'
	import missionImage from '$lib/assets/images/hero-background-01.jpg'
	import PartnersSection from '$lib/components/organisms/PartnersSection.svelte'

	let { data } = $props()
	let organizations = $derived(data.organizations)
</script>

<svelte:head>
	<title>Home - NebulaXPlorer</title>
</svelte:head>

<PartnersSection {organizations} />
