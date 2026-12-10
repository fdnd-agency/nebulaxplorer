<script>
	import { WheelSection } from '$lib/components/organisms'
	import { coreValues } from '$lib/data/coreValues'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

<WheelSection title="Six core values" items={coreValues} label="Core values">
	<p>
		Our core values are at the heart of NEBULA-Xplorer. They guide not only
		the development of our space observatory, but also the growth and
		development of every student contributing to the mission.
		<br />
		<br />
		We believe that great achievements in space science and engineering are built
		on collaboration, curiosity, and a shared ambition to explore the unknown.
		By bringing together people from diverse backgrounds and disciplines, we foster
		an inclusive environment where different perspectives are valued, ideas are
		shared, and everyone has the opportunity to contribute and grow.
		<br />
		<br />
		Through teamwork, resilience, and a commitment to continuous learning, we
		strive to create a supportive community that empowers students to take on
		real-world challenges and turn ambitious ideas into reality. Together, we
		are building more than an observatory: we are shaping the next generation
		of scientists, engineers, and explorers.
	</p>
</WheelSection>
