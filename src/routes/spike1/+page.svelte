<script>
	import { Canvas } from '@threlte/core';
	import Scene from './Scene.svelte';


	
	const sensitivity = 0.001; // radians per pixel dragged

	let dragX = $state(0); // tilt (up/down)
	let dragY = $state(0); // spin (left/right)

	let isDragging = false;
	let lastX = 0;
	let lastY = 0;

	function onpointerdown(event) {
		isDragging = true;
		lastX = event.clientX;
		lastY = event.clientY;
		event.currentTarget.setPointerCapture(event.pointerId);
	}

	function onpointermove(event) {
		if (!isDragging) return;

		dragY += (event.clientX - lastX) * sensitivity;
		dragX += (event.clientY - lastY) * sensitivity;

		// Don't let the globe tip over the top or bottom (≈ 57° either way)
		dragX = Math.max(-1, Math.min(1, dragX));

		lastX = event.clientX;
		lastY = event.clientY;
	}

	function onpointerup() {
		isDragging = false;
	}
</script>

<svelte:head>
	<title>Creative Coding Spike 1 | Isaac</title>
</svelte:head>

<div class="scene" {onpointerdown} {onpointermove} {onpointerup} onpointercancel={onpointerup} >
<Canvas>
		<Scene {dragX} {dragY} />
	</Canvas>
</div>
<style>
.scene {
		height: 80vh;
		cursor: grab;
		touch-action: pan-y;
	}

	.scene:active {
		cursor: grabbing;
	}
</style>