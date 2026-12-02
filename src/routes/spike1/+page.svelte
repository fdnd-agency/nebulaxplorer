<script>
	import { Canvas } from '@threlte/core';
	import Scene from './Scene.svelte';

	const sensitivity = 0.001; // radians per pixel dragged

	let dragX = $state(0); // tilt (up/down)
	let dragY = $state(0); // spin (left/right)
	let pointer = $state(null); // NEW: cursor position from -1 to 1, or null when outside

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
		// NEW: convert pixels to the -1...1 range the Raycaster needs
		const box = event.currentTarget.getBoundingClientRect();
		pointer = {
			x: ((event.clientX - box.left) / box.width) * 2 - 1,
			y: -((event.clientY - box.top) / box.height) * 2 + 1
		};

		if (!isDragging) return;

		dragY += (event.clientX - lastX) * sensitivity;
		dragX += (event.clientY - lastY) * sensitivity;
		dragX = Math.max(-1, Math.min(1, dragX));

		lastX = event.clientX;
		lastY = event.clientY;
	}

	function onpointerup() {
		isDragging = false;
	}

	// NEW: cursor left the box, so particles go back to normal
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
	{onpointerleave}
	onpointercancel={onpointerup}
>
	<Canvas>
		<Scene {dragX} {dragY} {pointer} />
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