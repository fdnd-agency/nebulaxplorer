<script>
	import { Canvas, T } from '@threlte/core';
	import * as THREE from 'three';

	const count = 1000;
	const positions = new Float32Array(count * 3);
	const goldenAngle = Math.PI * (3 - Math.sqrt(5));

</script>

<svelte:head>
	<title>Creative Coding Spike 1 | Isaac</title>
</svelte:head>

<div class="scene">
	<Canvas>
		<T.PerspectiveCamera makeDefault position={[0, 0, 4]} />
		
		<T.Points>
			<T is={geometry} />
			<T.PointsMaterial size={0.03} color="royalblue" />
		</T.Points>
	</Canvas>
</div>

<style>
.scene {
		height: 80vh;
	}
</style>