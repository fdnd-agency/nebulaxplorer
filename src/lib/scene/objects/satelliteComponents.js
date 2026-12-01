import { normalizeCadName } from '../cadNames.js'

// Which CAD nodes belong to each component. These are node names from the
// STEP assembly as they arrive in the GLB (see cadNames.js for how they are
// normalised); a name also matches its numbered instances (`_1`, `_2`, ...).
// After a new STEP export, check these names: `npm run verify:satellite`
// (scripts/verify/models.mjs) fails when a component loses its parts.
export const componentMeshNames = {
	xrayInstrument: [
		'Instrument19-6_C',
		'InstrumentHexa_B',
		'Concentrator_Sunshields',
		'Concentrator_Sunshades',
		'Instrument_Electronics_Module',
	],
	starTrackerModule: [
		'ST-16RT2-LRB',
		'StarTracker_Mounting',
		'StarTracker_BracketPlate_C4',
		'StarTracker_Cap_C4',
		'Mounting_Bracket_1(STBT)',
	],
	dawn4UCubeDrive: [
		'PropulsionModule',
		'PropulsionModule_Box_SD5_1',
		'PropulsionModule_FuelTank_SD5_1',
		'PropulsionModule_OxidizerTank_SD5_1',
		'PropulsionModule_MountingPlate_SD5_1',
	],
	sBandAntenna: [
		'S-Band_PatchAntenna_ISISpace',
		'S-BandQuadPatchAntenna',
		'S-Band_Diplexer',
	],
	sunSensor: ['SunSensor_Bison64'],
	magnetorquers: ['MagnetoTorquer_MT10-2-H'],
	solarPanel: [
		'Solar Panels_step',
		'Solar Panels',
		'Deployed 910x570 Sparkwing',
		'SARA_',
		'SARA_Mounting_SolarArray',
		'SARA-v02.01.00.001_CASING_REV00_stp_1',
	],
}
const componentPaths = Object.entries(componentMeshNames).map(
	([component, names]) => [component, names.map(normalizeCadName)],
)

// The component of a part, from its path of normalised CAD names
// (cadNames.js), or null
export function getComponentFromPath(objectPath) {
	const tokens = objectPath.split(' ')
	const match = componentPaths.find(([, paths]) =>
		paths.some((path) => tokens.some((token) => token.startsWith(path))),
	)

	return match?.[0] ?? null
}
