<script>
	import { Canvas, T } from '@threlte/core';
	import * as THREE from 'three';

	const count = 1000;
	const positions = new Float32Array(count * 3);
	const goldenAngle = Math.PI * (3 - Math.sqrt(5));

	for (let i = 0; i < count; i++) {
		const y = 1 - (i / (count - 1)) * 2; // from 1 (top) down to -1 (bottom)
		const radius = Math.sqrt(1 - y * y); // radius of the circle at this height
		const angle = goldenAngle * i; // spin a bit further each particle

		positions[i * 3] = Math.cos(angle) * radius; // x
		positions[i * 3 + 1] = y; // y
		positions[i * 3 + 2] = Math.sin(angle) * radius; // z
	}

	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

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