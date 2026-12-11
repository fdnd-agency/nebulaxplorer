<script>
	import favicon from '$lib/assets/favicon.svg'
	import '$lib/styles/stylesheet.css'
	import '$lib/styles/riso-transition.css'
	import { pages } from '$lib/data/pages'
	import { Hero, Footer, Locations, Header } from '$lib/components/organisms'
	
	let { children } = $props()

	import { onNavigate } from '$app/navigation'

	onNavigate((navigation) => {
		// Ccontroleer of de browser transitions ondersteunt anders normale navigatie
		if (!document.startViewTransition) return

	// promise zorgt ervoor dat svelteKit kan wachten totdat we aangeven dat de overgang mag beginnen
	return new Promise((resolve) => {
		// start de ingebouwde transition van de browser
		document.startViewTransition({
			update: async () => {
				// geef aveltekit toestemming om de navigatie uit te voeren
				resolve()
				 // wacht totdat de nieuwe pagina volledig is bijgewerkt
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
