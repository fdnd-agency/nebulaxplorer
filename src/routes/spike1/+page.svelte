<script>
	import { Canvas } from '@threlte/core';
	import Scene from './Scene.svelte';

	const sensitivity = 0.001;

	let dragX = $state(0);
	let dragY = $state(0);
	let pointer = $state(null);

	let scene; // NEW: reference to the Scene component, so we can call scene.explode()

	let isDragging = false;
	let dragDistance = 0; // NEW: how many pixels moved while held down
	let lastX = 0;
	let lastY = 0;

	function onpointerdown(event) {
		isDragging = true;
		dragDistance = 0; // NEW
		lastX = event.clientX;
		lastY = event.clientY;
		event.currentTarget.setPointerCapture(event.pointerId);
	}

	function onpointermove(event) {
		const box = event.currentTarget.getBoundingClientRect();
		pointer = {
			x: ((event.clientX - box.left) / box.width) * 2 - 1,
			y: -((event.clientY - box.top) / box.height) * 2 + 1
		};

		if (!isDragging) return;

		const dx = event.clientX - lastX;
		const dy = event.clientY - lastY;

		dragY += dx * sensitivity;
		dragX += dy * sensitivity;
		dragX = Math.max(-1, Math.min(1, dragX));

		dragDistance += Math.abs(dx) + Math.abs(dy); // NEW

		lastX = event.clientX;
		lastY = event.clientY;
	}

	function onpointerup() {
		// NEW: barely moved? Then it was a click, not a drag
		if (isDragging && dragDistance < 5) {
			scene.explode();
		}
		isDragging = false;
	}

	// NEW: separate from pointerup. A cancelled gesture should never explode.
	function onpointercancel() {
		isDragging = false;
	}

	function onpointerleave() {
		pointer = null;
	}
</script>

<svelte:head>
	<title>Creative Coding Spike 1 | Isaac</title>
</svelte:head>


<div
	class="scene"
	{onpointerdown}
	{onpointermove}
	{onpointerup}
	{onpointercancel}
	{onpointerleave}
>
	<Canvas>
		<Scene bind:this={scene} {dragX} {dragY} {pointer} />
	</Canvas>
</div>

<!-- NEW: keyboard and screen reader users can't click the canvas, so give them a real button -->
<button type="button" onclick={() => scene.explode()}>Explode the globe</button>

<style>
	.scene {
		height: 100vh;
		cursor: grab;
		touch-action: pan-y;
		background: radial-gradient(
			circle,
			var(--color-accent-darkest),
			var(--color-brand-darkest) 50%
		);
	}

	.scene:active {
		cursor: grabbing;
	}
</style>