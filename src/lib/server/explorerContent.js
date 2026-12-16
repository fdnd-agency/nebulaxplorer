import { componentViews } from './componentViews.js'

export const explorerContent = {
	id: 'satellite',
	scene: 'satellite',
	shortLabel: {
		en: 'Satellite',
		nl: 'Satelliet',
	},
	kicker: {
		en: 'Spacecraft',
		nl: 'Ruimtevaartuig',
	},
	title: {
		en: 'NEBULA Xplorer satellite',
		nl: 'NEBULA Xplorer-satelliet',
	},
	lead: {
		en: 'Explore the NEBULA Xplorer satellite in 3D. Rotate the spacecraft, zoom in, and select a component to discover where it is located and what it does.',
		nl: 'Verken de NEBULA Xplorer-satelliet in 3D. Draai het ruimtevaartuig, zoom in en selecteer een onderdeel om te ontdekken waar het zich bevindt en wat het doet.',
		// Shown when there is no 3D model to rotate or select in: what the
		// spacecraft is, in one plain sentence (from the mission text and the
		// X-ray instrument)
		withoutScript: {
			en: 'NEBULA Xplorer is a student-driven satellite mission with an X-ray instrument on board.',
			nl: 'NEBULA Xplorer is een studentenmissie: een satelliet met een röntgeninstrument aan boord.',
		},
	},
	// Without JavaScript: a slow, looping sway rendered from the 3D model,
	// starting on the still (scripts/render-stills.mjs). Phones get an
	// upright composition with both panel tips in frame.
	hero: {
		still: '/media/hero/satellite',
		animation: '/media/hero/satellite-turn.avif',
		width: 1080,
		height: 1080,
		tall: {
			still: '/media/hero/satellite-tall',
			animation: '/media/hero/satellite-tall-turn.avif',
			width: 900,
			height: 1200,
		},
		alt: {
			en: 'Rendering of the NEBULA Xplorer satellite from the CAD model: a box-shaped spacecraft with two deployed solar panels and the X-ray instrument apertures on its front.',
			nl: 'Weergave van de NEBULA Xplorer-satelliet uit het CAD-model: een kastvormig ruimtevaartuig met twee uitgeklapte zonnepanelen en de openingen van het röntgeninstrument aan de voorkant.',
		},
	},
	staticNote: {
		en: 'The interactive 3D model needs JavaScript. All satellite information is on this page.',
		nl: 'Het interactieve 3D-model heeft JavaScript nodig. Alle informatie over de satelliet staat op deze pagina.',
	},
	// {count} is the number of main components
	exploreComponents: {
		en: 'Explore {count} components',
		nl: 'Verken {count} onderdelen',
	},
	componentsLabel: {
		en: 'Components',
		nl: 'Onderdelen',
	},
	children: [
		{
			id: 'spacecraft',
			scene: 'satellite',
			title: { en: 'Satellite', nl: 'Satellite' },
			slug: 'satellite',
			blocks: [
				{
					kind: 'about',
					paragraphs: [
						{
							en: 'The NEBULA-Xplorer mission is based on an extremely compact X-ray telescope, designed to deliver scientific observations within the constraints of a small satellite platform. The telescope features specialised, double-reflection thin-foil X-ray mirrors, combined with commercially available silicon drift detectors (SDDs). This configuration provides an effective approach to detecting and characterising X-ray emissions from energetic astronomical sources, while keeping the instrument compact, lightweight and suitable for integration into a small satellite.',
							nl: 'The NEBULA-Xplorer mission is based on an extremely compact X-ray telescope, designed to deliver scientific observations within the constraints of a small satellite platform. The telescope features specialised, double-reflection thin-foil X-ray mirrors, combined with commercially available silicon drift detectors (SDDs). This configuration provides an effective approach to detecting and characterising X-ray emissions from energetic astronomical sources, while keeping the instrument compact, lightweight and suitable for integration into a small satellite.',
						},
					],
				},
			],
			children: [
				{
					id: 'structure',
					aliases: [
						'frame',
						'lv-adaptor',
						'sun-shields',
						'sandwich-panels',
						'shutter',
					],
					scene: 'satellite',
					title: { en: 'Structure', nl: 'Structure' },
					slug: 'structure',
					blocks: [
						{
							kind: 'about',
							paragraphs: [
								{
									en: 'The satellite structure will consist of a skeleton frame clad with sandwich panels, each comprising a honeycomb core bonded between two CFRP (carbon-fiber-reinforced polymer) face sheets. This design will result in a low-mass satellite while providing sufficient structural stiffness to withstand all launch loads.',
									nl: 'The satellite structure will consist of a skeleton frame clad with sandwich panels, each comprising a honeycomb core bonded between two CFRP (carbon-fiber-reinforced polymer) face sheets. This design will result in a low-mass satellite while providing sufficient structural stiffness to withstand all launch loads.',
								},
							],
						},
						{
							kind: 'parts',
							parts: [
								{
									name: { en: 'Frame', nl: 'Frame' },
									suppliers: [
										'SRON',
										'Leidse instrumentmakers School',
										'West-End',
									],
								},
								{
									name: {
										en: 'LV adaptor',
										nl: 'LV adaptor',
									},
									suppliers: [
										'SRON',
										'Leidse instrumentmakers School',
										'West-End',
									],
								},
								{
									name: {
										en: 'Sun shields',
										nl: 'Sun shields',
									},
									suppliers: [
										'SRON',
										'Leidse instrumentmakers School',
										'West-End',
									],
								},
								{
									name: {
										en: 'Sandwich panels',
										nl: 'Sandwich panels',
									},
									suppliers: ['Airborne (NL)'],
								},
								{
									name: { en: 'Shutter', nl: 'Shutter' },
									underInvestigation: true,
								},
							],
						},
					],
					children: [],
				},
				{
					id: 'bus',
					scene: 'satellite',
					title: { en: 'Bus', nl: 'Bus' },
					blocks: [],
					children: [
						{
							id: 'power-system',
							aliases: [
								'solar-panel',
								'solar-arrays',
								'solar-drive-mechanism',
								'batteries',
								'power-control-distribution',
							],
							image: {
								name: 'solar-panel',
								alt: {
									en: 'CAD render of one deployed solar panel with its mounting.',
									nl: 'CAD-weergave van een uitgeklapt zonnepaneel met de bevestiging.',
								},
							},
							scene: 'satellite-component',
							title: { en: 'Power system', nl: 'Power system' },
							slug: 'power-system',
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: 'The Electrical Power System (EPS) is one of the most important subsystems of a small satellite. Its main function is to generate, store, regulate, and distribute electrical energy to all onboard components. Solar panels convert sunlight into electrical energy, while rechargeable batteries store energy for operation during eclipses. Power management and distribution units ensure that each subsystem receives the correct voltage and power. A reliable power system is essential for maintaining satellite operations and ensuring a successful mission.',
											nl: 'The Electrical Power System (EPS) is one of the most important subsystems of a small satellite. Its main function is to generate, store, regulate, and distribute electrical energy to all onboard components. Solar panels convert sunlight into electrical energy, while rechargeable batteries store energy for operation during eclipses. Power management and distribution units ensure that each subsystem receives the correct voltage and power. A reliable power system is essential for maintaining satellite operations and ensuring a successful mission.',
										},
									],
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'Solar arrays',
												nl: 'Solar arrays',
											},
											suppliers: [
												'SparkWing – Airbus (NL)',
											],
										},
										{
											name: {
												en: 'Solar drive mechanism',
												nl: 'Solar drive mechanism',
											},
											suppliers: [
												'SARA – Revolv Space (NL)',
											],
										},
										{
											name: {
												en: 'Batteries',
												nl: 'Batteries',
											},
											underInvestigation: true,
										},
										{
											name: {
												en: 'Power control & distribution',
												nl: 'Power control & distribution',
											},
											suppliers: [
												'Supernova Power System – Bradford Space (NL)',
											],
										},
									],
								},
							],
							children: [],
							component: 'solarPanel',
						},
						{
							id: 'command-and-data-handling',
							aliases: ['data-storage', 'onboard-computer'],
							scene: 'satellite',
							title: {
								en: 'Command and data handling',
								nl: 'Command and data handling',
							},
							slug: 'command-and-data-handing',
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: "The Onboard Computer (OBC) is the central processing unit of a small satellite. It is responsible for controlling and coordinating the different subsystems and ensuring that all operations run smoothly. It processes data from onboard sensors, executes commands, manages communication with ground stations, and monitors the satellite's health and performance. The OBC plays a crucial role in autonomous operation, allowing the satellite to perform its mission reliably with minimal human intervention.",
											nl: "The Onboard Computer (OBC) is the central processing unit of a small satellite. It is responsible for controlling and coordinating the different subsystems and ensuring that all operations run smoothly. It processes data from onboard sensors, executes commands, manages communication with ground stations, and monitors the satellite's health and performance. The OBC plays a crucial role in autonomous operation, allowing the satellite to perform its mission reliably with minimal human intervention.",
										},
									],
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'Data storage',
												nl: 'Data storage',
											},
											underInvestigation: true,
										},
										{
											name: {
												en: 'Onboard computer',
												nl: 'Onboard computer',
											},
											suppliers: [
												'Central Data Processing Unit – Technolution (NL)',
												'Z7000-P4 – Space Inventor (Dk)',
											],
										},
									],
								},
							],
							children: [],
						},
						{
							id: 'attitude-and-control',
							aliases: [
								'adcs-computer',
								'reaction-wheels',
								'magnetorquers',
								'inertial-measurement-unit',
								'sun-sensor',
								'star-tracker',
								'star-tracker-module',
								'magnetometer',
								'gnss',
							],
							scene: 'satellite',
							title: {
								en: 'Attitude and control',
								nl: 'Attitude and control',
							},
							slug: 'attitude-and-control',
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: "The Attitude Determination and Control System (ADCS) is a critical subsystem of the NEBULA-Xplorer satellite, responsible for determining and controlling the spacecraft's orientation in orbit. Accurate and stable pointing is required to keep the target astronomical source within the telescope's field of view during scientific observations. The ADCS must therefore provide sufficient pointing accuracy and stability to support the performance of the X-ray instrument, while accommodating the operational constraints of a compact satellite platform. Also, the ADCS system is designed for extremely fast pointing such that the satellite is able to capture sudden outbursts of X-ray binaries.",
											nl: "The Attitude Determination and Control System (ADCS) is a critical subsystem of the NEBULA-Xplorer satellite, responsible for determining and controlling the spacecraft's orientation in orbit. Accurate and stable pointing is required to keep the target astronomical source within the telescope's field of view during scientific observations. The ADCS must therefore provide sufficient pointing accuracy and stability to support the performance of the X-ray instrument, while accommodating the operational constraints of a compact satellite platform. Also, the ADCS system is designed for extremely fast pointing such that the satellite is able to capture sudden outbursts of X-ray binaries.",
										},
									],
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'ADCS computer',
												nl: 'ADCS computer',
											},
											suppliers: [
												'Central Data Processing Unit – Technolution (NL)',
												'OBC-P4 – Space Inventor (Dk)',
											],
										},
										{
											name: {
												en: 'Reaction wheels',
												nl: 'Reaction wheels',
											},
											suppliers: [
												'WHL-P4 – Space Inventor (Dk)',
											],
										},
										{
											name: {
												en: 'Magnetorquers',
												nl: 'Magnetorquers',
											},
											suppliers: [
												'MTQ-800 – AAC Hyperion (NL)',
											],
										},
										{
											name: {
												en: 'Inertial measurement unit',
												nl: 'Inertial measurement unit',
											},
											suppliers: [
												'STIM300 – Safran (NO)',
											],
										},
										{
											name: {
												en: 'Sun sensor',
												nl: 'Sun sensor',
											},
											suppliers: [
												'Coarse Sun Sensor – Bradford Space (NL)',
											],
										},
										{
											name: {
												en: 'Star tracker',
												nl: 'Star tracker',
											},
											suppliers: [
												'T1 – Terma (Dk)',
												'Hydra – Sodern (Fr)',
											],
										},
										{
											name: {
												en: 'Magnetometer',
												nl: 'Magnetometer',
											},
											suppliers: [
												'FGM-A-75 – Zarm Technik (D)',
											],
										},
										{
											name: { en: 'GNSS', nl: 'GNSS' },
											suppliers: [
												'GNSS-701 – AAC SpaceQuest (USA)',
											],
										},
									],
								},
							],
							children: [],
						},
						{
							id: 'communication',
							aliases: [
								'sx-band-transceiver',
								's-band-antenna',
								'x-band-antenna',
							],
							image: {
								name: 's-band-antenna',
								alt: {
									en: 'CAD render of the S-band quad patch antenna and one of the patch antennas.',
									nl: 'CAD-weergave van de S-band quad-patchantenne en een van de patchantennes.',
								},
							},
							scene: 'satellite-component',
							title: { en: 'Communication', nl: 'Communication' },
							slug: 'communication',
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: 'The communication subsystem provides the interface between the satellite and the ground segment, enabling the exchange of telecommands, telemetry and scientific data. It consists of RF transceivers, antennas and associated electronics, interfacing directly with the Onboard Computer (OBC).',
											nl: 'The communication subsystem provides the interface between the satellite and the ground segment, enabling the exchange of telecommands, telemetry and scientific data. It consists of RF transceivers, antennas and associated electronics, interfacing directly with the Onboard Computer (OBC).',
										},
									],
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'SX-band transceiver',
												nl: 'SX-band transceiver',
											},
											suppliers: [
												'SDR-SX-P4 – Space Inventor (DK)',
											],
										},
										{
											name: {
												en: 'S-band antenna',
												nl: 'S-band antenna',
											},
											underInvestigation: true,
										},
										{
											name: {
												en: 'X-band antenna',
												nl: 'X-band antenna',
											},
											suppliers: [
												'XPA – SRON Space Research Organisation Netherlands (NL)',
											],
										},
									],
								},
							],
							children: [],
							component: 'sBandAntenna',
						},
						{
							id: 'thermal-subsystem',
							aliases: [
								'temperature-sensors',
								'heaters',
								'radiator',
							],
							scene: 'satellite',
							title: {
								en: 'Thermal subsystem',
								nl: 'Thermal subsystem',
							},
							slug: 'thermal-subsystem',
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: 'The thermal control subsystem ensures that all satellite components operate within their specified temperature ranges throughout the mission. It manages the heat generated by onboard electronics and the payload, while protecting sensitive components from the extreme temperature variations encountered in space.',
											nl: 'The thermal control subsystem ensures that all satellite components operate within their specified temperature ranges throughout the mission. It manages the heat generated by onboard electronics and the payload, while protecting sensitive components from the extreme temperature variations encountered in space.',
										},
									],
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'Temperature sensors',
												nl: 'Temperature sensors',
											},
											underInvestigation: true,
										},
										{
											name: {
												en: 'Heaters',
												nl: 'Heaters',
											},
											underInvestigation: true,
										},
										{
											name: {
												en: 'Radiator',
												nl: 'Radiator',
											},
											underInvestigation: true,
										},
									],
								},
							],
							children: [],
						},
						{
							id: 'propulsion',
							aliases: [
								'dawn-4u-cubedrive',
								'thrusters',
								'propellant-tank',
							],
							image: {
								name: 'dawn-4u-cubedrive',
								alt: {
									en: 'CAD render of the Dawn 4U CubeDrive propulsion module with its thrusters.',
									nl: 'CAD-weergave van de Dawn 4U CubeDrive-voortstuwingsmodule met de stuwmotoren.',
								},
							},
							scene: 'satellite-component',
							title: { en: 'Propulsion', nl: 'Propulsion' },
							slug: 'propulsion',
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: "The propulsion subsystem provides the means to control and adjust the satellite's orbit and attitude through the generation of thrust. Depending on the mission requirements, it can be used for orbit correction, collision avoidance, momentum management and end-of-life disposal.",
											nl: "The propulsion subsystem provides the means to control and adjust the satellite's orbit and attitude through the generation of thrust. Depending on the mission requirements, it can be used for orbit correction, collision avoidance, momentum management and end-of-life disposal.",
										},
									],
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'Thrusters',
												nl: 'Thrusters',
											},
											suppliers: [
												'SatDrive – Dawn Aerospace (NL)',
											],
										},
										{
											name: {
												en: 'Propellant tank',
												nl: 'Propellant tank',
											},
											suppliers: [
												'SatDrive – Dawn Aerospace (NL)',
											],
										},
									],
								},
							],
							children: [],
							component: 'dawn4UCubeDrive',
						},
					],
				},
				{
					id: 'x-ray-instrument',
					aliases: ['xray-instrument'],
					scene: 'satellite-component',
					title: { en: 'Payload', nl: 'Payload' },
					slug: 'payload',
					blocks: [
						{
							kind: 'about',
							paragraphs: [
								{
									en: 'The Low Energy X-ray Instrument (LEXI) is the payload of our mission. This advanced scientific camera will observe compact, hot objects within our own Milky Way to investigate the dynamic behaviour of X-ray binaries.',
									nl: 'The Low Energy X-ray Instrument (LEXI) is the payload of our mission. This advanced scientific camera will observe compact, hot objects within our own Milky Way to investigate the dynamic behaviour of X-ray binaries.',
								},
							],
						},
					],
					children: [
						{
							id: 'instrument-mounts',
							aliases: ['instrument-support'],
							image: {
								name: 'instrument-mounts',
								alt: {
									en: 'CAD render of the rods, feet and fittings that hold the instrument.',
									nl: 'CAD-weergave van de stangen, voeten en bevestigingsstukken die het instrument dragen.',
								},
							},
							scene: 'instrument-component',
							title: { en: 'Structure', nl: 'Structure' },
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: 'The rods, feet and fittings connect the instrument to its supporting assembly. Select them to see where these mechanical connections sit.',
											nl: 'De stangen, voeten en bevestigingsstukken verbinden het instrument met zijn draagconstructie. Klik om te zien waar deze mechanische verbindingen zitten.',
										},
									],
								},
							],
							children: [],
							component: 'mounts',
						},
						{
							id: 'focal-plane-assembly',
							aliases: [
								'instrument-components',
								'instrument-detectors',
								'instrument-baffles',
								'instrument-calibration',
							],
							image: {
								name: 'instrument-detectors',
								alt: {
									en: 'CAD render of the detector modules.',
									nl: 'CAD-weergave van de detectormodules.',
								},
							},
							scene: 'instrument-component',
							title: {
								en: 'Focal plane assembly',
								nl: 'Focal plane assembly',
							},
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: 'The sensors turn arriving X-rays into electrical signals. The FPM and FPCM modules in this model contain the sensors and their immediate mechanical and thermal parts.',
											nl: 'De sensoren zetten binnenkomende röntgenstraling om in elektrische signalen. De FPM- en FPCM-modules in dit model bevatten de sensoren en hun directe mechanische en thermische onderdelen.',
										},
									],
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'Detector module',
												nl: 'Detector module',
											},
										},
										{
											name: {
												en: 'Calibration module',
												nl: 'Calibration module',
											},
										},
									],
								},
							],
							children: [],
							component: 'detectors',
						},
						{
							id: 'optical-unit',
							aliases: [
								'optics',
								'optical-path',
								'instrument-structure',
								'optical-primary',
								'optical-secondary',
								'optical-tube',
								'optical-fpm',
								'optical-fpcm',
								'optical-rays',
								'cad-parts',
								'cad-primary',
								'cad-secondary',
								'cad-fpm',
								'cad-fpcm',
							],
							image: {
								name: 'optical-path',
								schematic: true,
								alt: {
									en: 'Schematic of the X-ray path: incoming rays reflect off the primary and secondary mirror and converge on the detector. Dimensions and angles are illustrative.',
									nl: 'Schema van het röntgenpad: inkomende stralen weerkaatsen op de primaire en secundaire spiegel en komen samen op de detector. Afmetingen en hoeken zijn illustratief.',
								},
							},
							scene: 'optical-path',
							title: { en: 'Optical unit', nl: 'Optical unit' },
							blocks: [
								{
									kind: 'lead',
									text: {
										en: 'Parallel X-rays reflect twice at shallow angles: first on the primary mirror, then on the secondary mirror. They converge on the detector. A tube helps block stray light.',
										nl: 'Parallelle röntgenstralen reflecteren twee keer onder een kleine hoek: eerst op de primaire spiegel, daarna op de secundaire spiegel. Ze komen samen op de detector. Een buis helpt strooilicht tegen te houden.',
									},
								},
								{
									kind: 'note',
									text: {
										en: 'Schematic cutaway; dimensions and angles are illustrative. Yellow lines represent the radiation path, not visible light.',
										nl: 'Schematische doorsnede; afmetingen en hoeken zijn illustratief. De gele lijnen tonen de stralingsweg, niet zichtbaar licht.',
									},
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'Optical bench',
												nl: 'Optical bench',
											},
										},
										{
											name: {
												en: 'Filters',
												nl: 'Filters',
											},
										},
										{
											name: {
												en: 'Mirror module',
												nl: 'Mirror module',
											},
										},
									],
								},
							],
							children: [],
						},
						{
							id: 'instrument-electronics',
							image: {
								name: 'instrument-electronics',
								alt: {
									en: 'CAD render of the readout electronics.',
									nl: 'CAD-weergave van de uitleeselektronica.',
								},
							},
							scene: 'instrument-component',
							title: { en: 'Electronics', nl: 'Electronics' },
							blocks: [
								{
									kind: 'about',
									paragraphs: [
										{
											en: "The preamplifiers process the sensors' small electrical signals for further readout. This group includes the PA210 preamplifiers, PA-230 connections and their housings.",
											nl: 'De voorversterkers verwerken de kleine elektrische signalen van de sensoren voor verdere uitlezing. Deze groep bevat de PA210-voorversterkers, PA-230-aansluitingen en hun behuizingen.',
										},
									],
								},
								{
									kind: 'parts',
									parts: [
										{
											name: {
												en: 'Readout unit',
												nl: 'Readout unit',
											},
										},
										{
											name: {
												en: 'Control unit',
												nl: 'Control unit',
											},
										},
									],
								},
							],
							children: [],
							component: 'electronics',
						},
					],
					component: 'xrayInstrument',
					image: {
						name: 'x-ray-instrument',
						alt: {
							en: 'CAD render of the X-ray instrument assembly with its concentrator sunshields, frame and electronics module.',
							nl: 'CAD-weergave van het röntgeninstrument met de zonneschermen van de concentrators, het frame en de elektronicamodule.',
						},
					},
				},
			],
		},
	],
}

