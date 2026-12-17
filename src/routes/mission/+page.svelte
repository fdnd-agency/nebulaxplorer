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
	import { Paragraph } from '$lib/components/atoms'
	import { FeaturedHalf } from '$lib/components/organisms'
	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'
	import { WheelSection } from '$lib/components/organisms'
	import { coreValues } from '$lib/data/coreValues'
	import { FactShowcase } from '$lib/components/organisms'
	import xrayReverberation from '$lib/assets/images/x-ray-reverberation.jpg?enhanced'

	const keyFacts = [
		{ term: 'What is it?', description: 'Scientific X-ray observatory' },
		{
			term: 'Where is this done?',
			description: 'Fully developed in the Netherlands',
		},
		{
			term: 'When will this happen?',
			description:
				'Development is on its way. We expect launch to be around 2032 – 2034',
		},
		{
			term: 'Who is doing this?',
			description:
				'Students of Dutch educational institutions, Dutch industry and SRON',
		},
		{
			term: 'Why do we do this?',
			description:
				'To investigate time dependent, high-energy phenomena in the Universe, and to help students with assignments on a real space mission',
		},
		{
			term: 'What will it deliver?',
			description:
				'Scientific observation, and discoveries on the hot Universe. A new generation of scientists, engineers and technicians',
		},
	]
	import { TilesSection } from '$lib/components/organisms'
	import { Paragraph, TextAccent, TextQuote } from '$lib/components/atoms'
	import { pillars } from '$lib/data/pillars'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
	<meta
		name="description"
		content="The six core values behind NEBULA-Xplorer: collaboration, inclusion, diversity, ambition, resilience and curiosity."
	/>
</svelte:head>



<TilesSection heading="A mission built on three pillars" tiles={pillars}>
	<Paragraph>
		NEBULA-Xplorer is the Netherlands Educational Satellite for Exploration
		of Binary Linked Astrophysics. Our motto is
		<TextAccent>"ad astra ingenio iuventutis"</TextAccent>
		which stands for
		<TextAccent>"to the stars by the genius of youth"</TextAccent>. This is
		largely reflected in our mission, which stands on the following three
		pillars:
	</Paragraph>
</TilesSection>

<FactShowcase title="Key facts" items={keyFacts} image={xrayReverberation} />

<WheelSection title="Six core values" items={coreValues} label="Core values">
	<Paragraph>
		Our core values are at the heart of NEBULA-Xplorer. They guide not only
		the development of our space observatory, but also the growth and
		development of every student contributing to the mission.
	</Paragraph>
	<Paragraph>
		We believe that great achievements in space science and engineering are
		built on collaboration, curiosity, and a shared ambition to explore the
		unknown. By bringing together people from diverse backgrounds and
		disciplines, we foster an inclusive environment where different
		perspectives are valued, ideas are shared, and everyone has the
		opportunity to contribute and grow.
	</Paragraph>
	<Paragraph>
		Through teamwork, resilience, and a commitment to continuous learning,
		we strive to create a supportive community that empowers students to
		take on real-world challenges and turn ambitious ideas into reality.
		Together, we are building more than an observatory: we are shaping the
		next generation of scientists, engineers, and explorers.
	</Paragraph>
</WheelSection>

<FeaturedHalf
	title="One Mission. Six Steps. Endless Possibilities."
	image={xrayReverberation}
	alt="Simulation of a black hole"
>
	<Paragraph>
		From defining the scientific vision to uncovering new insights, every
		phase of NEBULA-Xplorer contributes to a shared goal: making scientific
		exploration possible through the seamless integration of satellite
		technology, ground operations, and science.
	</Paragraph>
	<Paragraph>
		Define. Design. Build & Test. Launch. Operate. Discover.
	</Paragraph>
	<Paragraph>
		<strong>Our focus:</strong> Turn an into a mission—and a mission into discovery.
	</Paragraph>
</FeaturedHalf>

<CardSection title="From concept to discoveries" {intro} cards={steps} />
