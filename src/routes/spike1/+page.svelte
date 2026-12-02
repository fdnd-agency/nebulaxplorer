<script>
	import { Canvas } from '@threlte/core';
	import Scene from './Scene.svelte';
</script>

<svelte:head>
	<title>Creative Coding Spike 1 | Isaac</title>
</svelte:head>

<div class="scene">
	<Canvas>
		<Scene />
	</Canvas>
</div>
<style>
.scene {
		height: 80vh;
	}
</style>