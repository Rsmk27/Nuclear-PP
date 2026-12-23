// Engineering Metadata, 12 Scenes, Component Catalog (with Auxiliary & Switchyard) & Camera Viewpoints

export const SYSTEM_COLORS = {
  primary: { label: 'Primary Circuit', hex: '#d64527', badgeBg: 'badge-primary' },
  secondary: { label: 'Secondary Circuit', hex: '#d9941e', badgeBg: 'badge-secondary' },
  cooling: { label: 'Cooling Circuit', hex: '#2e78b8', badgeBg: 'badge-cooling' },
  structural: { label: 'Plant Structure', hex: '#64748b', badgeBg: 'badge-structural' },
  electrical: { label: 'Electrical System', hex: '#10b981', badgeBg: 'badge-electrical' },
  safety: { label: 'Containment & Safety', hex: '#e11d48', badgeBg: 'badge-safety' },
  auxiliary: { label: 'Auxiliary & CVCS', hex: '#8b5cf6', badgeBg: 'badge-auxiliary' }
};

export const SCENES = [
  { id: 'plant', name: '1. Nuclear Power Plant', shortName: 'Complete Plant', code: 'PWR-00' },
  { id: 'reactor-building', name: '2. Reactor Building', shortName: 'Reactor Building', code: 'PWR-01' },
  { id: 'reactor', name: '3. Reactor Pressure Vessel', shortName: 'Reactor', code: 'PWR-02' },
  { id: 'fuel-assembly', name: '4. Fuel Assembly', shortName: 'Fuel Assembly', code: 'PWR-03' },
  { id: 'steam-generator', name: '5. Steam Generator', shortName: 'Steam Generator', code: 'PWR-04' },
  { id: 'pressurizer', name: '6. Pressurizer', shortName: 'Pressurizer', code: 'PWR-05' },
  { id: 'rcp', name: '7. Reactor Coolant Pump', shortName: 'Coolant Pump', code: 'PWR-06' },
  { id: 'turbine-hall', name: '8. Turbine Hall', shortName: 'Turbine Hall', code: 'PWR-07' },
  { id: 'steam-turbine', name: '9. Steam Turbine', shortName: 'Steam Turbine', code: 'PWR-08' },
  { id: 'generator', name: '10. Electric Generator', shortName: 'Generator', code: 'PWR-09' },
  { id: 'msr', name: '11. Moisture Separator Reheater', shortName: 'MSR', code: 'PWR-10' },
  { id: 'cooling-tower', name: '12. Cooling Tower', shortName: 'Cooling Tower', code: 'PWR-11' }
];

