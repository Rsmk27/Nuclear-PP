// Engineering Encyclopedia Metadata, Component Catalog & Plant Viewpoints
export const SYSTEM_COLORS = {
  primary: { label: 'Primary Circuit', hex: '#d64527', badgeBg: 'bg-orange-100', badgeText: 'text-orange-800' },
  secondary: { label: 'Secondary Circuit', hex: '#d9941e', badgeBg: 'bg-amber-100', badgeText: 'text-amber-800' },
  cooling: { label: 'Cooling Circuit', hex: '#2e78b8', badgeBg: 'bg-sky-100', badgeText: 'text-sky-800' },
  structural: { label: 'Plant Structure', hex: '#475569', badgeBg: 'bg-slate-200', badgeText: 'text-slate-700' },
  electrical: { label: 'Electrical System', hex: '#15803d', badgeBg: 'bg-emerald-100', badgeText: 'text-emerald-800' }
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
    code: 'PWR-00',
    system: 'structural',
    sceneId: 'plant',
    beginner: {
      purpose: 'Converts energy released by controlled nuclear fission into reliable, carbon-free electricity using three separate water/steam loops.',
      principle: 'Hot pressurized water heated in the reactor transfers heat to a second loop to make steam. That steam spins a turbine-generator, and a third cooling loop condenses the steam back into water.',
      context: 'Keeping the three loops physically separated ensures that water touching the nuclear fuel stays safely sealed inside the heavily reinforced Reactor Building.'
    },
    technical: {
      purpose: 'Three-circuit Pressurized Water Reactor (PWR) thermal power station designed to generate ~1,050 MWe net electrical output from ~3,100 MWth core thermal power.',
      principle: 'Operates on a closed pressurized liquid primary loop (15.5 MPa, subcooled to suppress bulk boiling), a Rankine-cycle secondary steam loop with moisture separation & reheat (6.8 MPa), and an evaporative tertiary cooling circuit.',
      context: 'Defense-in-depth containment separates the Nuclear Steam Supply System (NSSS) inside the prestressed concrete containment from the non-radioactive Turbine Island and cooling heat sink.'
    },
    elements: [
      'Reactor Containment Building housing the NSSS',
      'Turbine Hall containing HP/LP turbines, MSR, condenser & generator',
      'Hyperbolic natural-draft Cooling Tower & circulation pump house',
      'Auxiliary / Fuel Handling Building & main step-up switchyard'
    ],
    connections: ['reactor-building', 'turbine-hall', 'cooling-tower'],
    getParams: (s) => [
      ['Thermal Power', `${s.thermalPowerMW} MWth`],
      ['Electric Output', `${s.electricalPowerMW} MWe`],
      ['Primary Pressure', `${s.primaryPressureMPa} MPa`],
      ['Thermal Efficiency', `~33.8%`]
    ]
  },
  'reactor-building': {
    title: 'Reactor Containment Building',
    code: 'PWR-01',
    system: 'structural',
    sceneId: 'reactor-building',
    beginner: {
      purpose: 'A massive steel-lined concrete dome that completely encloses the reactor and primary loop to protect both people and the environment.',
      principle: 'Thick reinforced concrete walls absorb radiation and resist extreme outside forces, while an airtight steel liner prevents radioactive steam from escaping even during an accident.',
      context: 'Houses the reactor vessel, steam generators, pressurizer, coolant pumps, refueling pool, and a circular polar crane overhead for maintenance.'
    },
    technical: {
      purpose: 'Final fission-product barrier engineered to withstand internal design-basis LOCA overpressure (~0.45 MPa), seismic loads, and external impact hazards.',
      principle: 'Prestressed cylindrical concrete shell with hemispherical dome, internal welded carbon-steel leak-tight liner, biological shield walls, and overhead containment spray headers for post-accident depressurization.',
      context: 'Maintains slight negative pressure during normal operation; primary steam and feedwater lines exit through double-isolated containment penetrations.'
    },
    elements: [
      'Prestressed reinforced concrete cylindrical shell & hemispherical dome',
      'Airtight internal steel containment liner & biological shield wall',
      '360° rotating Polar Overhead Crane on ring girder',
      'Refueling cavity, operating deck & NSSS equipment bays'
    ],
    connections: ['reactor', 'steam-generator', 'pressurizer', 'rcp'],
    getParams: (s) => [
      ['Wall Thickness', `~1.2 m concrete`],
      ['Dome Height', `~65 m`],
      ['Primary Temp', `${s.primaryHotTempC} °C`],
      ['Design Pressure', `0.45 MPa`]
    ]
  },
  'reactor': {
    title: 'Reactor Pressure Vessel (RPV)',
    code: 'PWR-02',
    system: 'primary',
    sceneId: 'reactor',
    beginner: {
      purpose: 'The heavy steel tank at the heart of the plant where uranium fuel heats water through controlled nuclear fission.',
      principle: 'Cold pressurized water enters near the top, flows down along the vessel wall, then rises through the nuclear fuel core where it absorbs intense heat before exiting to the steam generators.',
      context: 'Control rods move up and down from the top lid to smoothly control the nuclear chain reaction—raising power when withdrawn and shutting down the reactor when inserted.'
    },
    technical: {
      purpose: 'High-integrity forged low-alloy steel pressure boundary housing the nuclear core, core internals, and control rod drive interfaces at 15.5 MPa.',
      principle: 'Subcooled borated light water serves as both moderator and coolant. Coolant traverses the annular downcomer between vessel wall and core barrel, enters the lower plenum, and flows upward across fuel assemblies.',
      context: 'Clad internally with austenitic stainless steel to resist corrosion; closure head studs allow unbolting during 18-month refueling outages.'
    },
    elements: [
      'Forged steel cylindrical shell & hemispherical lower head (~220 mm thick)',
      'Removable bolted upper closure head with CRDM housings',
      'Core barrel, thermal shield & upper/lower core support plates',
      'Fuel assembly lattice & movable control rod clusters'
    ],
    connections: ['fuel-assembly', 'steam-generator', 'rcp', 'pressurizer'],
    getParams: (s) => [
      ['Thermal Output', `${s.thermalPowerMW} MWth`],
      ['Outlet / Inlet', `${s.primaryHotTempC}°C / ${s.primaryColdTempC}°C`],
      ['Operating Pressure', `${s.primaryPressureMPa} MPa`],
      ['Control Rods In', `${s.controlRodInsertionPct}%`]
    ]
  },
  'fuel-assembly': {
    title: 'PWR Fuel Assembly',
    code: 'PWR-03',
    system: 'primary',
    sceneId: 'fuel-assembly',
    beginner: {
      purpose: 'Holds slender metal tubes packed with uranium dioxide ceramic pellets that produce heat inside the reactor core.',
      principle: 'Water flows upward through tiny channels between the fuel rods, carrying away heat produced as uranium atoms split. Control rods can slide into empty guide tubes to slow the reaction.',
      context: 'A full PWR core typically contains 157 to 193 of these square assemblies arranged side-by-side inside the reactor core barrel.'
    },
    technical: {
      purpose: 'Precision structural lattice (typically 17×17 rod array) maintaining exact fuel-to-moderator geometry, heat transfer clearance, and guide paths for Rod Cluster Control Assemblies (RCCAs).',
      principle: 'Sintered UO₂ pellets (3–5% U-235 enrichment) are sealed inside zirconium-alloy cladding tubes pressurized with helium; spacer grids with mixing vanes enhance convective heat transfer and prevent departure from nucleate boiling (DNB).',
      context: 'Acts as the first two fission-product barriers (ceramic pellet matrix and leak-tight Zircaloy cladding).'
    },
    elements: [
      'Zirconium-alloy fuel cladding rods containing UO₂ ceramic pellets',
      'Inconel / Zircaloy spacer grids with flow-mixing vanes',
      'Top & bottom stainless-steel tie nozzles with hold-down springs',
      'Control rod guide thimbles & movable neutron-absorber spider (RCCA)'
    ],
    connections: ['reactor'],
    getParams: (s) => [
      ['Assembly Height', `~4.1 m`],
      ['Pellet Enrichment', `3.5 – 4.9% U-235`],
      ['Rod Insertion', `${s.controlRodInsertionPct}%`],
      ['Core Coolant', `${s.primaryHotTempC} °C`]
    ]
  },
  'steam-generator': {
    title: 'Vertical U-Tube Steam Generator',
    code: 'PWR-04',
    system: 'primary',
    sceneId: 'steam-generator',
    beginner: {
      purpose: 'Acts as a giant heat exchanger that boils clean secondary water into high-pressure steam using heat from the primary reactor water.',
      principle: 'Hot pressurized reactor water flows up and back down through thousands of inverted U-shaped metal tubes. Clean water surrounding the outside of the tubes boils into steam without ever mixing with reactor water.',
      context: 'Forms the vital boundary between the radioactive primary circuit and the clean secondary turbine steam circuit.'
    },
    technical: {
      purpose: 'Shell-and-tube vertical inverted U-tube heat exchanger transferring ~1,000–1,550 MWth per unit from primary subcooled water to saturated secondary steam.',
      principle: 'Primary fluid enters the hemispherical inlet plenum, traverses alloy-690 U-tubes, and exits via the outlet plenum. Secondary feedwater flows down the annular downcomer, boils across the tube bundle, and passes through primary cyclone separators and chevron dryers to achieve >99.75% steam quality.',
      context: 'High-pressure steam exits the top outlet nozzle to the HP turbine, while cooled primary coolant returns to the Reactor Coolant Pump.'
    },
    elements: [
      'Divided hemispherical primary channel head & forged tubesheet',
      'Thousands of corrosion-resistant Alloy-690 inverted U-tubes',
      'Secondary shell wrapper & annular feedwater distribution ring',
      'Primary swirl-vane moisture separators & secondary chevron dryers'
    ],
    connections: ['reactor', 'rcp', 'steam-turbine', 'pressurizer'],
    getParams: (s) => [
      ['Primary In / Out', `${s.primaryHotTempC}°C → ${s.primaryColdTempC}°C`],
      ['Steam Temp', `${s.steamTempC} °C`],
      ['Steam Pressure', `${s.steamPressureMPa} MPa`],
      ['Steam Flow', `${s.steamFlowKgS} kg/s`]
    ]
  },
  'pressurizer': {
    title: 'Pressurizer',
    code: 'PWR-05',
    system: 'primary',
    sceneId: 'pressurizer',
    beginner: {
      purpose: 'Keeps the primary reactor water under very high pressure so it stays liquid and never boils, even above 320°C.',
      principle: 'The tank is partly filled with water and topped with a cushion of steam. Electric heaters at the bottom boil more water to raise pressure, while a cool water spray at the top condenses steam to lower pressure.',
      context: 'Connected directly to a primary hot leg pipe via the surge line so it can absorb water expansion and contraction as reactor temperature changes.'
    },
    technical: {
      purpose: 'Primary coolant pressure control and surge volume vessel maintaining system pressure at ~15.5 MPa—well above the saturation pressure corresponding to core exit temperature.',
      principle: 'Maintains saturated water-steam equilibrium (~60% liquid, ~40% steam). Proportional and backup immersion heaters increase vapor pressure during out-surges; cold-leg spray nozzles condense steam during in-surges; top PORVs and spring-loaded safety valves guard against overpressure.',
      context: 'Essential for maintaining subcooling margin in the reactor core and preventing pump cavitation.'
    },
    elements: [
      'Vertical forged steel pressure vessel with surge line nozzle',
      'Bottom bank of proportional & backup electric immersion heaters',
      'Saturated water/steam interface cushion',
      'Top cold-leg spray nozzle & PORV/safety relief valve manifold'
    ],
    connections: ['reactor', 'steam-generator', 'rcp'],
    getParams: (s) => [
      ['System Pressure', `${s.primaryPressureMPa} MPa`],
      ['Saturation Temp', `~345 °C`],
      ['Water / Steam', `60% / 40%`],
      ['Subcooling Margin', `${(345 - s.primaryHotTempC).toFixed(1)} °C`]
    ]
  },
  'rcp': {
    title: 'Reactor Coolant Pump (RCP)',
    code: 'PWR-06',
    system: 'primary',
    sceneId: 'rcp',
    beginner: {
      purpose: 'A powerful vertical water pump that continuously pushes pressurized coolant around the primary loop from the steam generator back into the reactor.',
      principle: 'A large electric motor at the top spins a shaft connected to a heavy impeller wheel at the bottom, forcing enormous volumes of water through the pipes.',
      context: 'Includes a heavy metal flywheel so that even if electrical power is lost, the pump keeps coasting smoothly to maintain core cooling.'
    },
    technical: {
      purpose: 'Vertical, single-stage centrifugal shaft-seal pump providing high-flow forced circulation (~17,500 kg/s total primary loop flow) against hydraulic circuit resistance.',
      principle: 'Top induction motor (~6–8 MW) drives an anti-reverse flywheel and vertical shaft through a three-stage controlled-leakage mechanical seal package and thermal barrier into a cast austenitic stainless-steel volute casing.',
      context: 'Positioned in the cold leg (lowest primary temperature) to maximize net positive suction head (NPSH) and prevent cavitation.'
    },
    elements: [
      'Upper vertical induction motor with cooling shroud & flywheel',
      'Three-stage mechanical shaft seal & thermal barrier heat exchanger',
      'Forged pump shaft & radial-flow mixed impeller',
      'Cast stainless-steel volute casing with bottom suction & side discharge'
    ],
    connections: ['steam-generator', 'reactor', 'pressurizer'],
    getParams: (s) => [
      ['Loop Mass Flow', `${s.primaryFlowKgS} kg/s`],
      ['Suction Temp', `${s.primaryColdTempC} °C`],
      ['Pump Head', `~90 m`],
      ['Motor Rating', `~6.5 MW`]
    ]
  },
  'turbine-hall': {
    title: 'Turbine Hall (Turbine Island)',
    code: 'PWR-07',
    system: 'secondary',
    sceneId: 'turbine-hall',
    beginner: {
      purpose: 'The industrial building that houses the steam turbines, generator, condenser, and pumps that convert steam energy into electricity.',
      principle: 'Clean high-pressure steam enters from the reactor building, spins the turbines and generator, gets condensed back into liquid water at the bottom, and is pumped back to the steam generators.',
      context: 'Completely separated from the reactor building; none of the water or steam inside the turbine hall touches the nuclear fuel.'
    },
    technical: {
      purpose: 'Conventional secondary Rankine-cycle power conversion facility housing the tandem-compound turbine-generator set, moisture separation/reheat vessels, surface condenser, and regenerative feedwater heating train.',
      principle: 'Steam expands through a double-flow HP turbine, undergoes moisture removal and superheating in twin MSRs, expands through multi-stage LP turbines into a deep-vacuum surface condenser (~5 kPa), and returns via condensate and feedwater pumps.',
      context: 'Mounted on a vibration-isolated reinforced concrete turbine pedestal with a heavy overhead gantry bridge crane.'
    },
    elements: [
      'HP & double-flow LP steam turbines on a common shaft line',
      'Twin horizontal Moisture Separator Reheaters (MSRs)',
      'Hydrogen-cooled synchronous Electric Generator & Exciter',
      'Under-slung Surface Condenser, Feedwater Pumps & Bridge Crane'
    ],
    connections: ['steam-turbine', 'msr', 'generator', 'cooling-tower', 'steam-generator'],
    getParams: (s) => [
      ['Steam Flow', `${s.steamFlowKgS} kg/s`],
      ['Shaft Speed', `${s.turbineRpm} RPM`],
      ['Condenser Vacuum', `${s.condenserPressureKPa} kPa`],
      ['Electric Output', `${s.electricalPowerMW} MWe`]
    ]
  },
  'steam-turbine': {
    title: 'Steam Turbine (HP & LP Stages)',
    code: 'PWR-08',
    system: 'secondary',
    sceneId: 'steam-turbine',
    beginner: {
      purpose: 'Extracts energy from rushing steam by pushing against thousands of curved precision blades to spin a massive central steel shaft.',
      principle: 'High-pressure steam hits smaller blades in the High-Pressure section first, expands, gets dried and reheated, and then pushes much larger blades in the Low-Pressure sections.',
      context: 'Directly bolted to the Electric Generator shaft so both spin together at an exact grid-synchronized speed (1,500 RPM for 50 Hz).'
    },
    technical: {
      purpose: 'Multi-stage tandem-compound reaction/impulse steam turbine converting thermal enthalpy of saturated/reheated steam into rotational mechanical torque.',
      principle: 'Double-flow HP cylinder balances axial thrust while expanding steam from ~6.8 MPa to ~1.0 MPa; after MSR reheat, steam expands across double-flow LP cylinders with long twisted last-stage airfoil blades down to ~5 kPa condenser vacuum.',
      context: 'Steam admission stop and governor valves regulate mass flow and prevent overspeed during grid load rejection.'
    },
    elements: [
      'Split cast-steel HP & LP turbine casings with steam admission valves',
      'Forged alloy-steel central rotor shaft & bearings',
      'Progressive bladed rotor disks (compact HP to huge LP exhaust blades)',
      'Crossover piping & downward exhaust hood to the condenser'
    ],
    connections: ['steam-generator', 'msr', 'generator', 'turbine-hall'],
    getParams: (s) => [
      ['Inlet Steam', `${s.steamTempC}°C / ${s.steamPressureMPa} MPa`],
      ['Rotational Speed', `${s.turbineRpm} RPM`],
      ['Exhaust Pressure', `${s.condenserPressureKPa} kPa`],
      ['Steam Flow', `${s.steamFlowKgS} kg/s`]
    ]
  },
  'generator': {
    title: 'Synchronous Electric Generator',
    code: 'PWR-09',
    system: 'electrical',
    sceneId: 'generator',
    beginner: {
      purpose: 'Turns the spinning mechanical motion of the steam turbine into high-voltage alternating current (AC) electricity for the power grid.',
      principle: 'A powerful electromagnet (the rotor) spins rapidly inside stationary coils of thick copper wire (the stator), inducing an electric current through electromagnetic induction.',
      context: 'Filled with pressurized hydrogen gas inside its sealed casing to carry heat away from the copper windings efficiently without causing high wind friction.'
    },
    technical: {
      purpose: '4-pole, 3-phase synchronous AC turbo-generator (~1,200 MVA apparent power rating) converting turbine shaft power into grid-synchronized electricity at ~24 kV.',
      principle: 'A brushless DC exciter energizes the forged-steel 4-pole rotor field winding; rotation at 1,500 RPM induces 50 Hz three-phase voltage in water-cooled stator bar windings surrounded by pressurized hydrogen gas coolers.',
      context: 'Isolated-phase bus ducts deliver generator output to the exterior main step-up transformer (24 kV → 400 kV transmission grid).'
    },
    elements: [
      'Gas-tight ribbed outer stator frame with top hydrogen coolers',
      'Laminated silicon-steel stator core & water-cooled copper end windings',
      'Forged 4-pole electromagnetic rotor with retaining rings',
      'Brushless rotating exciter & high-voltage output bus terminals'
    ],
    connections: ['steam-turbine', 'turbine-hall'],
    getParams: (s) => [
      ['Electrical Output', `${s.electricalPowerMW} MWe`],
      ['Sync Speed', `${s.turbineRpm} RPM`],
      ['Grid Frequency', `${s.generatorFreqHz} Hz`],
      ['Terminal Voltage', `~24 kV AC`]
    ]
  },
  'msr': {
    title: 'Moisture Separator Reheater (MSR)',
    code: 'PWR-10',
    system: 'secondary',
    sceneId: 'msr',
    beginner: {
      purpose: 'Removes water droplets from steam leaving the High-Pressure turbine and reheats the steam before it enters the Low-Pressure turbine.',
      principle: 'Wet steam passes through zig-zag metal plates that trap water droplets, then flows across hot steam-filled tubes that superheat the dried steam.',
      context: 'Protects the giant Low-Pressure turbine blades from water droplet erosion and boosts overall plant efficiency.'
    },
    technical: {
      purpose: 'Horizontal combined mechanical separator and two-stage shell-and-tube superheater positioned between HP exhaust and LP turbine inlets.',
      principle: 'Wet HP exhaust (~12% moisture) passes upward through chevron-vane inertial impingement separators (reducing moisture below 1%), then traverses Stage-1 (extraction steam) and Stage-2 (live main steam) finned U-tube reheater bundles to achieve ~50–60°C superheat.',
      context: 'Separated moisture drains to the feedwater heating train, recovering thermal energy.'
    },
    elements: [
      'Horizontal cylindrical pressure vessel with lower wet-steam manifold',
      'Chevron-vane moisture separator banks & bottom condensate drain',
      'Two-stage U-tube reheater tube bundles (extraction & live steam)',
      'Top superheated steam outlet nozzles feeding LP turbines'
    ],
    connections: ['steam-turbine', 'turbine-hall', 'steam-generator'],
    getParams: (s) => [
      ['Inlet Moisture', `~12% wet steam`],
      ['Outlet Quality', `Superheated dry`],
      ['Reheat Temp', `${(s.steamTempC - 18).toFixed(1)} °C`],
      ['Efficiency Gain', `+2.5% cycle`]
    ]
  },
  'cooling-tower': {
    title: 'Hyperbolic Cooling Tower',
    code: 'PWR-11',
    system: 'cooling',
    sceneId: 'cooling-tower',
    beginner: {
      purpose: 'Cools down warm water coming from the turbine condenser so it can be reused continuously, releasing harmless water vapor into the sky.',
      principle: 'Warm water is sprayed over a honeycomb fill layer inside the tower. Cool outside air enters at the bottom, rises naturally like a chimney, cools the falling water by evaporation, and exits as a white cloud of pure water vapor.',
      context: 'The iconic curved shape creates a strong natural updraft with no fans needed—and the white plume is strictly clean water vapor, never smoke or radiation.'
    },
    technical: {
      purpose: 'Natural-draft wet evaporative cooling tower rejecting ~2,050 MWth of low-grade waste heat from the tertiary cooling-water circuit to the atmosphere.',
      principle: 'Buoyancy-driven airflow enters through perimeter diagonal support columns, moves counter-current through PVC film-fill packing against sprayed warm condenser return water (~32°C), cools it via latent heat of evaporation (~2% makeup), and collects chilled water (~22°C) in the cold basin.',
      context: 'Hyperbolic concrete geometry maximizes structural shell stiffness against wind loads while accelerating the internal updraft plume.'
    },
    elements: [
      'Thin-shell reinforced concrete hyperbolic veil & diagonal X-columns',
      'Central water riser standpipe & radial spray distribution headers',
      'Counter-flow fill packing deck & upper drift eliminators',
      'Base cold-water collection basin & circulation pump intake'
    ],
    connections: ['turbine-hall', 'plant'],
    getParams: (s) => [
      ['Heat Rejected', `${s.heatRejectedMW} MWth`],
      ['Water In / Out', `${s.coolingOutletTempC}°C → ${s.coolingInletTempC}°C`],
      ['Circulating Flow', `${s.coolingFlowM3S} m³/s`],
      ['Tower Height', `~150 m`]
    ]
  }
};

/* Guided camera viewpoints for the Complete Plant & generic presets for individual models */
export const PLANT_VIEWPOINTS = [
  { id: 'iso', name: 'Complete Plant Isometric', pos: [52, 34, 62], target: [6, 10, 0] },
  { id: 'front', name: 'Cutaway Front Elevation', pos: [2, 14, 58], target: [2, 7, 0] },
  { id: 'side', name: 'East Side Profile', pos: [64, 18, 6], target: [4, 7, 0] },
  { id: 'top', name: 'Site Plan Top View', pos: [2, 72, 12], target: [2, 4, 0] },
  { id: 'primary', name: 'Reactor Building Cutaway', pos: [-11, 14, 24], target: [-18, 8.5, 0] },
  { id: 'secondary', name: 'Turbine Hall & Generator', pos: [14, 13, 25], target: [7, 5.5, 0] },
  { id: 'cooling', name: 'Cooling Tower & Tertiary Loop', pos: [40, 18, 30], target: [31, 11, -2] }
];
