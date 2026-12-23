// Full-Plant PWR Nuclear Power Plant Physics, Telemetry & ISA-18.1 Alarm Simulation Engine
// Coupled 2-Loop 3100 MWth / 1050 MWe Gross (1002 MWe Net) Pressurized Water Reactor Model

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const safeNum = (val, fallback = 0) =>
  typeof val === 'number' && Number.isFinite(val) ? val : fallback;

export function formatPeriod(sec) {
  if (typeof sec !== 'number' || !Number.isFinite(sec) || Math.abs(sec) >= 900) {
    return 'STABLE';
  }
  const sign = sec >= 0 ? '+' : '';
  return `${sign}${sec.toFixed(1)} s`;
}

export function formatMetric(value, decimals = 1, unit = '', fallback = 0) {
  const num = safeNum(value, fallback);
  const formatted = decimals > 0 ? num.toFixed(decimals) : String(Math.round(num));
  return unit ? `${formatted} ${unit}` : formatted;
}

const INITIAL_DATA = {
  // Core state
  powerFraction: 1.0,
  simTime: 0,
  plantMode: 'MODE 1 • POWER OP',
  scenarioId: 'normal',

  // 1. Reactor Core & Reactivity (NSSS)
  neutronFluxPct: 100.0,
  thermalPowerMW: 3100,
  reactivityPcm: 0.0,
  reactorPeriodSec: 999.9,
  rodBankSteps: 201,
  controlRodInsertionPct: 12,
  boronPpm: 450,
  coreDeltaTC: 34.0,
  fuelCenterlineTempC: 1185.0,
  dnbrEstimate: 2.18,
  tSatPrimaryC: 344.8,
  subcoolingMarginC: 18.8,
  scramActive: false,
  autoControl: true,

  // 2. Primary RCS & Pressurizer
  primaryPressureMPa: 15.5,
  primaryHotTempC: 326.0,
  primaryColdTempC: 292.0,
  primaryFlowKgS: 17500,
  rcp1On: true,
  rcp2On: true,
  rcp1Rpm: 1485,
  rcp2Rpm: 1485,
  loop1FlowPct: 100,
  loop2FlowPct: 100,
  pzrLevelPct: 58.0,
  pzrHeaterKw: 240,
  pzrHeaterMode: 'AUTO',
  pzrSprayPct: 8,
  pzrSprayMode: 'AUTO',

  // 3. Secondary Steam, Turbine & Feedwater
  steamPressureMPa: 6.8,
  steamTempC: 285.0,
  steamFlowKgS: 1720,
  sg1LevelPct: 52.0,
  sg2LevelPct: 52.0,
  steamValvePct: 100,
  msrReheatTempC: 267.0,
  turbineRpm: 1500,
  turbineVibUm: 26,
  turbineIsoEffPct: 88.4,
  condenserPressureKPa: 5.0,
  condenserTempC: 33.0,
  feedwaterTempC: 227.0,
  feedwaterFlowKgS: 1720,
  mfp1On: true,
  mfp2On: true,
  mfp1Rpm: 4950,
  mfp2Rpm: 4950,
  feedPumpPressureMPa: 7.45,

  // 4. Cooling Water & Outfall Sink
  coolingInletTempC: 22.0,
  coolingOutletTempC: 32.0,
  coolingFlowM3S: 48.0,
  heatRejectedMW: 2050,
  cwp1On: true,
  cwp2On: true,
  basinLevelPct: 82.5,
  towerApproachC: 4.2,
  towerRangeC: 10.0,
  evaporationM3S: 0.86,
  makeupM3S: 0.86,
  makeupValveOpen: true,

  // 5. Containment, Safety & Radiation Monitoring
  containmentPressureKPa: 101.3,
  containmentTempC: 28.5,
  containmentHumidityPct: 44.0,
  containmentRadMSvH: 0.002,
  containmentSprayOn: false,
  containmentSprayMode: 'AUTO',
  containmentIsolated: false,
  eccsAccumMPa: 4.20,
  rwstLevelPct: 96.5,

  // 6. Auxiliary, Electrical & KPIs
  chargingFlowKgS: 5.2,
  letdownFlowKgS: 5.2,
  vctLevelPct: 62.0,
  sfpTempC: 31.4,
  sfpLevelPct: 98.2,
  sfpFlowKgS: 110.0,
  edgAStatus: 'STANDBY',
  edgBStatus: 'STANDBY',
  gridBreakerClosed: true,
  gridVoltageKV: 400.0,
  electricalPowerMW: 1050,
  auxLoadMW: 48.0,
  netElectricalMW: 1002.0,
  generatorFreqHz: 50.0,
  genMVA: 1105,
  genMvar: 345,
  statorCurrentKA: 25.5,
  thermalEffPct: 33.9,
  netEfficiencyPct: 32.3,
  heatRateKJ: 10628,
  capacityFactorPct: 100.0,
  availabilityPct: 100.0,
  cumulativeMWh: 12450.0
};