export const COMPONENT_CATALOG = {
  'plant': {
    title: 'PWR Nuclear Power Plant',
    shortLabel: 'PWR Plant',
    code: 'PWR-00',
    system: 'structural',
    sceneId: 'plant',
    beginner: {
      purpose: 'Converts energy released by controlled nuclear fission into reliable, carbon-free electricity using three separate water/steam loops.',
      principle: 'Hot pressurized water heated in the reactor transfers heat to a second loop to make steam. That steam spins a turbine-generator, and a third cooling loop condenses the steam back into water.',
      context: 'Keeping the three loops physically separated ensures that water touching the nuclear fuel stays safely sealed inside the heavily reinforced Reactor Building.'
    },
    technical: {
      purpose: 'Three-circuit Pressurized Water Reactor (PWR) thermal power station designed to generate 1,050 MWe gross (1,002 MWe net) from 3,100 MWth core thermal power.',
      principle: 'Operates on a closed pressurized liquid primary loop (15.5 MPa), a Rankine-cycle secondary steam loop with moisture separation & reheat (6.8 MPa), and an evaporative tertiary cooling circuit.',
      context: 'Defense-in-depth containment separates the Nuclear Steam Supply System (NSSS) inside prestressed containment from the Turbine Island, Auxiliary systems, and 400 kV Switchyard.'
    },
    elements: [
      'Reactor Containment Building housing the NSSS',
      'Turbine Hall containing HP/LP turbines, MSR, condenser & generator',
      'Hyperbolic natural-draft Cooling Tower & circulation basin',
      'Auxiliary / Fuel Handling Building & 400 kV main step-up switchyard'
    ],
    connections: ['reactor-building', 'turbine-hall', 'cooling-tower', 'auxiliary', 'switchyard'],
    getStatusText: (s) => `${s.thermalPowerMW} MWth • ${s.netElectricalMW.toFixed(0)} MWe`,
    getParams: (s) => [
      ['Thermal Power', `${s.thermalPowerMW} MWth`],
      ['Net Electric', `${s.netElectricalMW.toFixed(1)} MWe`],
      ['Primary Pressure', `${s.primaryPressureMPa.toFixed(2)} MPa`],
      ['Net Efficiency', `${s.netEfficiencyPct.toFixed(1)}%`]
    ]
  },
  'reactor-building': {
    title: 'Reactor Containment Building',
    shortLabel: 'Containment',
    code: 'PWR-01',
    system: 'safety',
    sceneId: 'reactor-building',
    beginner: {
      purpose: 'A massive steel-lined concrete dome that completely encloses the reactor and primary loop to protect both people and the environment.',
      principle: 'Thick reinforced concrete walls absorb radiation and resist extreme outside forces, while an airtight steel liner prevents radioactive steam from escaping.',
      context: 'Houses the reactor vessel, steam generators, pressurizer, coolant pumps, containment spray headers, and rotating polar crane.'
    },
    technical: {
      purpose: 'Final fission-product barrier engineered to withstand internal design-basis LOCA overpressure (0.45 MPa), seismic loads, and external hazards.',
      principle: 'Prestressed cylindrical concrete shell with hemispherical dome, airtight welded carbon-steel liner, biological shield walls, containment spray system, and double-isolated penetrations.',
      context: 'Maintains slight sub-atmospheric or nominal 101.3 kPa pressure with continuous radiation and atmospheric monitoring.'
    },
    elements: [
      'Prestressed reinforced concrete cylindrical shell & hemispherical dome',
      'Airtight internal steel containment liner & biological shield wall',
      '360° rotating Polar Overhead Crane on ring girder',
      'Containment spray headers, ECCS accumulators & isolation valves'
    ],
    connections: ['reactor', 'steam-generator', 'pressurizer', 'rcp', 'auxiliary'],
    getStatusText: (s) => `${s.containmentPressureKPa.toFixed(1)} kPa • ${s.containmentTempC.toFixed(1)}°C`,
    getParams: (s) => [
      ['Cnmt Pressure', `${s.containmentPressureKPa.toFixed(1)} kPa`],
      ['Cnmt Temp', `${s.containmentTempC.toFixed(1)} °C`],
      ['Area Radiation', `${s.containmentRadMSvH.toFixed(3)} mSv/h`],
      ['Spray / Isol', `${s.containmentSprayOn ? 'SPRAY ON' : 'STBY'} / ${s.containmentIsolated ? 'ISO' : 'OPEN'}`]
    ]
  },
  'reactor': {
    title: 'Reactor Pressure Vessel (RPV)',
    shortLabel: 'RPV Core',
    code: 'PWR-02',
    system: 'primary',
    sceneId: 'reactor',
    beginner: {
      purpose: 'The heavy steel tank at the heart of the plant where uranium fuel heats water through controlled nuclear fission.',
      principle: 'Cold pressurized water enters near the top, flows down along the vessel wall, then rises through the nuclear fuel core where it absorbs heat before exiting to the steam generators.',
      context: 'Control rods move up and down from the top lid to regulate the nuclear chain reaction or rapidly shut down the reactor (SCRAM).'
    },
    technical: {
      purpose: 'High-integrity forged low-alloy steel pressure boundary housing the nuclear core, core barrel, and control rod drive mechanisms at 15.5 MPa.',
      principle: 'Subcooled borated light water serves as both moderator and coolant through the annular downcomer, lower plenum, and upward across 17x17 fuel assemblies.',
      context: 'Clad internally with austenitic stainless steel; maintains positive subcooling margin and high DNBR thermal limit margin.'
    },
    elements: [
      'Forged steel cylindrical shell & hemispherical lower head (~220 mm thick)',
      'Removable bolted upper closure head with CRDM housings',
      'Core barrel, thermal shield & upper/lower core support plates',
      'Fuel assembly lattice & movable control rod clusters'
    ],
    connections: ['fuel-assembly', 'steam-generator', 'rcp', 'pressurizer'],
    getStatusText: (s) => `${s.primaryHotTempC.toFixed(1)}°C • ${s.thermalPowerMW} MWth`,
    getParams: (s) => [
      ['Thermal Output', `${s.thermalPowerMW} MWth`],
      ['Hot / Cold Leg', `${s.primaryHotTempC.toFixed(1)}°C / ${s.primaryColdTempC.toFixed(1)}°C`],
      ['Fuel Centerline', `${s.fuelCenterlineTempC.toFixed(0)} °C`],
      ['Min DNBR', `${s.dnbrEstimate.toFixed(2)}`]
    ]
  },
  'fuel-assembly': {
    title: 'PWR Fuel Assembly',
    shortLabel: 'Fuel Core',
    code: 'PWR-03',
    system: 'primary',
    sceneId: 'fuel-assembly',
    beginner: {
      purpose: 'Holds slender metal tubes packed with uranium dioxide ceramic pellets that produce heat inside the reactor core.',
      principle: 'Water flows upward through channels between the fuel rods, carrying away heat as uranium atoms split. Control rods slide into guide tubes to absorb neutrons.',
      context: 'A full PWR core contains 157 to 193 of these square assemblies arranged inside the reactor core barrel.'
    },
    technical: {
      purpose: 'Precision 17×17 rod lattice maintaining exact fuel-to-moderator geometry, heat transfer clearance, and guide paths for Rod Cluster Control Assemblies (RCCAs).',
      principle: 'Sintered UO2 pellets (3–5% U-235) inside Zircaloy cladding pressurized with helium; mixing-vane spacer grids enhance convective heat transfer and DNBR margin.',
      context: 'Acts as the primary fission-product barriers (ceramic pellet matrix and leak-tight Zircaloy cladding).'
    },
    elements: [
      'Zirconium-alloy fuel cladding rods containing UO2 ceramic pellets',
      'Inconel / Zircaloy spacer grids with flow-mixing vanes',
      'Top & bottom stainless-steel tie nozzles with hold-down springs',
      'Control rod guide thimbles & movable neutron-absorber spider (RCCA)'
    ],
    connections: ['reactor'],
    getStatusText: (s) => `${s.neutronFluxPct.toFixed(1)}% Flux • ${s.fuelCenterlineTempC.toFixed(0)}°C`,
    getParams: (s) => [
      ['Neutron Flux', `${s.neutronFluxPct.toFixed(1)} %`],
      ['Rod Insertion', `${s.controlRodInsertionPct}% (${Math.round(s.rodBankSteps)} stp)`],
      ['Fuel Centerline', `${s.fuelCenterlineTempC.toFixed(0)} °C`],
      ['Subcooling', `${s.subcoolingMarginC.toFixed(1)} °C`]
    ]
  },
  'steam-generator': {
    title: 'Vertical U-Tube Steam Generator',
    shortLabel: 'Steam Gen',
    code: 'PWR-04',
    system: 'primary',
    sceneId: 'steam-generator',
    beginner: {
      purpose: 'Acts as a giant heat exchanger that boils clean secondary water into high-pressure steam using heat from the primary reactor water.',
      principle: 'Hot pressurized reactor water flows through thousands of inverted U-shaped metal tubes while clean water boils on the outside without mixing.',
      context: 'Forms the vital boundary between the radioactive primary circuit and the clean secondary turbine steam circuit.'
    },
    technical: {
      purpose: 'Shell-and-tube vertical inverted U-tube heat exchanger transferring ~1,550 MWth per unit from primary subcooled water to saturated secondary steam.',
      principle: 'Primary fluid traverses Alloy-690 U-tubes; secondary feedwater boils across the bundle and passes through swirl-vane separators and chevron dryers (>99.75% steam quality).',
      context: 'Delivers main steam to the HP turbine while returning cooled primary water to the Reactor Coolant Pumps.'
    },
    elements: [
      'Divided hemispherical primary channel head & forged tubesheet',
      'Thousands of corrosion-resistant Alloy-690 inverted U-tubes',
      'Secondary shell wrapper & annular feedwater distribution ring',
      'Primary swirl-vane moisture separators & secondary chevron dryers'
    ],
    connections: ['reactor', 'rcp', 'steam-turbine', 'pressurizer'],
    getStatusText: (s) => `${s.steamPressureMPa.toFixed(2)} MPa • ${s.steamTempC.toFixed(0)}°C`,
    getParams: (s) => [
      ['Primary In / Out', `${s.primaryHotTempC.toFixed(1)}°C → ${s.primaryColdTempC.toFixed(1)}°C`],
      ['Steam Pressure', `${s.steamPressureMPa.toFixed(2)} MPa`],
      ['Steam Flow', `${s.steamFlowKgS} kg/s`],
      ['SG-1 / SG-2 Lvl', `${s.sg1LevelPct.toFixed(1)}% / ${s.sg2LevelPct.toFixed(1)}%`]
    ]
  },
  'pressurizer': {
    title: 'Pressurizer',
    shortLabel: 'Pressurizer',
    code: 'PWR-05',
    system: 'primary',
    sceneId: 'pressurizer',
    beginner: {
      purpose: 'Keeps the primary reactor water under very high pressure so it stays liquid and never boils, even above 320°C.',
      principle: 'Partly filled with water and topped with steam. Electric heaters boil water to raise pressure, while cool spray water condenses steam to lower pressure.',
      context: 'Connected to a primary hot leg via the surge line to absorb coolant expansion and contraction.'
    },
    technical: {
      purpose: 'Primary coolant pressure control and surge volume vessel maintaining system pressure at 15.5 MPa above core saturation pressure.',
      principle: 'Maintains saturated water-steam equilibrium; proportional and backup immersion heaters increase pressure while cold-leg spray nozzles condense steam.',
      context: 'Maintains core subcooling margin and prevents RCP cavitation.'
    },
    elements: [
      'Vertical forged steel pressure vessel with surge line nozzle',
      'Bottom bank of proportional & backup electric immersion heaters',
      'Saturated water/steam interface cushion',
      'Top cold-leg spray nozzle & PORV/safety relief valve manifold'
    ],
    connections: ['reactor', 'steam-generator', 'rcp'],
    getStatusText: (s) => `${s.primaryPressureMPa.toFixed(2)} MPa • ${s.pzrLevelPct.toFixed(0)}%`,
    getParams: (s) => [
      ['RCS Pressure', `${s.primaryPressureMPa.toFixed(2)} MPa`],
      ['PZR Level', `${s.pzrLevelPct.toFixed(1)} %`],
      ['Heaters', `${s.pzrHeaterKw} kW (${s.pzrHeaterMode})`],
      ['Spray Valve', `${s.pzrSprayPct}% (${s.pzrSprayMode})`]
    ]
  },
  'rcp': {
    title: 'Reactor Coolant Pump (RCP)',
    shortLabel: 'RCP Pumps',
    code: 'PWR-06',
    system: 'primary',
    sceneId: 'rcp',
    beginner: {
      purpose: 'A powerful vertical water pump that continuously pushes pressurized coolant around the primary loop from the steam generator back into the reactor.',
      principle: 'A large electric motor spins a shaft connected to a heavy impeller wheel, forcing high-flow water through the cold-leg pipes.',
      context: 'Includes a heavy flywheel so that even if electrical power is lost, the pump coasts down smoothly to maintain core cooling.'
    },
    technical: {
      purpose: 'Vertical, single-stage centrifugal shaft-seal pump providing 17,500 kg/s total forced primary circulation against loop hydraulic resistance.',
      principle: 'Top induction motor (~6.5 MW) drives an anti-reverse flywheel and shaft through a three-stage mechanical seal assembly into a cast stainless-steel volute.',
      context: 'Positioned in the cold leg to maximize Net Positive Suction Head (NPSH).'
    },
    elements: [
      'Upper vertical induction motor with cooling shroud & flywheel',
      'Three-stage mechanical shaft seal & thermal barrier heat exchanger',
      'Forged pump shaft & radial-flow mixed impeller',
      'Cast stainless-steel volute casing with bottom suction & side discharge'
    ],
    connections: ['steam-generator', 'reactor', 'pressurizer'],
    getStatusText: (s) => `${s.primaryFlowKgS} kg/s • ${s.rcp1Rpm} RPM`,
    getParams: (s) => [
      ['Total RCS Flow', `${s.primaryFlowKgS} kg/s`],
      ['RCP-1 / RCP-2', `${s.rcp1Rpm} / ${s.rcp2Rpm} RPM`],
      ['Loop-1 / Loop-2', `${s.loop1FlowPct}% / ${s.loop2FlowPct}%`],
      ['Suction Temp', `${s.primaryColdTempC.toFixed(1)} °C`]
    ]
  },
  'turbine-hall': {
    title: 'Turbine Hall (Turbine Island)',
    shortLabel: 'Turbine Hall',
    code: 'PWR-07',
    system: 'secondary',
    sceneId: 'turbine-hall',
    beginner: {
      purpose: 'Houses the steam turbines, generator, condenser, and feedwater pumps that convert steam energy into electricity.',
      principle: 'Clean high-pressure steam spins the turbines and generator, condenses back into water at the bottom, and is pumped back to the steam generators.',
      context: 'Completely separated from the reactor building; none of the water or steam inside touches the nuclear fuel.'
    },
    technical: {
      purpose: 'Conventional secondary Rankine-cycle power conversion facility housing the tandem-compound turbine-generator, twin MSRs, surface condenser, and feedwater pumps.',
      principle: 'Steam expands through HP and LP cylinders down to deep condenser vacuum (~5 kPa) and returns via Main Feedwater Pumps (MFP-1/2).',
      context: 'Mounted on a vibration-isolated reinforced concrete pedestal beneath an overhead bridge crane.'
    },
    elements: [
      'HP & double-flow LP steam turbines on a common shaft line',
      'Twin horizontal Moisture Separator Reheaters (MSRs)',
      'Hydrogen-cooled synchronous Electric Generator & Exciter',
      'Under-slung Surface Condenser, Main Feedwater Pumps & Bridge Crane'
    ],
    connections: ['steam-turbine', 'msr', 'generator', 'cooling-tower', 'steam-generator'],
    getStatusText: (s) => `${s.turbineRpm} RPM • ${s.condenserPressureKPa.toFixed(1)} kPa`,
    getParams: (s) => [
      ['Steam / Feed Flow', `${s.steamFlowKgS} / ${s.feedwaterFlowKgS} kg/s`],
      ['Condenser Vacuum', `${s.condenserPressureKPa.toFixed(1)} kPa`],
      ['MFP-1 / MFP-2', `${s.mfp1Rpm} / ${s.mfp2Rpm} RPM`],
      ['Feed Pump Press', `${s.feedPumpPressureMPa.toFixed(2)} MPa`]
    ]
  },
  'steam-turbine': {
    title: 'Steam Turbine (HP & LP Stages)',
    shortLabel: 'Turbine',
    code: 'PWR-08',
    system: 'secondary',
    sceneId: 'steam-turbine',
    beginner: {
      purpose: 'Extracts energy from rushing steam by pushing against thousands of curved precision blades to spin a massive central steel shaft.',
      principle: 'High-pressure steam hits smaller HP blades first, gets dried and reheated, and then pushes giant LP blades.',
      context: 'Directly coupled to the Electric Generator shaft spinning at 1,500 RPM for 50 Hz grid synchronization.'
    },
    technical: {
      purpose: 'Multi-stage tandem-compound reaction/impulse steam turbine converting steam enthalpy into rotational mechanical torque.',
      principle: 'Double-flow HP cylinder balances axial thrust (6.8 → 1.0 MPa); after MSR reheat, double-flow LP cylinders expand steam down to condenser vacuum (~5 kPa).',
      context: 'Governor admission valves regulate mass flow and prevent overspeed during load rejection.'
    },
    elements: [
      'Split cast-steel HP & LP turbine casings with governor admission valves',
      'Forged alloy-steel central rotor shaft & bearings',
      'Progressive bladed rotor disks (HP stages to twisted LP exhaust blades)',
      'Crossover piping & downward exhaust hood to the surface condenser'
    ],
    connections: ['steam-generator', 'msr', 'generator', 'turbine-hall'],
    getStatusText: (s) => `${s.turbineRpm} RPM • ${s.steamValvePct}% CV`,
    getParams: (s) => [
      ['Shaft Speed', `${s.turbineRpm} RPM`],
      ['Governor Valve', `${s.steamValvePct} %`],
      ['Bearing Vib', `${s.turbineVibUm} um`],
      ['Isentropic Eff', `${s.turbineIsoEffPct.toFixed(1)} %`]
    ]
  },
  'generator': {
    title: 'Synchronous Electric Generator',
    shortLabel: 'Generator',
    code: 'PWR-09',
    system: 'electrical',
    sceneId: 'generator',
    beginner: {
      purpose: 'Turns the spinning mechanical motion of the steam turbine into high-voltage alternating current (AC) electricity for the power grid.',
      principle: 'An electromagnet (the rotor) spins rapidly inside stationary copper stator coils, inducing electric current through electromagnetic induction.',
      context: 'Pressurized hydrogen gas circulates inside the sealed stator frame to cool the copper windings.'
    },
    technical: {
      purpose: '4-pole, 3-phase synchronous AC turbo-generator (1,105 MVA nominal rating) converting turbine shaft power into 50 Hz electricity at ~24 kV.',
      principle: 'Brushless DC exciter energizes the 4-pole rotor field winding; rotation at 1,500 RPM induces 50 Hz voltage in water-cooled stator windings.',
      context: 'Isolated-phase bus ducts feed the exterior step-up switchyard and 400 kV transmission grid.'
    },
    elements: [
      'Gas-tight ribbed outer stator frame with top hydrogen coolers',
      'Laminated silicon-steel stator core & water-cooled copper end windings',
      'Forged 4-pole electromagnetic rotor with retaining rings',
      'Brushless rotating exciter & isolated-phase bus terminals'
    ],
    connections: ['steam-turbine', 'turbine-hall', 'switchyard'],
    getStatusText: (s) => `${s.electricalPowerMW} MWe • ${s.generatorFreqHz.toFixed(2)} Hz`,
    getParams: (s) => [
      ['Gross / Net Power', `${s.electricalPowerMW} / ${s.netElectricalMW.toFixed(0)} MWe`],
      ['Grid Frequency', `${s.generatorFreqHz.toFixed(2)} Hz`],
      ['Apparent / Reactive', `${s.genMVA} MVA / ${s.genMvar} Mvar`],
      ['Stator Current', `${s.statorCurrentKA.toFixed(1)} kA`]
    ]
  },
  'msr': {
    title: 'Moisture Separator Reheater (MSR)',
    shortLabel: 'MSR',
    code: 'PWR-10',
    system: 'secondary',
    sceneId: 'msr',
    beginner: {
      purpose: 'Removes water droplets from steam leaving the High-Pressure turbine and reheats the steam before it enters the Low-Pressure turbine.',
      principle: 'Wet steam passes through zig-zag chevron plates that trap droplets, then flows across hot steam-filled tubes that superheat the dried steam.',
      context: 'Protects LP turbine blades from water droplet erosion and boosts Rankine cycle efficiency.'
    },
    technical: {
      purpose: 'Horizontal combined mechanical chevron separator and two-stage shell-and-tube superheater positioned between HP exhaust and LP turbine inlets.',
      principle: 'Wet HP exhaust (~12% moisture) passes through chevron impingement vanes (<1% moisture) and traverses extraction and live-steam reheater tube bundles.',
      context: 'Separated moisture drains back to the regenerative feedwater heating train.'
    },
    elements: [
      'Horizontal cylindrical pressure vessel with lower wet-steam manifold',
      'Chevron-vane moisture separator banks & bottom condensate drain',
      'Two-stage U-tube reheater tube bundles',
      'Top superheated steam outlet nozzles feeding LP turbines'
    ],
    connections: ['steam-turbine', 'turbine-hall', 'steam-generator'],
    getStatusText: (s) => `${s.msrReheatTempC.toFixed(1)}°C Reheat`,
    getParams: (s) => [
      ['Reheat Temp', `${s.msrReheatTempC.toFixed(1)} °C`],
      ['Main Steam Temp', `${s.steamTempC.toFixed(1)} °C`],
      ['Steam Flow', `${s.steamFlowKgS} kg/s`],
      ['Cycle Gain', '+2.5% eff']
    ]
  },
  'cooling-tower': {
    title: 'Hyperbolic Cooling Tower & Outfall Basin',
    shortLabel: 'Cooling Tower',
    code: 'PWR-11',
    system: 'cooling',
    sceneId: 'cooling-tower',
    beginner: {
      purpose: 'Cools down warm water coming from the turbine condenser so it can be reused continuously, releasing clean water vapor into the sky.',
      principle: 'Warm water sprays over fill packing inside the tower. Rising outside air cools the falling droplets by evaporation into the cold collection basin.',
      context: 'The white plume is strictly pure water vapor—not smoke or radiation—and basin water continuously recirculates via CWP-1 and CWP-2.'
    },
    technical: {
      purpose: 'Natural-draft wet evaporative hyperbolic cooling tower rejecting ~2,050 MWth of condenser waste heat to the atmosphere.',
      principle: 'Buoyancy-driven counter-flow air enters through diagonal columns across film-fill packing against sprayed warm condenser return water, returning chilled water via cold basin.',
      context: 'Maintains condenser vacuum and basin inventory via automatic evaporation makeup control.'
    },
    elements: [
      'Thin-shell reinforced concrete hyperbolic veil & diagonal X-columns',
      'Central riser standpipe & radial spray distribution headers',
      'Counter-flow fill packing deck & drift eliminators',
      'Cold-water collection basin, CWP intake & outfall discharge pipes'
    ],
    connections: ['turbine-hall', 'plant'],
    getStatusText: (s) => `${s.coolingOutletTempC.toFixed(1)}→${s.coolingInletTempC.toFixed(1)}°C • ${s.coolingFlowM3S.toFixed(0)} m³/s`,
    getParams: (s) => [
      ['Heat Rejected', `${s.heatRejectedMW} MWth`],
      ['Outfall / Return', `${s.coolingOutletTempC.toFixed(1)}°C → ${s.coolingInletTempC.toFixed(1)}°C`],
      ['Circulating Flow', `${s.coolingFlowM3S.toFixed(1)} m³/s`],
      ['Basin / Evap', `${s.basinLevelPct.toFixed(1)}% / ${s.evaporationM3S.toFixed(2)} m³/s`]
    ]
  },
  'auxiliary': {
    title: 'Auxiliary, CVCS & Spent Fuel Building',
    shortLabel: 'Aux / CVCS',
    code: 'PWR-12',
    system: 'auxiliary',
    sceneId: 'plant',
    beginner: {
      purpose: 'Supports reactor chemistry, coolant purification, spent fuel pool cooling, and emergency backup diesel power.',
      principle: 'Continuously purifies and adjusts boron concentration in primary water while keeping spent fuel pools cooled and filtered.',
      context: 'Also houses plant HVAC filtration, the 22 m exhaust stack, and redundant Emergency Diesel Generators (EDG-A and EDG-B).'
    },
    technical: {
      purpose: 'Safety-related Nuclear Auxiliary Island housing the Chemical and Volume Control System (CVCS), Spent Fuel Pool (SFP) cooling train, HVAC/RMS stack, and Emergency Diesel Generators.',
      principle: 'Letdown flow cools and demineralizes primary coolant before returning via positive-displacement charging pumps to regulate pressurizer inventory and soluble boron concentration.',
      context: 'Provides Class 1E standby AC power (EDG-A/B) and maintains spent fuel pool temperature near 31.4 °C.'
    },
    elements: [
      'CVCS charging/letdown pumps & Volume Control Tank (VCT)',
      'Boron Thermal Regeneration & boric acid makeup tanks',
      'Spent Fuel Pool cooling heat exchangers & filtration train',
      'Safety HVAC unit, 22 m monitored ventilation stack & EDG-A/B bays'
    ],
    connections: ['reactor-building', 'reactor', 'pressurizer'],
    getStatusText: (s) => `${s.boronPpm} ppm B • SFP ${s.sfpTempC.toFixed(1)}°C`,
    getParams: (s) => [
      ['Charging / Letdown', `${s.chargingFlowKgS.toFixed(1)} / ${s.letdownFlowKgS.toFixed(1)} kg/s`],
      ['RCS Boron / VCT', `${s.boronPpm} ppm / ${s.vctLevelPct.toFixed(0)}%`],
      ['SFP Temp / Level', `${s.sfpTempC.toFixed(1)}°C / ${s.sfpLevelPct.toFixed(1)}%`],
      ['EDG-A / EDG-B', `${s.edgAStatus} / ${s.edgBStatus}`]
    ]
  },
  'switchyard': {
    title: 'Main Step-Up Transformer & 400 kV Switchyard',
    shortLabel: 'Switchyard',
    code: 'PWR-13',
    system: 'electrical',
    sceneId: 'plant',
    beginner: {
      purpose: 'Steps up electricity from the generator to ultra-high voltage so it can travel long distances across the power grid efficiently.',
      principle: 'Large oil-cooled step-up transformers boost 24 kV generator power to 400 kV and feed overhead transmission pylons via circuit breaker 52G.',
      context: 'Breaker 52G protects both the generator and transmission grid by isolating faults within milliseconds.'
    },
    technical: {
      purpose: 'Exterior Generator Step-Up (GSU) transformer bank (24 kV → 400 kV), HV porcelain bushings, isolated-phase bus ducts, and 400 kV transmission take-off bay.',
      principle: 'Three-phase oil-immersed forced-air/oil-cooled (OFAF) transformer bank stepped up via 52G synchronizing breaker onto the 400 kV transmission grid.',
      context: 'Supplies station unit auxiliary transformers and exports net electrical output to the regional transmission network.'
    },
    elements: [
      'Main Generator Step-Up (GSU) oil-cooled transformer & radiator banks',
      '24 kV isolated-phase bus ducts from Turbine Hall generator',
      '400 kV porcelain bushings, SF6 breaker 52G & surge arresters',
      'Lattice HV transmission take-off pylon & overhead conductors'
    ],
    connections: ['generator', 'turbine-hall', 'auxiliary'],
    getStatusText: (s) => `${s.gridVoltageKV.toFixed(0)} kV • 52G ${s.gridBreakerClosed ? 'CLOSED' : 'OPEN'}`,
    getParams: (s) => [
      ['Grid Bus Voltage', `${s.gridVoltageKV.toFixed(1)} kV`],
      ['Breaker 52G', `${s.gridBreakerClosed ? 'CLOSED (SYNC)' : 'OPEN (ISOL)'}`],
      ['Net Export / Aux', `${s.netElectricalMW.toFixed(0)} / ${s.auxLoadMW.toFixed(0)} MWe`],
      ['Capacity Factor', `${s.capacityFactorPct.toFixed(1)} %`]
    ]
  }
};

export const PLANT_VIEWPOINTS = [
  { id: 'iso', name: 'Isometric View', pos: [52, 34, 62], target: [6, 10, 0] },
  { id: 'overview', name: 'Site Overview', pos: [4, 24, 66], target: [4, 6, 0] },
  { id: 'primary', name: 'Primary Loop', pos: [-11, 14, 24], target: [-18, 8.5, 0] },
  { id: 'containment', name: 'Containment', pos: [-6, 18, 30], target: [-18, 9, 0] },
  { id: 'turbine', name: 'Turbine Hall', pos: [14, 13, 25], target: [7.5, 5.5, 0] },
  { id: 'cooling', name: 'Cooling & Outfall', pos: [42, 16, 28], target: [32, 8, -1] },
  { id: 'aux', name: 'Aux & Switchyard', pos: [-6, 20, 38], target: [-6, 6, 1] },
  { id: 'top', name: 'Top Plan', pos: [4, 74, 10], target: [4, 2, 0] }
];
