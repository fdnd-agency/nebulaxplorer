<script>
	import { T } from '@threlte/core'
	import { OrbitControls, Stars } from '@threlte/extras'

	let {
		count,
		radius,
		depth,
		factor,
		saturation,
		fade,
		speed,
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
