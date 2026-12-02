<script>
	import { T, useTask } from '@threlte/core';
	import * as THREE from 'three';
	import gsap from 'gsap'; // NEW

	let { dragX = 0, dragY = 0, pointer = null } = $props();

	// --- Build the particle positions: dots along vertical lines (meridians), like a globe ---
	const meridians = 75; // how many vertical lines around the globe
	const pointsPerMeridian = 80; // how many dots on each line, from bottom to top
	const count = meridians * pointsPerMeridian;
	const positions = new Float32Array(count * 3);

	let i = 0;

	for (let m = 0; m < meridians; m++) {
		const longitude = (m / meridians) * Math.PI * 2; // around: 0 → 360°

		for (let p = 0; p < pointsPerMeridian; p++) {
			const latitude = ((p + 0.5) / pointsPerMeridian) * Math.PI - Math.PI / 2; // up: -90° → 90°

			positions[i * 3] = Math.cos(latitude) * Math.cos(longitude); // x
			positions[i * 3 + 1] = Math.sin(latitude); // y
			positions[i * 3 + 2] = Math.cos(latitude) * Math.sin(longitude); // z
			i++;
		}
	}

	const original = positions.slice();

	// NEW: a random "exploded" position for every particle
	const scattered = new Float32Array(count * 3);

	for (let i = 0; i < count * 3; i += 3) {
		const distance = 1.5 + Math.random() * 2; // how far out this particle flies
		scattered[i] = original[i] * distance + (Math.random() - 0.5);
		scattered[i + 1] = original[i + 1] * distance + (Math.random() - 0.5);
		scattered[i + 2] = original[i + 2] * distance + (Math.random() - 0.5);
	}

	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

	// --- Background stars: random spots 15–40 units away in every direction ---
	const starCount = 10000;
	const starPositions = new Float32Array(starCount * 3);
	const direction = new THREE.Vector3();

	for (let i = 0; i < starCount; i++) {
		direction.randomDirection().multiplyScalar(15 + Math.random() * 25);
		starPositions[i * 3] = direction.x;
		starPositions[i * 3 + 1] = direction.y;
		starPositions[i * 3 + 2] = direction.z;
	}

	const starGeometry = new THREE.BufferGeometry();
	starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

	// --- References to Three.js objects ---
	let camera = $state();
	let points = $state();

	// --- Cursor interaction settings ---
	const reach = 0.5;
	const strength = 1;

	const raycaster = new THREE.Raycaster();
	const globeShape = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1);
	const hit = new THREE.Vector3();

	// --- NEW: Explosion (GSAP animates explosion.amount, useTask uses it) ---
	const explosion = { amount: 0 }; // 0 = sphere, 1 = fully exploded
	let timeline;

	export function explode() {
		if (timeline?.isActive()) return; // ignore clicks while it's already playing

		timeline = gsap.timeline();
		timeline.to(explosion, { amount: 1, duration: 1.2, ease: 'power3.out' });
		timeline.to(explosion, { amount: 0, duration: 1.6, ease: 'power2.inOut', delay: 0.5 });
	}

	// --- Rotation ---
	const speed = 0.1;
	let rotationY = $state(0);

	useTask((delta) => {
		rotationY += delta * speed;

		// 1. Find where the cursor hits the globe
		let hasHit = false;

		if (pointer && camera && points) {
			raycaster.setFromCamera(pointer, camera);

			if (raycaster.ray.intersectSphere(globeShape, hit)) {
				points.updateMatrixWorld();
				points.worldToLocal(hit);
				hasHit = true;
			}
		}

		// 2. Move every particle a step towards where it should be
		const amount = explosion.amount; // NEW

		for (let i = 0; i < count; i++) {
			const ox = original[i * 3];
			const oy = original[i * 3 + 1];
			const oz = original[i * 3 + 2];

			let scale = 1;

			if (hasHit) {
				const distance = Math.hypot(ox - hit.x, oy - hit.y, oz - hit.z);
				if (distance < reach) {
					scale = 1 + strength * (1 - distance / reach);
				}
			}

			// NEW: blend between "sphere (with cursor bump)" and "scattered"
			const tx = ox * scale + (scattered[i * 3] - ox * scale) * amount;
			const ty = oy * scale + (scattered[i * 3 + 1] - oy * scale) * amount;
			const tz = oz * scale + (scattered[i * 3 + 2] - oz * scale) * amount;

			positions[i * 3] += (tx - positions[i * 3]) * 0.1;
			positions[i * 3 + 1] += (ty - positions[i * 3 + 1]) * 0.1;
			positions[i * 3 + 2] += (tz - positions[i * 3 + 2]) * 0.1;
		}

		geometry.attributes.position.needsUpdate = true;
	});
</script>

<T.PerspectiveCamera makeDefault position={[0, 0, 3]} bind:ref={camera} />

<!-- Stars: size in pixels, turning at 10% of the globe's speed -->
<T.Points rotation.y={rotationY * 0.1}>
	<T is={starGeometry} />
	<T.PointsMaterial size={1.5} sizeAttenuation={false} color="white" />
</T.Points>

<!-- Globe: hsl value of --color-accent-dark from stylesheet.css -->
<T.Points bind:ref={points} rotation.x={dragX} rotation.y={rotationY + dragY}>
	<T is={geometry} />
	<T.PointsMaterial size={0.02} color="hsl(13, 82%, 46%)" />
</T.Points>