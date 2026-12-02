<script>
	import { T, useTask } from '@threlte/core';
	import * as THREE from 'three';

    	let { dragX = 0, dragY = 0 } = $props(); // NEW


	// --- Build the particle positions (same as step 2) ---
	const count = 1000;
	const positions = new Float32Array(count * 3);
	const goldenAngle = Math.PI * (3 - Math.sqrt(5));

	for (let i = 0; i < count; i++) {
		const y = 1 - (i / (count - 1)) * 2;
		const radius = Math.sqrt(1 - y * y);
		const angle = goldenAngle * i;

		positions[i * 3] = Math.cos(angle) * radius;
		positions[i * 3 + 1] = y;
		positions[i * 3 + 2] = Math.sin(angle) * radius;
	}

	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

	// --- Rotation ---
	const speed = 0.3; // radians per second
	let rotationY = $state(0);

	useTask((delta) => {
		rotationY += delta * speed;
	});
</script>

<T.PerspectiveCamera makeDefault position={[0, 0, 5]} />

<T.Points rotation.x={dragX} rotation.y={rotationY + dragY}>
	<T is={geometry} />
	<T.PointsMaterial size={0.03} color="royalblue" />
</T.Points>