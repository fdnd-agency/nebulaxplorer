<script>
	import favicon from '$lib/assets/favicon.svg'
	import '$lib/styles/stylesheet.css'
	import '$lib/styles/riso-transition.css'
	import { pages } from '$lib/data/pages'
	import { Hero, Footer, Locations, Header } from '$lib/components/organisms'
	
	let { children } = $props()

	import { onNavigate } from '$app/navigation'

	onNavigate((navigation) => {
		if (!document.startViewTransition) return

	return new Promise((resolve) => {
		document.startViewTransition({
			update: async () => {
				resolve()
				await navigation.complete
			},
			types: ['riso']
		})
	})
    })
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="riso-inkt riso-inkt-1"></div>
<div class="riso-inkt riso-inkt-2"></div>
<div class="riso-inkt riso-inkt-3"></div>

<Header {pages} />

<Hero {pages} />

<main id="main">
  {@render children()}
</main>

<Locations />
<Footer />
