<script>
	import { CardSection } from '$lib/components/organisms'

	import DefineIcon from '$lib/assets/icons/define-icon.png?enhanced'
	import DesignIcon from '$lib/assets/icons/design-icon.png?enhanced'
	import BuildIcon from '$lib/assets/icons/build-icon.png?enhanced'
	import LaunchIcon from '$lib/assets/icons/launch-icon.png?enhanced'
	import OperateIcon from '$lib/assets/icons/operate-icon.png?enhanced'
	import DiscoverIcon from '$lib/assets/icons/discover-icon.png?enhanced'

	const intro = `Developing a space mission takes more than building a satellite. It requires a clear scientific vision, careful engineering, reliable ground operations, and a dedicated team to turn data from space into new discoveries. NEBULA-Xplorer follows six key steps, guiding the mission from its initial concept to scientific exploration and discovery.`

	const steps = [
		{
			icon: DefineIcon,
			title: 'DEFINE — Establish the Mission Vision',
			paragraphs: [
				`Every successful mission starts with a clear purpose. In this first phase, we define the scientific objectives of NEBULA-Xplorer, identify the questions we aim to answer, and translate our vision into concrete mission requirements.`,
				`We establish the mission's scope, identify the key challenges, and define the requirements for the satellite, ground segment, and scientific operations. By aligning science goals with technical capabilities and available resources, we build a solid foundation for the entire mission.`,
			],
			focus: `Defining what we want to discover and what it will take to get there.`,
		},
		{
			icon: DesignIcon,
			title: 'DESIGN — Engineer the Mission',
			paragraphs: [
				`With the objectives established, we transform the mission concept into a detailed design. This phase brings together the satellite, ground infrastructure, and scientific planning into one integrated system.`,
				`We develop the satellite architecture, select suitable technologies for the instrument, and design the subsystems needed to support the mission. In parallel, we plan the ground segment, including communication links, mission control infrastructure, and data processing workflows. Scientific requirements guide these decisions to ensure that the mission will deliver meaningful and usable data.`,
			],
			focus: `Designing a satellite, ground segment, and science system that work together seamlessly.`,
		},
		{
			icon: BuildIcon,
			title: 'BUILD & TEST — Turn Design into Reality',
			paragraphs: [
				`Once the design is ready, we begin building and integrating the mission's components. The satellite hardware, onboard software, ground systems, and scientific data pipelines are developed and brought together.`,
				`Rigorous testing verifies that each component performs as expected and that the complete system works reliably. We evaluate the satellite's functionality, validate communication and command procedures, test ground operations, and verify that scientific data can be received, processed, and analysed. Environmental and system-level testing help demonstrate that the spacecraft is ready for the challenges of launch and operation in space.`,
			],
			focus: `Building a reliable mission and verifying its readiness for flight and scientific operations.`,
		},
		{
			icon: LaunchIcon,
			title: 'LAUNCH — Begin the Journey into Space',
			paragraphs: [
				`Launch marks the transition from development to the operational mission. After final readiness reviews and pre-launch preparations, NEBULA-Xplorer is deployed into space, beginning its journey towards achieving its scientific objectives.`,
				`The launch phase includes coordinating launch preparations, verifying spacecraft readiness, and establishing the initial connection with the satellite after deployment. Once contact is confirmed, the team begins commissioning the spacecraft, checking its subsystems, and preparing it for routine operations.`,
			],
			focus: `Safely deploying NEBULA-Xplorer and preparing the satellite for its mission.`,
		},
		{
			icon: OperateIcon,
			title: 'OPERATE — Keep the Mission Running',
			paragraphs: [
				`Once the satellite is in space, the focus shifts to reliable operations and the continuous delivery of scientific data. The mission operations team monitors the spacecraft, manages communications, sends commands, and ensures that the satellite continues to function as intended.`,
				`Ground operations coordinate spacecraft health monitoring, scheduling, telemetry analysis, and data reception. Meanwhile, the science team oversees observations, monitors data quality, and manages the flow of scientific information from the satellite to researchers. Close coordination between spacecraft operations and science activities helps maximise mission performance and scientific return.`,
			],
			focus: `Maintaining spacecraft health, coordinating ground operations, and delivering high-quality scientific data.`,
		},
		{
			icon: DiscoverIcon,
			title: 'DISCOVER — Turn Data into Scientific Insight',
			paragraphs: [
				`The ultimate goal of NEBULA-Xplorer is to transform observations into discoveries. Data collected by the satellite is received on the ground, processed, calibrated, and analysed to extract meaningful scientific information.`,
				`The science team studies the results, evaluates them against the mission's objectives, and investigates new patterns, signals, and phenomena. As the mission progresses, these findings can lead to new questions, improved scientific models, and opportunities for further exploration. By making its results accessible to the wider scientific community, NEBULA-Xplorer aims to extend the impact of the mission beyond the spacecraft itself.`,
			],
			focus: `Transforming space-based observations into knowledge, insight, and scientific discovery.`,
		},
	]
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

<CardSection title="From concept to discoveries" {intro} cards={steps} />
