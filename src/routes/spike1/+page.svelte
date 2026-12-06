<!-- 
gsap.set(element, {...}) Zet iets meteen in een bepaalde stand. Geen animatie.
gsap.to(element, {...})	 Animeert van de huidige stand naar de stand die je opgeeft.
gsap.utils.random(a, b)	 Geeft een willekeurig getal tussen a en b.
-->

<script>
	// Je haalt onMount (Svelte) en gsap (de animatiebibliotheek) binnen.
	// onMount = een Svelte-functie die code uitvoert zodra de pagina in de browser staat (en niet op de server)
	import { onMount } from "svelte";
	// gsap = de animatiebibliotheek
	import gsap from "gsap";

	// De lijst met foto's. Alles in static/img/ is bereikbaar via /img/...	
	const images = [
		"/img/1.jpg",
		"/img/2.jpg",
		"/img/3.jpg",
		"/img/4.jpg",
		"/img/5.jpg",
		"/img/6.jpg",
		"/img/7.jpg",
		"/img/8.jpg",
	];

	// Nog leeg. Svelte vult dit met het HTML-element <div id="container">
	// via bind:this={container} verderop in de HTML.
	let container;

	// Alles zit in onMount
	// De code erin draait zodra de pagina in de browser staat. Dat is nodig omdat window en document alleen in de browser bestaan.
	onMount(() => {
	// Foto's alvast downloaden (preload)
    // Voor elke foto maken we een onzichtbaar Image-object
    // De browser downloadt hem dan alvast, zodat hij later direct klaar is
	images.forEach((src) => { new Image().src = src; });

	// Dingen die de code moet onthouden 
	let currentImageIndex = 0; // welke foto is de volgende (0 = de eerste)
	let lastX = 0; // plek waar de vorige foto verscheen (horizontaal)
	let lastY = 0; // plek waar de vorige foto verscheen (verticaal)

	// Hoeveel pixels de muis moet bewegen voor een nieuwe foto
    // Smal scherm (< 900px) = 100, anders 180
	let distanceThreshold = window.innerWidth < 900 ? 100 : 180;

	// Als het venster van grootte verandert: drempel opnieuw bepalen
	const onResize = () => {
		distanceThreshold = window.innerWidth < 900 ? 100 : 180;
	};

	// Wordt uitgevoerd bij ELKE muisbeweging
    // "e" bevat informatie over de beweging, zoals de muispositie
	const onMove = (e) => {

		// Afstand tussen de muis nu en de plek van de vorige foto
    	// (zoals de stelling van Pythagoras)
		const distance = Math.hypot(e.clientX - lastX, e.clientY - lastY);

		// Genoeg bewogen? Dan een nieuwe foto tonen.
		if (distance > distanceThreshold) {
		createTrail(e.clientX, e.clientY);

		// Onthoud deze plek als "plek van de laatste foto"
		lastX = e.clientX;
		lastY = e.clientY;
		}
	};

	// Maakt één foto aan en laat hem verdwijnen 
    // x en y = de plek van de muis
	function createTrail(x, y) {

		// Maak een nieuw <img>-element. Het staat nog NIET op de pagina.
		const img = document.createElement("img");

		// Geef het de CSS-klasse "image-trail" (grootte, afgeronde hoeken, enz.)
		img.classList.add("image-trail");

		// Kies welke foto: de foto op plek currentImageIndex uit de lijst
		img.src = images[currentImageIndex];

		// Zet het element nu echt op de pagina, in de container
		container.appendChild(img);

		// Ga naar de volgende foto. De % zorgt dat we na foto 8 weer bij foto 1 (index 0) beginnen.
		// De % heet de modulo of restoperator.
		// .lengt houdt bij waar die in lijsjte nummering is
		currentImageIndex = (currentImageIndex + 1) % images.length;

		// ----------------------------------------------------------
		// GSAP STAP 1: gsap.set = BEGINSTAND
		// Zet de foto METEEN in deze stand. Geen animatie.
		// ----------------------------------------------------------
		gsap.set(img, {
			x: x - 120,        // naar de muis op de x-as. -120 = helft van de breedte (240),
							// zodat het MIDDEN van de foto op de muis zit
			y: y - 90,         // idem op de y-as. -90 = helft van de hoogte (180)
			scale: 1.05,       // iets groter dan normaal (1 = normaal)
			opacity: 1,        // zichtbaar (in de CSS staat opacity: 0, dus dit zet hem aan)
			rotation: gsap.utils.random(-20, 20), // willekeurige draaiing tussen -20 en 20 graden
		});

		// ----------------------------------------------------------
		// GSAP STAP 2: gsap.to = ANIMATIE
		// Animeert van de beginstand naar de stand hieronder.
		// ----------------------------------------------------------
		gsap.to(img, {
			scale: 0.2,        // krimp naar 20% van de grootte
			opacity: 0,        // word onzichtbaar
			duration: 1,       // de animatie duurt 1 seconde
			delay: 0.3,        // wacht eerst 0,3 seconde voor het begint
			ease: "power2.in", // begin langzaam, ga steeds sneller

			// Wordt uitgevoerd als de animatie klaar is:
			// haal de foto weer van de pagina, zodat het niet vol blijft lopen.
			onComplete: () => img.remove(),
		});
	}

	// --- De browser vertellen waar hij naar moet luisteren ---
	window.addEventListener("resize", onResize); // venster verandert van grootte
	window.addEventListener("mousemove", onMove); // muis beweegt

	// --- Opruimen ---
    // Svelte voert deze functie uit als je de pagina verlaat.
    // Dan stoppen we met luisteren, zodat er niets blijft draaien.
	return () => {
		window.removeEventListener("resize", onResize);
		window.removeEventListener("mousemove", onMove);
	};
	});