function createAlarms() {
  return {
    RX_TRIP: { id: 'alm-rx-trip', tag: 'RX_TRIP', code: 'RX TRIP', sev: 'crit', active: false, ack: true, label: 'Reactor Protection Trip (SCRAM)' },
    PZR_PRESS: { id: 'alm-pzr-press', tag: 'PZR_PRESS', code: 'PZR PRESS', sev: 'crit', active: false, ack: true, label: 'Pressurizer Pressure Deviation (<14.8 or >16.05 MPa)' },
    SUBCOOL: { id: 'alm-subcool', tag: 'SUBCOOL', code: 'SUBCOOL', sev: 'crit', active: false, ack: true, label: 'Core Subcooling Margin Low (<12.0 °C)' },
    RCP1_TRIP: { id: 'alm-rcp1', tag: 'RCP1_TRIP', code: 'RCP-1 TRP', sev: 'warn', active: false, ack: true, label: 'Reactor Coolant Pump 1 Tripped' },
    RCP2_TRIP: { id: 'alm-rcp2', tag: 'RCP2_TRIP', code: 'RCP-2 TRP', sev: 'warn', active: false, ack: true, label: 'Reactor Coolant Pump 2 Tripped' },
    CORE_DT: { id: 'alm-core-dt', tag: 'CORE_DT', code: 'CORE ΔT', sev: 'warn', active: false, ack: true, label: 'Core Delta-T High (>39.0 °C)' },
    PZR_LVL: { id: 'alm-pzr-lvl', tag: 'PZR_LVL', code: 'PZR LVL', sev: 'warn', active: false, ack: true, label: 'Pressurizer Level Deviation (<30% or >75%)' },
    GEN_52G: { id: 'alm-gen-52g', tag: 'GEN_52G', code: 'GEN 52G', sev: 'warn', active: false, ack: true, label: 'Main Generator Breaker 52G Open' },
    CNMT_PRESS: { id: 'alm-cnmt-press', tag: 'CNMT_PRESS', code: 'CNMT PRESS', sev: 'crit', active: false, ack: true, label: 'Containment Pressure High (>110 kPa)' },
    RMS_RAD: { id: 'alm-rms-rad', tag: 'RMS_RAD', code: 'RMS RAD', sev: 'crit', active: false, ack: true, label: 'Containment Radiation Area Monitor High (>0.05 mSv/h)' }
  };
}

