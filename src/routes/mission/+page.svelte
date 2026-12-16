<script>
	import DefineIcon from '$lib/assets/icons/define-icon.png'
	import DesignIcon from '$lib/assets/icons/design-icon.png'
	import BuildIcon from '$lib/assets/icons/build-icon.png'
	import LaunchIcon from '$lib/assets/icons/launch-icon.png'
</script>

<svelte:head>
	<title>Mission - NebulaXPlorer</title>
</svelte:head>

<section>
	<div class="introduction">
		<h2>From concept to discoveries</h2>
		<p>
			Developing a space mission takes more than building a satellite. It
			requires a clear scientific vision, careful engineering, reliable
			ground operations, and a dedicated team to turn data from space into
			new discoveries. NEBULA-Xplorer follows six key steps, guiding the
			mission from its initial concept to scientific exploration and
			discovery.
		</p>
	</div>

	<div class="cards">
		<article>
			<div class="count"><span>01/06</span></div>
			<div class="card-content">
				<div>
					<img src={DefineIcon} alt="" />
					<h3>DEFINE - Establish the Mission Vision</h3>
				</div>

				<p>
					Every successful mission starts with a clear purpose. In
					this first phase, we define the scientific objectives of
					NEBULA-Xplorer, identify the questions we aim to answer, and
					translate our vision into concrete mission requirements.
					<br />
					<br />We establish the mission's scope, identify the key
					challenges, and define the requirements for the satellite,
					ground segment, and scientific operations. By aligning
					science goals with technical capabilities and available
					resources, we build a solid foundation for the entire
					mission.
					<br />
					<br />
					<strong>Our focus:</strong> Defining what we want to discover
					and what it will take to get there.
				</p>
			</div>
		</article>

		<article>
			<div class="count"><span>02/06</span></div>
			<div class="card-content">
				<div>
					<img src={DesignIcon} alt="" />
					<h3>DESIGN - Engineer the Mission</h3>
				</div>

				<p>
					With the objectives established, we transform the mission
					concept into a detailed design. This phase brings together
					the satellite, ground infrastructure, and scientific
					planning into one integrated system.
					<br />
					<br />
					We develop the satellite architecture, select suitable technologies
					for the instrument, and design the subsystems needed to support
					the mission. In parallel, we plan the ground segment, including
					communication links, mission control infrastructure, and data
					processing workflows. Scientific requirements guide these decisions
					to ensure that the mission will deliver meaningful and usable
					data.
					<br />
					<br />
					<strong>Our focus:</strong> Designing a satellite, ground segment,
					and science system that work together seamlessly.
				</p>
			</div>
		</article>

		<article>
			<div class="count"><span>03/06</span></div>
			<div class="card-content">
				<div>
					<img src={BuildIcon} alt="" />
					<h3>BUILD & TEST - Turn Design into Reality</h3>
				</div>

				<p>
					Once the design is ready, we begin building and integrating
					the mission's components. The satellite hardware, onboard
					software, ground systems, and scientific data pipelines are
					developed and brought together.
					<br />
					<br />
					Rigorous testing verifies that each component performs as expected
					and that the complete system works reliably. We evaluate the satellite's
					functionality, validate communication and command procedures,
					test ground operations, and verify that scientific data can be
					received, processed, and analysed. Environmental and system-level
					testing help demonstrate that the spacecraft is ready for the
					challenges of launch and operation in space.
					<br />
					<br />
					<strong>Our focus:</strong> Building a reliable mission and verifying
					its readiness for flight and scientific operations.
				</p>
			</div>
		</article>

		<article>
			<div class="count"><span>04/06</span></div>
			<div class="card-content">
				<div>
					<img src={LaunchIcon} alt="" />
					<h3>LAUNCH — Begin the Journey into Space</h3>
				</div>

				<p>
					Launch marks the transition from development to the
					operational mission. After final readiness reviews and
					pre-launch preparations, NEBULA-Xplorer is deployed into
					space, beginning its journey towards achieving its
					scientific objectives.
					<br />
					<br />
					The launch phase includes coordinating launch preparations, verifying
					spacecraft readiness, and establishing the initial connection
					with the satellite after deployment. Once contact is confirmed,
					the team begins commissioning the spacecraft, checking its subsystems,
					and preparing it for routine operations.
					<br />
					<br />
					<strong>Our focus:</strong> Safely deploying NEBULA-Xplorer and
					preparing the satellite for its mission.
				</p>
			</div>
		</article>
	</div>
</section>

<style>
	.introduction {
		margin-bottom: var(--spacing-xl);
	}
	.cards {
		article {
			.count {
				background-color: var(--color-accent-mid);
				padding: var(--spacing-xs) var(--spacing-md);

				span {
					color: var(--color-brand-darkest);
					font-size: var(--font-size-body-sm);
					font-family: var(--font-heading);
					font-weight: 600;
				}
			}

			.card-content {
				padding: var(--spacing-lg);
				background-color: var(--color-brand-darker);
				display: flex;
				flex-direction: column;
				gap: var(--spacing-md);

				@media (min-width: 1024px) {
					flex-direction: row;
					justify-content: space-between;
				}

				div {
					display: flex;
					flex-direction: row;
					align-items: center;
					gap: var(--spacing-md);

					img {
						width: 75px;
						height: 100%;
						object-fit: contain;
					}
				}
			}
		}
	}
</style>
