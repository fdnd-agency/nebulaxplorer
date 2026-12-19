<script>
	import { HamburgerButton, SkipLink } from '../atoms'
	import { Navigation, Search } from '../molecules'
	import logo from '$lib/assets/logos/sron-logo.webp'

	let { pages } = $props()

	let scrollY = $state(0)
	let scrolled = $derived(scrollY > 10)

	function handleToggle(event) {
		document.body.style.overflow = event.newState === 'open' ? 'hidden' : ''
	}

	function closeMenu() {
		document.getElementById('menu').hidePopover()
	}
</script>

<!--https://www.youtube.com/watch?v=K3CM7j9GIxk-->
<svelte:window bind:scrollY />

<SkipLink />

<header class={{ scrolled }}>
	<HamburgerButton />

	<section class="bar">
		<Navigation {pages} layout="row" />
		<Search />
	</section>

	<img src={logo} alt="SRON logo" />

	<div class="progress-bar">
		<svg class="rocket" width="326" height="263" viewBox="0 0 326 263" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M324.13 141.128C325.158 139.607 325.725 137.821 325.762 135.985C325.799 134.149 325.305 132.341 324.339 130.779C313.942 113.975 303.473 103.072 293.041 92.2079C250.151 47.54 200.539 43.6828 149.842 53.9379L106.536 8.83709C102.834 4.98849 98.1354 2.24441 92.965 0.91133C87.7947 -0.42175 82.3559 -0.291351 77.2562 1.28798L13.9655 20.9477C11.6233 21.6785 9.50685 22.9957 7.81702 24.7744C6.12718 26.5531 4.92004 28.7342 4.31014 31.1108C3.70025 33.4874 3.70784 35.9807 4.3322 38.3539C4.95657 40.727 6.17699 42.9015 7.87762 44.6708L51.005 89.5855L31.9434 89.1958C26.8532 89.0923 21.931 91.0148 18.2591 94.5406C14.5873 98.0663 12.4666 102.906 12.3634 107.997L11.4886 151.18C11.4375 153.701 11.8835 156.208 12.8012 158.557C13.7189 160.906 15.0903 163.051 16.8371 164.87C18.5838 166.689 20.6717 168.147 22.9815 169.159C25.2913 170.171 27.7778 170.719 30.2989 170.77L49.3605 171.16L4.42821 214.304C2.65859 216.002 1.35225 218.124 0.633096 220.469C-0.0860622 222.814 -0.194196 225.304 0.318938 227.703C0.83205 230.102 1.94945 232.33 3.56512 234.176C5.18077 236.022 7.24116 237.425 9.55085 238.252L71.9424 260.451C76.9765 262.246 82.411 262.603 87.6356 261.48C92.8601 260.358 97.6679 257.801 101.519 254.097L146.698 210.716C196.901 222.898 246.801 221.079 291.236 178.412C302.181 167.985 313.086 157.515 324.13 141.128ZM209.391 150.6C206.103 147.176 203.904 142.854 203.072 138.181C202.24 133.508 202.813 128.693 204.717 124.346C206.622 119.998 209.772 116.314 213.771 113.758C217.77 111.202 222.438 109.89 227.183 109.987C231.929 110.084 236.539 111.586 240.432 114.303C244.325 117.02 247.324 120.831 249.052 125.252C250.78 129.673 251.158 134.508 250.138 139.143C249.118 143.779 246.747 148.007 243.324 151.294C238.733 155.702 232.579 158.105 226.216 157.975C219.852 157.845 213.8 155.192 209.391 150.6Z" fill="#D53F16"/>
		</svg>
	</div>

	<section id="menu" popover ontoggle={handleToggle}>
		<div class="menu-close">
			<HamburgerButton close />
		</div>
		<Navigation {pages} layout="column" onclick={closeMenu} />
	</section>
</header>

<style>
	header {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 999;
		display: flex;
		align-items: center;
		gap: var(--spacing-xl);
		width: 100%;
		container-type: inline-size;

		&::before {
			content: '';
			position: absolute;
			inset: 0;
			z-index: -1;
			background-color: var(--color-brand-darkest);
			transform: scaleY(0);
			transform-origin: top;

			@media (prefers-reduced-motion: no-preference) {
				transition: transform 0.5s ease-in-out;
			}
		}

		&.scrolled::before {
			transform: scaleY(1);
		}
	}
	.bar {
		display: none;

		@container (min-width: 70rem) {
			display: flex;
			gap: var(--spacing-xl);
			align-items: center;
		}
	}

	#menu {
		inset: 0;
		width: min(20rem, 100%);
		height: 100dvh;
		padding: var(--spacing-2xl) var(--spacing-md);
		border: none;
		background-color: var(--color-brand-darkest);
		translate: -100% 0;

		@media (prefers-reduced-motion: no-preference) {
			transition: all 0.4s allow-discrete;
		}

		&:popover-open {
			translate: 0 0;

			@starting-style {
				translate: -100% 0;
			}
		}
		&::backdrop {
			background: rgb(0 0 0 / 0.4);
			backdrop-filter: blur(0.5rem);
			opacity: 0;

			@media (prefers-reduced-motion: no-preference) {
				transition: all 0.4s allow-discrete;
			}
		}

		&:popover-open::backdrop {
			opacity: 1;

			@starting-style {
				opacity: 0;
			}
		}
	}

	.menu-close {
		position: absolute;
		top: 0;
		right: 0;
	}

	img {
		display: block;
		padding: var(--spacing-sm);
		height: 4rem;
		width: auto;
		margin-left: auto;
	}
	.progress-bar {
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100%;
		height: 0.2rem;
		pointer-events: none;

		&::before {
			content: '';
			position: absolute;
			inset: 0;
			background: var(--color-accent-dark);
			transform-origin: left;
			scale: 0 1;
		}
	}
	.rocket {
		position: absolute;
		left: 0;
		bottom: -6px;
		width: 1.2rem;
		height: auto;
		opacity: 0;
	}
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: scroll()) {
			.progress-bar::before {
				animation: progress-bar linear both;
				animation-timeline: scroll(root);
			}
			.rocket {
				animation: fly linear both;
				animation-timeline: scroll(root);
			}
		}
	}

	@keyframes progress-bar {
		to { scale: 1 1; }
	}

	@keyframes fly {
		0%   { opacity: 0; translate: 0 0; }
		3%   { opacity: 1; }
		100% { opacity: 1; left: 100%; translate: -100% 0; }
	}
</style>
