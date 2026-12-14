<script>
	import Image from '$lib/components/atoms/Image.svelte'
	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

<section class="featured-half" aria-labelledby="one-mission">
	<div class="content">
		<h2 id="one-mission">One Mission. Six Steps. Endless Possibilities.</h2>
		<p>
			From defining the scientific vision to uncovering new insights,
			every phase of NEBULA-Xplorer contributes to a shared goal: making
			scientific exploration possible through the seamless integration of
			satellite technology, ground operations, and science.
			<br />
			<br />
			Define. Design. Build & Test. Launch. Operate. Discovver.
			<br />
			<br />
			<strong>Our focus:</strong> Turn an into a mission—and a mission into
			discovery.
		</p>
	</div>
	<div class="visual">
		<Image
			src={xrayReverberation}
			rounded={false}
			sizes="(min-width: 48rem) 50vw, 100vw"
		/>
	</div>
</section>

<style>
</style>
