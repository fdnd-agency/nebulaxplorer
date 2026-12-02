<script>
	import { Canvas, T } from '@threlte/core';
</script>

<svelte:head>
	<title>Creative Coding Spike 1 | Isaac</title>
</svelte:head>

<div class="scene">
	<Canvas>
		<!-- The camera: our viewpoint, stepped back 5 units toward us -->
		<T.PerspectiveCamera makeDefault position={[0, 0, 4]} />

		<!-- The sphere: geometry (shape) + material (skin) -->
		<T.Mesh position={[0, 0, 0]}>
			<T.SphereGeometry args={[1, 32, 32]} />
			<T.MeshNormalMaterial />
		</T.Mesh>
	</Canvas>
</div>

<style>
.scene {
		height: 80vh;
	}
</style>