</script>

<div id="container" bind:this={container}>
  <div class="heading">
    <h1>Hover to explore the universe</h1>
  </div>
</div>

<div class="sky"></div>

<style>
	@font-face {
		font-family: "Maratype";
		src: url("fonts/Maratype.otf") format("opentype");
	}

    /* Haal standaard ruimte rondom alles weg.
     :global = geldt voor de hele pagina, niet alleen voor dit bestand */
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box; /* padding en rand tellen mee in de breedte */
  }

  /* Het hoofdvak: zo groot als het scherm */
  #container {
    position: relative;  /* de foto's (absolute) positioneren zich hierbinnen */
    width: 100%;
    height: 100vh;       /* 100vh = 100% van de hoogte van het scherm */
    overflow: hidden;    /* knip alles af wat buiten het vak valt */
    z-index: 1;          /* ligt BOVEN de sterren (die hebben z-index 0) */
  }

  /* Centreert de tekst in het midden van het scherm */
  .heading {
    display: flex;
    align-items: center;      /* verticaal centreren */
    justify-content: center;  /* horizontaal centreren */
    width: 100%;
    height: 100vh;

    /* De titel zelf (genest binnen .heading) */
    h1 {
      font-family: "Maratype", sans-serif;
      color: white;
      font-size: 4rem;
      text-shadow: 0 0 90px #f46201, 0 0 50px #ff5900; 
    }
  }

  /* De sterrenhemel */
  .sky {
    position: fixed;   /* blijft op één plek in het scherm staan */
    inset: 0;          /* rek uit tot alle vier de randen = hele scherm */
    z-index: 0;        /* ligt ONDER de container */

    /* Elke radial-gradient tekent één kleine witte stip (een ster):
       (grootte at plek, kleur, transparant) */
    background:
      radial-gradient(1px 1px at 20px 30px, #fff, transparent),
      radial-gradient(1.5px 1.5px at 90px 140px, #fff, transparent),
      radial-gradient(1px 1px at 170px 60px, #fff, transparent),
      radial-gradient(1px 1px at 40px 200px, #fff, transparent),
      radial-gradient(1.5px 1.5px at 250px 120px, #fff, transparent),
      radial-gradient(1px 1px at 130px 260px, #fff, transparent);

    /* Hoe groot het patroon is voordat het zich herhaalt.
       Eerste drie sterren: 200x200, laatste drie: 310x310.
       Zo lijken de sterren niet in een regelmatig raster te staan. */
    background-size:
      200px 200px,
      200px 200px,
      200px 200px,
      310px 310px,
      310px 310px,
      310px 310px;

    background-color: #000; /* zwarte achtergrond */
  }

  /* De foto's die met JavaScript worden aangemaakt.
     :global is nodig omdat Svelte anders alleen elementen stijlt
     die in de HTML hierboven staan en niet de elementen die JS maakt. */
  #container :global(.image-trail) {
    position: absolute;   /* vrij te plaatsen, dat doet GSAP met x en y */
    top: 0;               /* beginpunt linksboven; GSAP schuift hem vanaf daar */
    left: 0;
    width: 240px;
    height: 180px;
    border-radius: 20px;  /* afgeronde hoeken */
    object-fit: cover;    /* vul het vak zonder de foto uit te rekken */
    pointer-events: none; /* de foto blokkeert je muis niet */
    opacity: 0;           /* standaard onzichtbaar; gsap.set zet hem aan */
  }
</style>

<!-- <script>
	import { onMount } from "svelte";
	import gsap from "gsap";

	const images = [
		"/img/1.jpg",
		"/img/2.jpg",
		"/img/3.jpg",
		"/img/4.jpg",
		"/img/5.jpg",
		"/img/6.jpg",
		"/img/7.jpg",
		"/img/8.jpg",
	];

	let container;

	onMount(() => {
		images.forEach((src) => { new Image().src = src; });

		let currentImageIndex = 0;
		let lastX = 0;
		let lastY = 0;

		let distanceThreshold = window.innerWidth < 900 ? 100 : 180;

		const onResize = () => {
			distanceThreshold = window.innerWidth < 900 ? 100 : 180;
		};

		const onMove = (e) => {
			const distance = Math.hypot(e.clientX - lastX, e.clientY - lastY);

			if (distance > distanceThreshold) {
				createTrail(e.clientX, e.clientY);

				lastX = e.clientX;
				lastY = e.clientY;
			}
		};

		function createTrail(x, y) {
			const img = document.createElement("img");

			img.classList.add("image-trail");
			img.src = images[currentImageIndex];

			container.appendChild(img);

			currentImageIndex = (currentImageIndex + 1) % images.length;

			gsap.set(img, {
				x: x - 120,
				y: y - 90,
				scale: 1.05,
				opacity: 1,
				rotation: gsap.utils.random(-20, 20),
			});

			gsap.to(img, {
				scale: 0.2,
				opacity: 0,
				duration: 1,
				delay: 0.3,
				ease: "power2.in",
				onComplete: () => img.remove(),
			});
		}

		window.addEventListener("resize", onResize);
		window.addEventListener("mousemove", onMove);

		return () => {
			window.removeEventListener("resize", onResize);
			window.removeEventListener("mousemove", onMove);
		};
	});
</script>

<div id="container" bind:this={container}>
  <div class="heading">
    <h1>Hover to explore the universe</h1>
  </div>
</div>

<div class="sky"></div>

<style>
	@font-face {
		font-family: "Maratype";
		src: url("fonts/Maratype.otf") format("opentype");
	}

  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  #container {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden;
    z-index: 1;
  }

  .heading {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100vh;

    h1 {
      font-family: "Maratype", sans-serif;
      color: white;
      font-size: 4rem;
      text-shadow: 0 0 90px #f46201, 0 0 50px #ff5900;
    }
  }

  .sky {
    position: fixed;
    inset: 0;
    z-index: 0;

    background:
      radial-gradient(1px 1px at 20px 30px, #fff, transparent),
      radial-gradient(1.5px 1.5px at 90px 140px, #fff, transparent),
      radial-gradient(1px 1px at 170px 60px, #fff, transparent),
      radial-gradient(1px 1px at 40px 200px, #fff, transparent),
      radial-gradient(1.5px 1.5px at 250px 120px, #fff, transparent),
      radial-gradient(1px 1px at 130px 260px, #fff, transparent);

    background-size:
      200px 200px,
      200px 200px,
      200px 200px,
      310px 310px,
      310px 310px,
      310px 310px;

    background-color: #000;
  }

  #container :global(.image-trail) {
    position: absolute;
    top: 0;
    left: 0;
    width: 240px;
    height: 180px;
    border-radius: 20px;
    object-fit: cover;
    pointer-events: none;
    opacity: 0;
  }
</style> -->