export const SimulationEngine = {
  data: { ...INITIAL_DATA },
  targetPower: 1.0,
  scramElapsed: 0,
  cnmtDrillElapsed: 0,
  lastSampleTime: 0,
  eventSeq: 0,
  history: [],
  events: [],
  alarms: createAlarms(),

  formatPeriod,
  formatMetric,

  init() {
    this.data = { ...INITIAL_DATA };
    this.targetPower = 1.0;
    this.scramElapsed = 0;
    this.cnmtDrillElapsed = 0;
    this.lastSampleTime = 0;
    this.eventSeq = 0;
    this.alarms = createAlarms();
    this.history = [];

    for (let i = -59; i <= 0; i++) {
      const t = +(i * 0.5).toFixed(1);
      const wob = Math.sin(i * 0.35) * 0.25;
      const thMW = Math.round(3100 + wob * 12);
      const elMW = Math.round(1050 + wob * 4);
      const netMW = +(elMW - 48.0).toFixed(1);
      const effPct = +((netMW / thMW) * 100).toFixed(1);
      this.history.push({
        t,
        thMW,
        elMW,
        netMW,
        rodPct: +(88.2 + wob * 0.2).toFixed(1),
        fluxPct: +(100.0 + wob * 0.2).toFixed(1),
        tHot: +(326.0 + wob * 0.35).toFixed(1),
        tCold: +(292.0 + wob * 0.2).toFixed(1),
        pPrim: +(15.5 + wob * 0.03).toFixed(2),
        pSteam: +(6.8 + wob * 0.02).toFixed(2),
        pzrLvl: +(58.0 + wob * 0.5).toFixed(1),
        effPct,
        condKPa: +(5.0 + wob * 0.04).toFixed(2),
        coolOutC: +(32.0 + wob * 0.1).toFixed(1),
        cnmtKPa: +(101.3 + wob * 0.05).toFixed(2)
      });
    }

    this.events = [];
    this.logEvent('INFO', 'RPCS', 'Control Rod Bank D in AUTO (201/228 steps).');
    this.logEvent('INFO', '52G', 'Main Generator synchronized on 400.0 kV grid bus.');
    this.logEvent('INFO', 'RCS', 'RCP-1 & RCP-2 nominal at 1485 RPM; Subcooling +18.8 °C.');
    this.logEvent('INFO', 'CNMT', 'Containment atmospheric integrity normal (101.3 kPa, 28.5 °C).');
    this.logEvent('INFO', 'MCR', 'Unit-1 PWR Digital Twin steady at 3100 MWth / 1002.0 MWe net.');
  },

  _formatSimTime(sec) {
    const s = Math.max(0, safeNum(sec, 0));
    const mins = Math.floor(s / 60);
    const rem = (s % 60).toFixed(1).padStart(4, '0');
    return `T+${String(mins).padStart(2, '0')}:${rem}`;
  },

  logEvent(sev, tag, msg) {
    this.events.unshift({
      seq: ++this.eventSeq,
      tStr: this._formatSimTime(this.data.simTime),
      sev,
      tag,
      msg
    });
    if (this.events.length > 80) this.events.length = 80;
  },

  // --- Operator Actions ---

  scram(reason = 'Operator Manual SCRAM Actuated') {
    if (!this.data.scramActive) {
      this.data.scramActive = true;
      this.scramElapsed = 0;
      this.targetPower = 0;
      this.data.gridBreakerClosed = false;
      this.data.reactivityPcm = -3850;
      this.data.reactorPeriodSec = -18.5;
      this.logEvent('CRIT', 'RPCS', reason);
      this.logEvent('CRIT', '52G', 'Turbine Trip & Main Breaker 52G Opened automatically.');
    }
  },

  resetTrip() {
    if (!this.data.scramActive) return;
    this.data.scramActive = false;
    this.data.scenarioId = 'normal';
    this.data.autoControl = true;
    this.targetPower = 0.25;
    this.data.rodBankSteps = 78;
    this.logEvent('OPER', 'RPCS', 'Reactor Trip Reset -> Startup Mode (25% target).');
  },

  toggleAuto(force) {
    const next = typeof force === 'boolean' ? force : !this.data.autoControl;
    this.data.autoControl = next;
    this.logEvent('OPER', 'RODS', `Rod Control switched to ${next ? 'AUTO' : 'MANUAL'}.`);
  },

  moveRods(delta) {
    if (this.data.scramActive) return;
    this.data.autoControl = false;
    const d = Math.round(safeNum(delta, 0));
    this.data.rodBankSteps = clamp(Math.round(this.data.rodBankSteps + d), 0, 228);
    this.targetPower = clamp((this.data.rodBankSteps - 28) / 200, 0, 1);
    this.logEvent('OPER', 'RODS', `Manual rod step ${d > 0 ? '+' : ''}${d} -> ${this.data.rodBankSteps}/228 steps.`);
  },

  setBoron(delta) {
    const d = Math.round(safeNum(delta, 0));
    this.data.boronPpm = clamp(Math.round(this.data.boronPpm + d), 0, 2200);
    if (!this.data.scramActive && !this.data.autoControl) {
      this.targetPower = clamp(this.targetPower - d * 0.0008, 0, 1);
    }
    this.logEvent('OPER', 'CVCS', `RCS Boron adjusted by ${d > 0 ? '+' : ''}${d} ppm -> ${this.data.boronPpm} ppm.`);
  },

  toggleRcp(n) {
    const pumpNum = n === 2 ? 2 : 1;
    const key = pumpNum === 1 ? 'rcp1On' : 'rcp2On';
    this.data[key] = !this.data[key];
    this.logEvent(
      this.data[key] ? 'OPER' : 'WARN',
      `RCP-${pumpNum}`,
      `Reactor Coolant Pump ${pumpNum} ${this.data[key] ? 'STARTED' : 'TRIPPED'}.`
    );
  },

  setPzrHeaterMode(m) {
    if (m !== 'AUTO' && m !== 'ON' && m !== 'OFF') return;
    this.data.pzrHeaterMode = m;
    this.logEvent('OPER', 'PZR-HTR', `Pressurizer Backup Heaters set to ${m}.`);
  },

  setPzrSprayMode(m) {
    if (m !== 'AUTO' && m !== 'ON' && m !== 'OFF') return;
    this.data.pzrSprayMode = m;
    this.logEvent('OPER', 'PZR-SPR', `Pressurizer Spray Valve set to ${m}.`);
  },

  setLoadTarget(pct) {
    if (this.data.scramActive && pct > 0) return;
    const clampedPct = clamp(safeNum(pct, 100), 0, 100);
    this.targetPower = clampedPct / 100;
    this.data.autoControl = true;
    this.logEvent('OPER', 'LOAD', `Plant Load Demand target set to ${Math.round(clampedPct)}%.`);
  },

  toggleBreaker52G() {
    if (this.data.scramActive && !this.data.gridBreakerClosed) {
      this.logEvent('WARN', '52G', 'Breaker 52G close blocked while Reactor Trip is active.');
      return false;
    }
    this.data.gridBreakerClosed = !this.data.gridBreakerClosed;
    this.logEvent(
      this.data.gridBreakerClosed ? 'OPER' : 'WARN',
      '52G',
      `Main Generator Breaker 52G ${this.data.gridBreakerClosed ? 'CLOSED (Synchronized)' : 'OPENED (Load Shed)'}.`
    );
    return true;
  },

  toggleMfp(n) {
    const pumpNum = n === 2 ? 2 : 1;
    const key = pumpNum === 1 ? 'mfp1On' : 'mfp2On';
    this.data[key] = !this.data[key];
    this.logEvent(
      this.data[key] ? 'OPER' : 'WARN',
      `MFP-${pumpNum}`,
      `Main Feedwater Pump ${pumpNum} ${this.data[key] ? 'STARTED' : 'STOPPED'}.`
    );
  },

  toggleCwp(n) {
    const pumpNum = n === 2 ? 2 : 1;
    const key = pumpNum === 1 ? 'cwp1On' : 'cwp2On';
    this.data[key] = !this.data[key];
    this.logEvent(
      this.data[key] ? 'OPER' : 'WARN',
      `CWP-${pumpNum}`,
      `Circulating Water Pump ${pumpNum} ${this.data[key] ? 'STARTED' : 'STOPPED'}.`
    );
  },

  toggleMakeup() {
    this.data.makeupValveOpen = !this.data.makeupValveOpen;
    this.logEvent(
      'OPER',
      'CWT-MU',
      `Cooling Basin Makeup Valve ${this.data.makeupValveOpen ? 'OPENED' : 'CLOSED'}.`
    );
  },

  toggleContainmentSpray(mode) {
    if (mode === 'AUTO' || mode === 'ON' || mode === 'OFF') {
      this.data.containmentSprayMode = mode;
    } else {
      this.data.containmentSprayMode = this.data.containmentSprayMode === 'ON' ? 'AUTO' : 'ON';
    }
    this.data.containmentSprayOn = this.data.containmentSprayMode === 'ON';
    this.logEvent('OPER', 'CS-SPR', `Containment Spray set to ${this.data.containmentSprayMode}.`);
  },

  toggleContainmentIsolation() {
    this.data.containmentIsolated = !this.data.containmentIsolated;
    this.logEvent(
      this.data.containmentIsolated ? 'WARN' : 'OPER',
      'CNMT-ISO',
      `Containment Isolation Valves ${this.data.containmentIsolated ? 'ISOLATED (CLOSED)' : 'NORMAL (OPEN)'}.`
    );
  },

  toggleEdg(unit) {
    const key = unit === 'B' || unit === 2 ? 'edgBStatus' : 'edgAStatus';
    const label = key === 'edgAStatus' ? 'EDG-A' : 'EDG-B';
    this.data[key] = this.data[key] === 'RUNNING' ? 'STANDBY' : 'RUNNING';
    this.logEvent('OPER', label, `Emergency Diesel Generator ${label} switched to ${this.data[key]}.`);
  },

  runDrill(id) {
    this.data.scenarioId = id;
    if (id === 'normal') {
      this.data.scramActive = false;
      this.data.rcp1On = true;
      this.data.rcp2On = true;
      this.data.rcp1Rpm = 1485;
      this.data.rcp2Rpm = 1485;
      this.data.mfp1On = true;
      this.data.mfp2On = true;
      this.data.cwp1On = true;
      this.data.cwp2On = true;
      this.data.makeupValveOpen = true;
      this.data.pzrHeaterMode = 'AUTO';
      this.data.pzrSprayMode = 'AUTO';
      this.data.containmentSprayMode = 'AUTO';
      this.data.containmentSprayOn = false;
      this.data.containmentIsolated = false;
      this.data.containmentPressureKPa = 101.3;
      this.data.containmentTempC = 28.5;
      this.data.containmentHumidityPct = 44.0;
      this.data.containmentRadMSvH = 0.002;
      this.data.edgAStatus = 'STANDBY';
      this.data.edgBStatus = 'STANDBY';
      this.data.gridBreakerClosed = true;
      this.data.autoControl = true;
      this.targetPower = 1.0;
      this.data.powerFraction = 1.0;
      this.data.thermalPowerMW = 3100;
      this.data.rodBankSteps = 201;
      this.data.turbineRpm = 1500;
      this.data.neutronFluxPct = 100.0;
      this.step(0, false);
      this.logEvent('OPER', 'DRILL', 'Scenario: 100% Steady Base-Load Operation restored.');
    } else if (id === 'load-follow') {
      this.data.scramActive = false;
      this.data.rcp1On = true;
      this.data.rcp2On = true;
      this.data.gridBreakerClosed = true;
      this.data.autoControl = true;
      this.targetPower = 0.65;
      this.logEvent('OPER', 'DRILL', 'Scenario: Grid Load-Follow maneuver ramping to 65%.');
    } else if (id === 'rcp-trip') {
      this.data.scramActive = false;
      this.data.rcp1On = true;
      this.data.rcp2On = false;
      this.data.gridBreakerClosed = true;
      this.data.autoControl = true;
      this.targetPower = 0.85;
      this.logEvent('WARN', 'DRILL', 'Fault Drill: Single RCP-2 Pump Trip injected (asymmetric loop coastdown).');
    } else if (id === 'load-reject') {
      this.data.scramActive = false;
      this.data.rcp1On = true;
      this.data.rcp2On = true;
      this.data.gridBreakerClosed = false;
      this.data.autoControl = true;
      this.targetPower = 0.35;
      this.logEvent('WARN', 'DRILL', 'Fault Drill: 52G Breaker Load Rejection (turbine overspeed transient).');
    } else if (id === 'cnmt-drill') {
      this.cnmtDrillElapsed = 0;
      this.data.containmentIsolated = true;
      this.data.containmentPressureKPa = 128.5;
      this.data.containmentTempC = 52.0;
      this.data.containmentHumidityPct = 86.0;
      this.data.containmentRadMSvH = 0.14;
      this.data.containmentSprayMode = 'ON';
      this.data.containmentSprayOn = true;
      this.logEvent('CRIT', 'DRILL', 'Safety Drill: Containment Isolation & Spray Actuation initiated.');
    } else if (id === 'scram') {
      this.scram('Emergency Drill: Automatic Reactor SCRAM Initiated');
    }
  },

  acknowledgeAlarms() {
    let count = 0;
    for (const k of Object.keys(this.alarms)) {
      if (!this.alarms[k].ack) {
        this.alarms[k].ack = true;
        count++;
      }
    }
    if (count > 0) {
      this.logEvent('OPER', 'ALM', `Operator acknowledged ${count} annunciator window(s).`);
    }
    return count;
  },

  // Backward-compatible method aliases
  setPowerPercent(pct) { this.setLoadTarget(pct); },
  setAutoControl(on) { this.toggleAuto(on); },
  stepRods(delta) { this.moveRods(delta); },
  triggerScram(reason) { this.scram(reason); },
  resetScram() { this.resetTrip(); },
  toggleGridBreaker() { return this.toggleBreaker52G(); },
  applyScenario(id) { this.runDrill(id); },
  ackAllAlarms() { return this.acknowledgeAlarms(); },

  _updateAlarms() {
    const d = this.data;
    const conditions = {
      RX_TRIP: d.scramActive,
      PZR_PRESS: d.primaryPressureMPa < 14.8 || d.primaryPressureMPa > 16.05,
      SUBCOOL: d.subcoolingMarginC < 12.0,
      RCP1_TRIP: !d.rcp1On,
      RCP2_TRIP: !d.rcp2On,
      CORE_DT: d.coreDeltaTC > 39.0,
      PZR_LVL: d.pzrLevelPct < 30.0 || d.pzrLevelPct > 75.0,
      GEN_52G: !d.gridBreakerClosed && !d.scramActive,
      CNMT_PRESS: d.containmentPressureKPa > 110.0,
      RMS_RAD: d.containmentRadMSvH > 0.05
    };
    for (const k of Object.keys(conditions)) {
      const al = this.alarms[k];
      const nowActive = !!conditions[k];
      if (nowActive && !al.active) {
        al.active = true;
        al.ack = false;
        this.logEvent(al.sev === 'crit' ? 'CRIT' : 'WARN', al.code, `ALARM ASSERTED: ${al.label}`);
      } else if (!nowActive && al.active) {
        al.active = false;
        al.ack = true;
        this.logEvent('INFO', al.code, `ALARM CLEARED: ${al.label}`);
      }
    }
  },

  step(rawDt, isPlaying = true) {
    const dt = clamp(safeNum(rawDt, 0.016), 0, 0.25);
    const d = this.data;
    if (isPlaying) {
      d.simTime += dt;
    }

    // 1. Reactor Coolant Pump Flywheel Coastdown / Spinup
    const pumpStep = (rpm, on, goalMax, upRate, downFast, downSlow) => {
      const goal = on ? goalMax : 0;
      if (!isPlaying) return rpm;
      const rate = on ? upRate : (rpm > goalMax * 0.3 ? downFast : downSlow);
      if (rpm < goal) return Math.min(goal, rpm + dt * rate);
      if (rpm > goal) return Math.max(goal, rpm - dt * rate);
      return rpm;
    };
    d.rcp1Rpm = Math.round(pumpStep(d.rcp1Rpm, d.rcp1On, 1485, 420, 155, 65));
    d.rcp2Rpm = Math.round(pumpStep(d.rcp2Rpm, d.rcp2On, 1485, 420, 155, 65));
    d.loop1FlowPct = Math.round((d.rcp1Rpm / 1485) * 100);
    d.loop2FlowPct = Math.round((d.rcp2Rpm / 1485) * 100);
    const avgRcpFrac = (d.rcp1Rpm + d.rcp2Rpm) / 2970;

    if (!d.rcp1On && !d.rcp2On && d.powerFraction > 0.22 && !d.scramActive && isPlaying) {
      this.scram('RPCS AUTO-TRIP: Low Primary Coolant Flow (2/2 RCP Stop)');
    }

    // 2. Rod Bank, Reactivity, Reactor Period & Thermal Power Kinetics
    let p = d.powerFraction;
    if (d.scramActive) {
      if (isPlaying) this.scramElapsed += dt;
      if (d.rodBankSteps > 0) {
        d.rodBankSteps = Math.max(0, d.rodBankSteps - dt * 165);
      }
      const decayFloor = 0.032 * Math.exp(-this.scramElapsed * 0.035) + 0.008;
      p = p + (decayFloor - p) * Math.min(1, dt * 1.1);
      const fluxFloor = Math.max(0.4, decayFloor * 100);
      d.neutronFluxPct = +(d.neutronFluxPct + (fluxFloor - d.neutronFluxPct) * Math.min(1, dt * 4.5)).toFixed(1);
      d.reactivityPcm = +(-3850 * Math.exp(-this.scramElapsed * 0.05) - 650).toFixed(0);
      d.reactorPeriodSec = -18.5;
    } else {
      if (d.autoControl) {
        const wantSteps = 28 + 200 * this.targetPower;
        const sDiff = wantSteps - d.rodBankSteps;
        d.rodBankSteps += sDiff * Math.min(1, dt * 2.4);
        if (Math.abs(sDiff) < 0.2) d.rodBankSteps = wantSteps;
      }
      const effectiveTarget = avgRcpFrac < 0.72
        ? Math.min(this.targetPower, Math.max(0.45, avgRcpFrac + 0.22))
        : this.targetPower;
      const pDiff = effectiveTarget - p;
      p += pDiff * Math.min(1, dt * 1.4);
      if (Math.abs(pDiff) < 0.0005) p = effectiveTarget;
      d.neutronFluxPct = +(Math.max(0.2, p * 100 + Math.sin(d.simTime * 2.1) * 0.14)).toFixed(1);
      d.reactivityPcm = +(Math.abs(pDiff) > 0.004
        ? clamp(pDiff * 620, -450, 450)
        : Math.sin(d.simTime * 0.9) * 1.4).toFixed(1);
      d.reactorPeriodSec = Math.abs(d.reactivityPcm) > 12
        ? clamp(+(2800 / d.reactivityPcm).toFixed(1), -999.9, 999.9)
        : 999.9;
    }

    d.powerFraction = clamp(p, 0, 1.05);
    const stepsInt = Math.round(d.rodBankSteps);
    d.controlRodInsertionPct = Math.round(100 - (stepsInt / 228) * 100);

    // Plant Mode Banner
    if (d.scramActive) d.plantMode = 'REACTOR TRIP • SCRAM';
    else if (d.containmentPressureKPa > 110) d.plantMode = 'EMERGENCY • CNMT ISOLATED';
    else if (!d.rcp1On || !d.rcp2On) d.plantMode = 'ABNORMAL • LOOP COASTDOWN';
    else if (!d.gridBreakerClosed) d.plantMode = 'ABNORMAL • 52G LOAD REJECT';
    else if (p < 0.04) d.plantMode = 'MODE 3 • HOT STANDBY';
    else if (p < 0.25) d.plantMode = 'MODE 2 • STARTUP';
    else d.plantMode = 'MODE 1 • POWER OP';

    // 3. Primary Thermal-Hydraulics & Pressurizer
    const noise = Math.sin(d.simTime * 1.7) * 0.0015;
    const flowEff = Math.max(0.08, avgRcpFrac);
    d.thermalPowerMW = Math.round(3100 * p);
    d.primaryFlowKgS = Math.round(isPlaying ? 17500 * flowEff : 0);
    const coreDt = (34.0 * Math.max(0.03, p)) / Math.pow(Math.max(0.24, avgRcpFrac), 0.72);
    d.coreDeltaTC = +coreDt.toFixed(1);
    const tAvg = 286.0 + 23.0 * p + (!d.gridBreakerClosed && p > 0.12 ? 6.5 : 0);
    d.primaryHotTempC = +(tAvg + coreDt * 0.5 + noise * 20).toFixed(1);
    d.primaryColdTempC = +(tAvg - coreDt * 0.5 + noise * 15).toFixed(1);
    d.fuelCenterlineTempC = +(tAvg + 876.0 * Math.max(0.02, p) / Math.pow(flowEff, 0.22)).toFixed(1);

    let pGoal = 15.2 + 0.30 * p + (!d.gridBreakerClosed && !d.scramActive ? 0.55 : 0);
    if (d.pzrHeaterMode === 'ON') pGoal += 0.95;
    else if (d.pzrHeaterMode === 'OFF') pGoal -= 0.85;
    if (d.pzrSprayMode === 'ON') pGoal -= 1.15;
    else if (d.pzrSprayMode === 'OFF') pGoal += 0.65;
    if (d.scramActive) pGoal = 15.05;
    pGoal = clamp(pGoal, 12.8, 16.8);
    d.primaryPressureMPa = +(d.primaryPressureMPa + (pGoal - d.primaryPressureMPa) * Math.min(1, dt * 0.45)).toFixed(2);

    if (d.pzrHeaterMode === 'ON') d.pzrHeaterKw = 1800;
    else if (d.pzrHeaterMode === 'OFF') d.pzrHeaterKw = 0;
    else d.pzrHeaterKw = Math.round(clamp(240 + (15.48 - d.primaryPressureMPa) * 2600, 80, 1800));

    if (d.pzrSprayMode === 'ON') d.pzrSprayPct = 100;
    else if (d.pzrSprayMode === 'OFF') d.pzrSprayPct = 0;
    else d.pzrSprayPct = Math.round(clamp(6 + (d.primaryPressureMPa - 15.5) * 180, 0, 100));

    d.tSatPrimaryC = +(100 + 244.8 * Math.pow(d.primaryPressureMPa / 15.5, 0.215)).toFixed(1);
    d.subcoolingMarginC = +(d.tSatPrimaryC - d.primaryHotTempC).toFixed(1);
    d.pzrLevelPct = +(26.0 + 32.0 * p + Math.sin(d.simTime * 0.42) * 0.25).toFixed(1);
    if (d.autoControl) {
      d.boronPpm = Math.round(920 - 470 * Math.min(1, p));
    }
    d.dnbrEstimate = +clamp(
      (2.18 * Math.pow(Math.max(0.28, avgRcpFrac), 0.65) * (d.primaryPressureMPa / 15.5)) / Math.max(0.32, p),
      1.08,
      4.8
    ).toFixed(2);

    // 4. Secondary Steam, Turbine & Feedwater
    d.mfp1Rpm = Math.round(pumpStep(d.mfp1Rpm, d.mfp1On, 4950, 1400, 620, 250));
    d.mfp2Rpm = Math.round(pumpStep(d.mfp2Rpm, d.mfp2On, 4950, 1400, 620, 250));
    const mfpFrac = (d.mfp1Rpm + d.mfp2Rpm) / 9900;

    d.steamPressureMPa = +(5.5 + 1.3 * p + (!d.gridBreakerClosed && !d.scramActive ? 0.52 : 0)).toFixed(2);
    d.steamTempC = +(270 + 15.0 * p).toFixed(1);
    d.steamValvePct = Math.round(d.scramActive ? 0 : (d.gridBreakerClosed ? 8 + 92 * p : 14));
    d.steamFlowKgS = Math.round(1720 * p * (d.gridBreakerClosed ? 1 : 0.14));
    d.msrReheatTempC = +(d.steamTempC - 18.0 + Math.sin(d.simTime * 0.5) * 0.2).toFixed(1);
    d.feedwaterTempC = +(140 + 87.0 * p).toFixed(1);
    d.feedwaterFlowKgS = Math.round(d.steamFlowKgS * clamp(mfpFrac * 1.04, 0, 1.08));
    d.feedPumpPressureMPa = +(d.steamPressureMPa + 0.65 * mfpFrac).toFixed(2);

    const sgTarget = 50 + 2 * p - (1 - mfpFrac) * 18;
    d.sg1LevelPct = +clamp(d.sg1LevelPct + (sgTarget - d.sg1LevelPct) * Math.min(1, dt * 0.35) + Math.sin(d.simTime * 0.6) * 0.08, 12, 85).toFixed(1);
    d.sg2LevelPct = +clamp(d.sg2LevelPct + (sgTarget - d.sg2LevelPct) * Math.min(1, dt * 0.35) - Math.sin(d.simTime * 0.6) * 0.08, 12, 85).toFixed(1);

    let targetRpm = 0;
    if (!d.scramActive) {
      if (!d.gridBreakerClosed && p > 0.08) targetRpm = 1585;
      else if (p > 0.02) targetRpm = 1500 * Math.min(1, 0.35 + 0.65 * Math.pow(p, 0.45));
    }
    const rpmStep = targetRpm > d.turbineRpm ? 320 : (d.scramActive ? 190 : 120);
    if (isPlaying) {
      if (d.turbineRpm < targetRpm) d.turbineRpm = Math.min(targetRpm, d.turbineRpm + dt * rpmStep);
      else if (d.turbineRpm > targetRpm) d.turbineRpm = Math.max(targetRpm, d.turbineRpm - dt * rpmStep);
    }
    d.turbineRpm = Math.round(d.turbineRpm);
    d.generatorFreqHz = +(d.turbineRpm / 30).toFixed(2);
    d.turbineVibUm = Math.round(
      16 + (d.turbineRpm / 1500) * 10 +
      (d.turbineRpm > 850 && d.turbineRpm < 1180 ? 18 : 0) +
      (d.turbineRpm > 1545 ? 14 : 0)
    );

    // 5. Cooling Water & Outfall Sink
    const cwpFrac = (d.cwp1On ? 0.5 : 0) + (d.cwp2On ? 0.5 : 0);
    const activeCoolingFrac = Math.max(0.08, cwpFrac);
    const cwpPenaltyKPa = (1 - activeCoolingFrac) * 4.2;
    d.condenserPressureKPa = +(3.5 + 1.5 * p + cwpPenaltyKPa).toFixed(1);
    d.condenserTempC = +(26.5 + 6.5 * p + cwpPenaltyKPa * 1.9).toFixed(1);
    d.turbineIsoEffPct = +clamp(88.4 - cwpPenaltyKPa * 0.9 - (1 - p) * 2.4, 72.0, 90.0).toFixed(1);

    const syncLoadOk = d.gridBreakerClosed && !d.scramActive && d.turbineRpm > 1100;
    const vacEffFactor = clamp(1 - (d.condenserPressureKPa - 5.0) * 0.012, 0.88, 1.02);
    d.electricalPowerMW = syncLoadOk
      ? Math.round(1050 * Math.pow(p, 1.04) * Math.min(1, d.turbineRpm / 1500) * vacEffFactor)
      : 0;
    d.heatRejectedMW = Math.max(35, d.thermalPowerMW - d.electricalPowerMW);

    d.coolingInletTempC = +(22.0 + Math.sin(d.simTime * 0.15) * 0.15).toFixed(1);
    d.coolingFlowM3S = +(48.0 * activeCoolingFrac * (0.35 + 0.65 * clamp(d.heatRejectedMW / 2050, 0.2, 1.15))).toFixed(1);
    const rangeTarget = (10.0 * clamp(d.heatRejectedMW / 2050, 0.05, 1.25)) / Math.max(0.32, activeCoolingFrac);
    d.towerRangeC = +clamp(rangeTarget, 0.5, 22.0).toFixed(1);
    d.coolingOutletTempC = +(d.coolingInletTempC + d.towerRangeC).toFixed(1);
    d.towerApproachC = +(3.8 + 0.4 * p + (1 - activeCoolingFrac) * 1.6).toFixed(1);
    d.evaporationM3S = +(d.heatRejectedMW / 2380).toFixed(2);
    d.makeupM3S = d.makeupValveOpen
      ? +Math.max(0, d.evaporationM3S + (82.5 - d.basinLevelPct) * 0.05).toFixed(2)
      : 0.0;
    if (isPlaying) {
      d.basinLevelPct = +clamp(d.basinLevelPct + (d.makeupM3S - d.evaporationM3S) * dt * 0.35, 15, 98).toFixed(1);
    }

    // 6. Containment, Safety & Radiation Monitoring
    if (d.containmentSprayMode === 'AUTO') {
      d.containmentSprayOn = d.containmentPressureKPa > 118.0;
    } else {
      d.containmentSprayOn = d.containmentSprayMode === 'ON';
    }
    if (d.scenarioId === 'cnmt-drill') {
      if (isPlaying) this.cnmtDrillElapsed += dt;
      const pTarget = d.containmentSprayOn ? 105.5 : 134.0;
      const tTarget = d.containmentSprayOn ? 32.0 : 54.0;
      const rTarget = d.containmentSprayOn ? 0.015 : 0.16;
      d.containmentPressureKPa = +(d.containmentPressureKPa + (pTarget - d.containmentPressureKPa) * Math.min(1, dt * 0.28)).toFixed(1);
      d.containmentTempC = +(d.containmentTempC + (tTarget - d.containmentTempC) * Math.min(1, dt * 0.25)).toFixed(1);
      d.containmentHumidityPct = +clamp(d.containmentHumidityPct + ((d.containmentSprayOn ? 94 : 84) - d.containmentHumidityPct) * Math.min(1, dt * 0.3), 35, 99).toFixed(1);
      d.containmentRadMSvH = +clamp(d.containmentRadMSvH + (rTarget - d.containmentRadMSvH) * Math.min(1, dt * 0.35), 0.002, 0.5).toFixed(3);
    } else {
      const pTarget = d.containmentSprayOn ? 100.2 : 101.3 + Math.sin(d.simTime * 0.3) * 0.1;
      const tTarget = 27.0 + 1.5 * p;
      const hTarget = d.containmentSprayOn ? 88.0 : 44.0 + Math.sin(d.simTime * 0.25) * 0.5;
      d.containmentPressureKPa = +(d.containmentPressureKPa + (pTarget - d.containmentPressureKPa) * Math.min(1, dt * 0.6)).toFixed(1);
      d.containmentTempC = +(d.containmentTempC + (tTarget - d.containmentTempC) * Math.min(1, dt * 0.5)).toFixed(1);
      d.containmentHumidityPct = +(d.containmentHumidityPct + (hTarget - d.containmentHumidityPct) * Math.min(1, dt * 0.4)).toFixed(1);
      d.containmentRadMSvH = +(0.002 + 0.0004 * p).toFixed(3);
    }
    if (d.containmentSprayOn && isPlaying) {
      d.rwstLevelPct = +clamp(d.rwstLevelPct - dt * 0.08, 25, 98).toFixed(1);
    } else if (isPlaying && d.rwstLevelPct < 96.5) {
      d.rwstLevelPct = +clamp(d.rwstLevelPct + dt * 0.2, 25, 96.5).toFixed(1);
    }
    d.eccsAccumMPa = +(4.20 + Math.sin(d.simTime * 0.2) * 0.01).toFixed(2);

    // 7. Auxiliary, Electrical & KPI Derived Metrics
    const lvlErr = 58.0 - d.pzrLevelPct;
    d.chargingFlowKgS = +clamp(5.2 + lvlErr * 0.14, 1.5, 11.5).toFixed(1);
    d.letdownFlowKgS = +clamp(5.2 - lvlErr * 0.08, 2.0, 9.5).toFixed(1);
    d.vctLevelPct = +clamp(62.0 + Math.sin(d.simTime * 0.31) * 1.2, 20, 92).toFixed(1);
    d.sfpFlowKgS = +(110.0 + Math.sin(d.simTime * 0.4) * 0.6).toFixed(1);
    d.sfpTempC = +(31.4 + Math.sin(d.simTime * 0.22) * 0.2).toFixed(1);
    d.sfpLevelPct = 98.2;

    if (!d.gridBreakerClosed && d.scramActive && d.edgAStatus === 'STANDBY') {
      d.edgAStatus = 'RUNNING';
    }

    const rcpLoadMW = (d.rcp1Rpm / 1485) * 6.5 + (d.rcp2Rpm / 1485) * 6.5;
    const mfpLoadMW = (d.mfp1Rpm / 4950) * 6.0 + (d.mfp2Rpm / 4950) * 6.0;
    const cwpLoadMW = (d.cwp1On ? 4.5 : 0) + (d.cwp2On ? 4.5 : 0);
    d.auxLoadMW = +(14.0 + rcpLoadMW + mfpLoadMW + cwpLoadMW).toFixed(1);

    d.netElectricalMW = d.electricalPowerMW > d.auxLoadMW
      ? +(d.electricalPowerMW - d.auxLoadMW).toFixed(1)
      : 0.0;
    d.genMVA = Math.round(d.electricalPowerMW / 0.95);
    d.genMvar = Math.round(d.genMVA * 0.312);
    d.statorCurrentKA = +(d.genMVA / (1.732 * 25.0)).toFixed(1);
    d.gridVoltageKV = d.gridBreakerClosed ? +(400.0 + Math.sin(d.simTime * 0.7) * 0.4).toFixed(1) : 0.0;

    d.thermalEffPct = d.thermalPowerMW > 40 && d.electricalPowerMW > 0
      ? +((d.electricalPowerMW / d.thermalPowerMW) * 100).toFixed(1)
      : 0.0;
    d.netEfficiencyPct = d.thermalPowerMW > 40 && d.netElectricalMW > 0
      ? +((d.netElectricalMW / d.thermalPowerMW) * 100).toFixed(1)
      : 0.0;
    d.heatRateKJ = d.netEfficiencyPct > 1
      ? Math.round(3600 / (d.netEfficiencyPct / 100))
      : 0;
    d.capacityFactorPct = +clamp((d.netElectricalMW / 1002.0) * 100, 0, 105).toFixed(1);
    d.availabilityPct = d.scramActive ? 0.0 : 100.0;
    if (isPlaying) {
      d.cumulativeMWh = +(d.cumulativeMWh + (d.netElectricalMW * dt) / 3600).toFixed(2);
    }

    // 8. Alarms & 0.5s Rolling Trend Sampling (up to 180 samples)
    this._updateAlarms();
    if (isPlaying && d.simTime - this.lastSampleTime >= 0.5) {
      this.lastSampleTime = d.simTime;
      this.history.push({
        t: +d.simTime.toFixed(1),
        thMW: d.thermalPowerMW,
        elMW: d.electricalPowerMW,
        netMW: d.netElectricalMW,
        rodPct: +(100 - d.controlRodInsertionPct).toFixed(1),
        fluxPct: d.neutronFluxPct,
        tHot: d.primaryHotTempC,
        tCold: d.primaryColdTempC,
        pPrim: d.primaryPressureMPa,
        pSteam: d.steamPressureMPa,
        pzrLvl: d.pzrLevelPct,
        effPct: d.netEfficiencyPct,
        condKPa: d.condenserPressureKPa,
        coolOutC: d.coolingOutletTempC,
        cnmtKPa: d.containmentPressureKPa
      });
      if (this.history.length > 180) this.history.shift();
    }
  }
};