// Without JavaScript every component and instrument part opens with one short
// sentence about what it does, taken from its text, before the deeper
// details; that sentence is then left out of the text below it.
// Which sentence of the first paragraph says what the part does (default 0)
const summarySentence = {}
// Wording that only fits the 3D view, replaced on the page without it
const withoutScriptParagraphs = {}

function sentences(text) {
	return text.match(/[^.!?]+[.!?]+(?:\s+|$)/g) ?? [text]
}

function addExhibit(item) {
	const location = componentViews.locations[item.id]
	if (location) {
		item.location = location
		const paragraphs = item.blocks.find(
			(block) => block.paragraphs,
		)?.paragraphs
		const variants = withoutScriptParagraphs[item.id] ?? []
		paragraphs?.forEach((paragraph, index) => {
			if (variants[index]) paragraph.withoutScript = variants[index]
		})
		if (paragraphs?.[0]) {
			const index = summarySentence[item.id] ?? 0
			const first = paragraphs[0]
			// Start from the wording without JavaScript when there is one
			const source = first.withoutScript ?? first
			const split = { en: sentences(source.en), nl: sentences(source.nl) }
			item.summary = {
				en: split.en[index].trim(),
				nl: split.nl[index].trim(),
			}
			first.withoutScript = {
				en: split.en
					.filter((_, i) => i !== index)
					.join('')
					.trim(),
				nl: split.nl
					.filter((_, i) => i !== index)
					.join('')
					.trim(),
			}
		}
	}
	for (const child of item.children ?? []) addExhibit(child)
}

for (const item of explorerContent.children) addExhibit(item)
