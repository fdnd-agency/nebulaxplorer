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
					],
					children: [
						{
							id: 'frame',
							scene: 'satellite',
							title: { en: 'Frame', nl: 'Frame' },
							blocks: [
								{
									kind: 'supplier',
									names: [
										'SRON',
										'Leidse instrumentmakers School',
										'West-End',
									],
								},
							],
							children: [],
						},
						{
							id: 'lv-adaptor',
							scene: 'satellite',
							title: { en: 'LV adaptor', nl: 'LV adaptor' },
							blocks: [
								{
									kind: 'supplier',
									names: [
										'SRON',
										'Leidse instrumentmakers School',
										'West-End',
									],
								},
							],
							children: [],
						},
						{
							id: 'sun-shields',
							scene: 'satellite',
							title: { en: 'Sun shields', nl: 'Sun shields' },
							blocks: [
								{
									kind: 'supplier',
									names: [
										'SRON',
										'Leidse instrumentmakers School',
										'West-End',
									],
								},
							],
							children: [],
						},
						{
							id: 'sandwich-panels',
							scene: 'satellite',
							title: {
								en: 'Sandwich panels',
								nl: 'Sandwich panels',
							},
							blocks: [
								{ kind: 'supplier', names: ['Airborne (NL)'] },
							],
							children: [],
						},
						{
							id: 'shutter',
							scene: 'satellite',
							title: { en: 'Shutter', nl: 'Shutter' },
							blocks: [
								{ kind: 'supplier', underInvestigation: true },
							],
							children: [],
						},
					],
				},
				{
					id: 'bus',
					scene: 'satellite',
					title: { en: 'Bus', nl: 'Bus' },
					blocks: [],
					children: [
						{
							id: 'power-system',
							scene: 'satellite',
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
							],
							children: [
								{
									id: 'solar-panel',
									image: {
										name: 'solar-panel',
										alt: {
											en: 'CAD render of one deployed solar panel with its mounting.',
											nl: 'CAD-weergave van een uitgeklapt zonnepaneel met de bevestiging.',
										},
									},
									scene: 'satellite-component',
									title: {
										en: 'Solar arrays',
										nl: 'Solar arrays',
									},
									blocks: [
										{
											kind: 'about',
											paragraphs: [
												{
													en: "These panels convert sunlight into electricity to power the satellite's systems and instruments. Positioned to capture maximum sunlight, they support continuous operation when combined with onboard energy storage during eclipse.",
													nl: 'Deze panelen zetten zonlicht om in elektriciteit om de systemen en instrumenten van de satelliet van stroom te voorzien. Ze zijn geplaatst om maximaal zonlicht op te vangen en ondersteunen continue werking samen met energieopslag aan boord tijdens een eclips.',
												},
											],
										},
										{
											kind: 'supplier',
											names: ['SparkWing – Airbus (NL)'],
										},
									],
									children: [],
									component: 'solarPanel',
								},
								{
									id: 'solar-drive-mechanism',
									scene: 'satellite',
									title: {
										en: 'Solar drive mechanism',
										nl: 'Solar drive mechanism',
									},
									blocks: [
										{
											kind: 'supplier',
											names: ['SARA – Revolv Space (NL)'],
										},
									],
									children: [],
								},
								{
									id: 'batteries',
									scene: 'satellite',
									title: { en: 'Batteries', nl: 'Batteries' },
									blocks: [
										{
											kind: 'supplier',
											underInvestigation: true,
										},
									],
									children: [],
								},
								{
									id: 'power-control-distribution',
									scene: 'satellite',
									title: {
										en: 'Power control & distribution',
										nl: 'Power control & distribution',
									},
									blocks: [
										{
											kind: 'supplier',
											names: [
												'Supernova Power System – Bradford Space (NL)',
											],
										},
									],
									children: [],
								},
							],
						},
						{
							id: 'command-and-data-handling',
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
							],
							children: [
								{
									id: 'data-storage',
									scene: 'satellite',
									title: {
										en: 'Data storage',
										nl: 'Data storage',
									},
									blocks: [
										{
											kind: 'supplier',
											underInvestigation: true,
										},
									],
									children: [],
								},
								{
									id: 'onboard-computer',
									scene: 'satellite',
									title: {
										en: 'Onboard computer',
										nl: 'Onboard computer',
									},
									blocks: [
										{
											kind: 'supplier',
											names: [
												'Central Data Processing Unit – Technolution (NL)',
												'Z7000-P4 – Space Inventor (Dk)',
											],
										},
									],
									children: [],
								},
							],
						},
						{
							id: 'attitude-and-control',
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
							],
							children: [
								{
									id: 'adcs-computer',
									scene: 'satellite',
									title: {
										en: 'ADCS computer',
										nl: 'ADCS computer',
									},
									blocks: [
										{
											kind: 'supplier',
											names: [
												'Central Data Processing Unit – Technolution (NL)',
												'OBC-P4 – Space Inventor (Dk)',
											],
										},
									],
									children: [],
								},
								{
									id: 'reaction-wheels',
									scene: 'satellite',
									title: {
										en: 'Reaction wheels',
										nl: 'Reaction wheels',
									},
									blocks: [
										{
											kind: 'supplier',
											names: [
												'WHL-P4 – Space Inventor (Dk)',
											],
										},
									],
									children: [],
								},
								{
									id: 'magnetorquers',
									image: {
										name: 'magnetorquers',
										alt: {
											en: 'CAD render of the three magnetorquer rods.',
											nl: 'CAD-weergave van de drie magnetorquer-staven.',
										},
									},
									scene: 'satellite-component',
									title: {
										en: 'Magnetorquers',
										nl: 'Magnetorquers',
									},
									blocks: [
										{
											kind: 'about',
											paragraphs: [
												{
													en: "These external devices generate magnetic torque to control the satellite's orientation and desaturate reaction wheels. By interacting with Earth's magnetic field, they provide efficient three-axis attitude control without the complexity of thrusters.",
													nl: 'Deze externe apparaten genereren magnetisch koppel om de oriëntatie van de satelliet te regelen en reactiewielen te ontladen. Door samen te werken met het magnetische veld van de aarde bieden ze efficiënte drieassige standregeling zonder de complexiteit van thrusters.',
												},
											],
										},
										{
											kind: 'supplier',
											names: [
												'MTQ-800 – AAC Hyperion (NL)',
											],
										},
									],
									children: [],
									component: 'magnetorquers',
								},
								{
									id: 'inertial-measurement-unit',
									scene: 'satellite',
									title: {
										en: 'Inertial measurement unit',
										nl: 'Inertial measurement unit',
									},
									blocks: [
										{
											kind: 'supplier',
											names: ['STIM300 – Safran (NO)'],
										},
									],
									children: [],
								},
								{
									id: 'sun-sensor',
									image: {
										name: 'sun-sensor',
										alt: {
											en: 'CAD render of one of the four Bison64 sun sensors, seen from the front.',
											nl: 'CAD-weergave van een van de vier Bison64-zonnesensoren, van voren gezien.',
										},
									},
									scene: 'satellite-component',
									title: {
										en: 'Sun sensor',
										nl: 'Sun sensor',
									},
									blocks: [
										{
											kind: 'about',
											paragraphs: [
												{
													en: "Sun sensors provide basic orientation by detecting the Sun's position. They are crucial during emergencies or initial deployment, helping the spacecraft maintain power and avoid dangerous pointing scenarios.",
													nl: 'Zonnesensoren geven een basisoriëntatie door de positie van de zon te detecteren. Ze zijn cruciaal tijdens noodgevallen of de eerste inzet en helpen het ruimtevaartuig vermogen te behouden en gevaarlijke oriëntaties te voorkomen.',
												},
												{
													en: 'This close-up shows one of the four Bison64 sun sensors. All four sensors are highlighted.',
													nl: 'Je ziet één van de vier Bison64-zonnesensoren van dichtbij. Alle vier de sensoren zijn gemarkeerd.',
												},
											],
										},
										{
											kind: 'supplier',
											names: [
												'Coarse Sun Sensor – Bradford Space (NL)',
											],
										},
									],
									children: [],
									component: 'sunSensor',
								},
								{
									id: 'star-tracker',
									aliases: ['star-tracker-module'],
									image: {
										name: 'star-tracker',
										alt: {
											en: 'CAD render of the star tracker module: two star tracker cameras on their mounting bracket.',
											nl: 'CAD-weergave van de stertracker-module: twee sterrencamera’s op hun montagebeugel.',
										},
									},
									scene: 'satellite-component',
									title: {
										en: 'Star tracker',
										nl: 'Star tracker',
									},
									blocks: [
										{
											kind: 'about',
											paragraphs: [
												{
													en: "To observe a faint X-ray source hundreds of light-years away, NEBULA-Xplorer needs to hold its aim with extraordinary precision. Star trackers continuously scan the sky, recognize patterns of stars, and determine the spacecraft's orientation down to a few arcseconds. Two units ensure constant visibility of stars even during rotation.",
													nl: 'Om een zwakke röntgenbron op honderden lichtjaren afstand waar te nemen, moet NEBULA-Xplorer zijn richting met buitengewone precisie vasthouden. Stertrackers scannen voortdurend de hemel, herkennen sterpatronen en bepalen de oriëntatie van het ruimtevaartuig tot op enkele boogseconden nauwkeurig. Twee units garanderen constant zicht op sterren, ook tijdens rotatie.',
												},
											],
										},
										{
											kind: 'supplier',
											names: [
												'T1 – Terma (Dk)',
												'Hydra – Sodern (Fr)',
											],
										},
									],
									children: [],
									component: 'starTrackerModule',
								},
								{
									id: 'magnetometer',
									scene: 'satellite',
									title: {
										en: 'Magnetometer',
										nl: 'Magnetometer',
									},
									blocks: [
										{
											kind: 'supplier',
											names: [
												'FGM-A-75 – Zarm Technik (D)',
											],
										},
									],
									children: [],
								},
								{
									id: 'gnss',
									scene: 'satellite',
									title: { en: 'GNSS', nl: 'GNSS' },
									blocks: [
										{
											kind: 'supplier',
											names: [
												'GNSS-701 – AAC SpaceQuest (USA)',
											],
										},
									],
									children: [],
								},
							],
						},
						{
							id: 'communication',
							scene: 'satellite',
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
							],
							children: [
								{
									id: 'sx-band-transceiver',
									scene: 'satellite',
									title: {
										en: 'SX-band transceiver',
										nl: 'SX-band transceiver',
									},
									blocks: [
										{
											kind: 'supplier',
											names: [
												'SDR-SX-P4 – Space Inventor (DK)',
											],
										},
									],
									children: [],
								},
								{
									id: 's-band-antenna',
									image: {
										name: 's-band-antenna',
										alt: {
											en: 'CAD render of the S-band quad patch antenna and one of the patch antennas.',
											nl: 'CAD-weergave van de S-band quad-patchantenne en een van de patchantennes.',
										},
									},
									scene: 'satellite-component',
									title: {
										en: 'S-band antenna',
										nl: 'S-band antenna',
									},
									blocks: [
										{
											kind: 'about',
											paragraphs: [
												{
													en: 'The S-band antenna enables communication with Earth during brief contact windows. It transmits gigabytes of scientific data over large distances in minutes, ensuring valuable observations reach ground stations.',
													nl: 'De S-bandantenne maakt communicatie met de aarde mogelijk tijdens korte contactvensters. Hij verzendt in enkele minuten gigabytes aan wetenschappelijke data over grote afstanden, zodat waardevolle waarnemingen grondstations bereiken.',
												},
											],
										},
										{
											kind: 'supplier',
											underInvestigation: true,
										},
									],
									children: [],
									component: 'sBandAntenna',
								},
								{
									id: 'x-band-antenna',
									scene: 'satellite',
									title: {
										en: 'X-band antenna',
										nl: 'X-band antenna',
									},
									blocks: [
										{
											kind: 'supplier',
											names: [
												'XPA – SRON Space Research Organisation Netherlands (NL)',
											],
										},
									],
									children: [],
								},
							],
						},
						{
							id: 'thermal-subsystem',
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
							],
							children: [
								{
									id: 'temperature-sensors',
									scene: 'satellite',
									title: {
										en: 'Temperature sensors',
										nl: 'Temperature sensors',
									},
									blocks: [
										{
											kind: 'supplier',
											underInvestigation: true,
										},
									],
									children: [],
								},
								{
									id: 'heaters',
									scene: 'satellite',
									title: { en: 'Heaters', nl: 'Heaters' },
									blocks: [
										{
											kind: 'supplier',
											underInvestigation: true,
										},
									],
									children: [],
								},
								{
									id: 'radiator',
									scene: 'satellite',
									title: { en: 'Radiator', nl: 'Radiator' },
									blocks: [
										{
											kind: 'supplier',
											underInvestigation: true,
										},
									],
									children: [],
								},
							],
						},
						{
							id: 'propulsion',
							aliases: ['dawn-4u-cubedrive'],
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
							],
							children: [
								{
									id: 'thrusters',
									scene: 'satellite-component',
									title: { en: 'Thrusters', nl: 'Thrusters' },
									blocks: [
										{
											kind: 'supplier',
											names: [
												'SatDrive – Dawn Aerospace (NL)',
											],
										},
									],
									children: [],
									component: 'dawn4UCubeDrive',
								},
								{
									id: 'propellant-tank',
									scene: 'satellite-component',
									title: {
										en: 'Propellant tank',
										nl: 'Propellant tank',
									},
									blocks: [
										{
											kind: 'supplier',
											names: [
												'SatDrive – Dawn Aerospace (NL)',
											],
										},
									],
									children: [],
									component: 'dawn4UCubeDrive',
								},
							],
							component: 'dawn4UCubeDrive',
							image: {
								name: 'dawn-4u-cubedrive',
								alt: {
									en: 'CAD render of the Dawn 4U CubeDrive propulsion module with its thrusters.',
									nl: 'CAD-weergave van de Dawn 4U CubeDrive-voortstuwingsmodule met de stuwmotoren.',
								},
							},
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
							aliases: ['instrument-components'],
							scene: 'instrument',
							title: {
								en: 'Focal plane assembly',
								nl: 'Focal plane assembly',
							},
							blocks: [],
							children: [
								{
									id: 'instrument-detectors',
									image: {
										name: 'instrument-detectors',
										alt: {
											en: 'CAD render of the detector modules.',
											nl: 'CAD-weergave van de detectormodules.',
										},
									},
									scene: 'instrument-component',
									title: {
										en: 'Detector module',
										nl: 'Detector module',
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
									],
									children: [
										{
											id: 'instrument-baffles',
											image: {
												name: 'instrument-baffles',
												alt: {
													en: 'CAD render of the science baffles.',
													nl: 'CAD-weergave van de science baffles.',
												},
											},
											scene: 'instrument-component',
											title: {
												en: 'Baffle',
												nl: 'Baffle',
											},
											blocks: [
												{
													kind: 'about',
													paragraphs: [
														{
															en: "These tubes restrict the detectors' field of view and help block unwanted radiation arriving from the side. They are named Science baffle in the CAD model.",
															nl: 'Deze buizen beperken het zicht van de detectoren en helpen ongewenste straling van opzij tegen te houden. In het CAD-model heten ze Science baffle.',
														},
													],
												},
											],
											children: [],
											component: 'baffles',
										},
										{
											id: 'detector',
											scene: 'instrument-component',
											title: {
												en: 'Detector',
												nl: 'Detector',
											},
											blocks: [],
											children: [],
											component: 'detectors',
										},
										{
											id: 'detector-amplifier',
											scene: 'instrument-component',
											title: {
												en: 'Amplifier',
												nl: 'Amplifier',
											},
											blocks: [],
											children: [],
											component: 'detectors',
										},
									],
									component: 'detectors',
								},
								{
									id: 'instrument-calibration',
									image: {
										name: 'instrument-calibration',
										alt: {
											en: 'CAD render of the calibration tubes.',
											nl: 'CAD-weergave van de kalibratiebuizen.',
										},
									},
									scene: 'instrument-component',
									title: {
										en: 'Calibration module',
										nl: 'Calibration module',
									},
									blocks: [
										{
											kind: 'about',
											paragraphs: [
												{
													en: "The calibration parts help check the detector's response using a reference source. Here you can explore the calibration tubes and associated parts of the FPCM modules.",
													nl: 'De kalibratieonderdelen helpen de respons van de detector te controleren met een referentiebron. Hier zie je de kalibratiebuizen en bijbehorende onderdelen van de FPCM-modules.',
												},
											],
										},
									],
									children: [
										{
											id: 'calibration-source',
											scene: 'instrument-component',
											title: {
												en: 'Fe55 source',
												nl: 'Fe55 source',
											},
											blocks: [],
											children: [],
											component: 'calibration',
										},
										{
											id: 'calibration-baffle',
											scene: 'instrument-component',
											title: {
												en: 'Baffle',
												nl: 'Baffle',
											},
											blocks: [],
											children: [],
											component: 'calibration',
										},
										{
											id: 'calibration-detector',
											scene: 'instrument-component',
											title: {
												en: 'Detector',
												nl: 'Detector',
											},
											blocks: [],
											children: [],
											component: 'calibration',
										},
										{
											id: 'calibration-amplifier',
											scene: 'instrument-component',
											title: {
												en: 'Amplifier',
												nl: 'Amplifier',
											},
											blocks: [],
											children: [],
											component: 'calibration',
										},
									],
									component: 'calibration',
								},
							],
						},
						{
							id: 'optical-unit',
							aliases: ['optics'],
							scene: 'instrument',
							title: { en: 'Optical unit', nl: 'Optical unit' },
							blocks: [],
							children: [
								{
									id: 'instrument-structure',
									image: {
										name: 'instrument-structure',
										alt: {
											en: 'CAD render of the optical bench and frame parts of the instrument.',
											nl: 'CAD-weergave van de optische bank en de frameonderdelen van het instrument.',
										},
									},
									scene: 'instrument-component',
									title: {
										en: 'Optical bench',
										nl: 'Optical bench',
									},
									blocks: [
										{
											kind: 'about',
											paragraphs: [
												{
													en: "The optical bench, ribs and side panels form the instrument's supporting structure. In the inside view the exterior panels are hidden so you can inspect the parts within.",
													nl: 'De optische bank, ribben en zijpanelen vormen de draagstructuur van het instrument. In de open weergave zijn de buitenpanelen verborgen, zodat je de onderdelen binnenin kunt bekijken.',
												},
											],
										},
									],
									children: [],
									component: 'structure',
								},
								{
									id: 'filters',
									scene: 'instrument',
									title: { en: 'Filters', nl: 'Filters' },
									blocks: [],
									children: [],
								},
								{
									id: 'optical-path',
									aliases: [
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
									title: {
										en: 'Mirror module',
										nl: 'Mirror module',
									},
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
									],
									children: [
										{
											id: 'mirror-structure',
											scene: 'optical-path',
											title: {
												en: 'Structure',
												nl: 'Structure',
											},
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
											],
											children: [],
										},
										{
											id: 'alignment-unit',
											scene: 'optical-path',
											title: {
												en: 'Alignment unit',
												nl: 'Alignment unit',
											},
											blocks: [],
											children: [],
										},
										{
											id: 'mirror-shells',
											scene: 'optical-path',
											title: {
												en: 'Mirror shells',
												nl: 'Mirror shells',
											},
											blocks: [],
											children: [],
										},
									],
								},
							],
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
							],
							children: [
								{
									id: 'readout-unit',
									scene: 'instrument-component',
									title: {
										en: 'Readout unit',
										nl: 'Readout unit',
									},
									blocks: [],
									children: [],
									component: 'electronics',
								},
								{
									id: 'control-unit',
									scene: 'instrument-component',
									title: {
										en: 'Control unit',
										nl: 'Control unit',
									},
									blocks: [],
									children: [],
									component: 'electronics',
								},
							],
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
const summarySentence = { 'star-tracker': 1 }
// Wording that only fits the 3D view, replaced on the page without it
const withoutScriptParagraphs = {
	'sun-sensor': [
		null,
		{
			en: 'The close-up shows one of the four Bison64 sun sensors.',
			nl: 'De close-up toont één van de vier Bison64-zonnesensoren.',
		},
	],
}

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
