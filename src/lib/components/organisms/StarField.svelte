<script>
	import { T } from '@threlte/core'
	import { OrbitControls, Stars } from '@threlte/extras'

	let {
		count = 5000,
		radius = 100,
		depth = 50,
		factor = 4,
		saturation = 0,
		fade = true,
		speed = 1,
	} = $props()
</script>

<Stars 
    {count} 
    {radius} 
    {depth} 
    {factor} 
    {saturation} 
    {fade} 
    {speed} 
/>

<T.PerspectiveCamera
	makeDefault
	position.y={15}
	position.x={1}
	position.z={5}
	fov={20}
>
	<OrbitControls
		enableDamping
		enablePan={false}
		enableZoom={false}
		autoRotate
		autoRotateSpeed={0.05}
	/>
</T.PerspectiveCamera>
