<script>
	import { T, useTask } from '@threlte/core';
	import * as THREE from 'three';

	let { dragX = 0, dragY = 0, pointer = null } = $props();


	// --- Build the particle positions (same as step 2) ---
	const count = 2500;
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

    	const original = positions.slice(); // a copy of the perfect sphere that we never change

	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    	// --- References to Three.js objects (filled in by bind:ref) ---
	let camera = $state();
	let points = $state();

	// --- Cursor interaction settings ---
	const reach = 0.5; // how far from the cursor particles are affected
	const strength = 0.7; // how far they get pushed out (0.3 = 30%)

	const raycaster = new THREE.Raycaster();
	const globeShape = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1);
	const hit = new THREE.Vector3();

	// --- Rotation ---
	const speed = 0.3; // radians per second
	let rotationY = $state(0);

	useTask((delta) => {
		rotationY += delta * speed;

		// 1. Find where the cursor's "laser" hits the globe
		let hasHit = false;

		if (pointer && camera && points) {
			raycaster.setFromCamera(pointer, camera);

			if (raycaster.ray.intersectSphere(globeShape, hit)) {
				points.updateMatrixWorld(); // make sure the globe's latest rotation is used
				points.worldToLocal(hit); // world space → globe's own space
				hasHit = true;
			}
		}

		// 2. Move every particle a step towards where it should be
		for (let i = 0; i < count; i++) {
			const ox = original[i * 3];
			const oy = original[i * 3 + 1];
			const oz = original[i * 3 + 2];

			let scale = 1; // 1 = stay on the sphere

			if (hasHit) {
				const distance = Math.hypot(ox - hit.x, oy - hit.y, oz - hit.z);
				if (distance < reach) {
					scale = 1 + strength * (1 - distance / reach); // closer = pushed further
				}
			}

			positions[i * 3] += (ox * scale - positions[i * 3]) * 0.1;
			positions[i * 3 + 1] += (oy * scale - positions[i * 3 + 1]) * 0.1;
			positions[i * 3 + 2] += (oz * scale - positions[i * 3 + 2]) * 0.1;
		}

		// 3. Tell Three.js to send the new positions to the GPU
		geometry.attributes.position.needsUpdate = true;
	});
</script>

<T.PerspectiveCamera makeDefault position={[0, 0, 4]} bind:ref={camera} />

<T.Points bind:ref={points} rotation.x={dragX} rotation.y={rotationY + dragY}>
	<T is={geometry} />
	<T.PointsMaterial size={0.03} color="royalblue" />
</T.Points>