// State Management & Digital-Twin PWR Reactor Kinetics Engine
export const AppStore = {
  state: {
    currentSceneId: 'plant',
    selectedComponentId: null,
    isPlaying: true,
    showFlow: true,
    cutawayMode: true,
    explodedMode: false,
    explodeProgress: 0,
    labelMode: 'all', // 'all' | 'selected' | 'primary' | 'secondary' | 'cooling' | 'none'
    infoLevel: 'beginner', // 'beginner' | 'technical'
    showLegend: true,
    reactorPower: 100, // 0..100 %
    currentViewIndex: 0,
    mcrWorkspace: '3d', // '3d' | 'scada' | 'hmi' | 'analytics'
    mcrExpanded: false
  },
  listeners: [],
  subscribe(fn) {
    this.listeners.push(fn);
  },
  set(partial) {
    Object.assign(this.state, partial);
    for (const fn of this.listeners) fn(this.state, partial);
  }
};

/* =====================================================================
   2. SIMULATION ENGINE (PWR Reactor Kinetics, Balance of Plant & I&C)
   Illustrative 1050 MWe / 3100 MWth 2-Loop PWR Digital-Twin Physics Model.
   ===================================================================== */
export const SimulationEngine = {
  data: {
    powerFraction: 1.0,
    thermalPowerMW: 3100,
    electricalPowerMW: 1050,
    primaryPressureMPa: 15.5,
    primaryHotTempC: 326.0,
    primaryColdTempC: 292.0,
    primaryFlowKgS: 17500,
    controlRodInsertionPct: 12,
    rodBankSteps: 201,
    steamPressureMPa: 6.8,
    steamTempC: 285.0,
    steamFlowKgS: 1720,
    feedwaterTempC: 227.0,
    turbineRpm: 1500,
    generatorFreqHz: 50.0,
    condenserPressureKPa: 5.0,
    condenserTempC: 33.0,
    coolingInletTempC: 22.0,
    coolingOutletTempC: 32.0,
    coolingFlowM3S: 48.0,
    heatRejectedMW: 2050,
    simTime: 0,
    // Extended Control Room / Reactor Kinetics / BOP Instrumentation
    plantMode: 'MODE 1 • POWER OP',
    scenarioId: 'normal',
    autoControl: true,
    scramActive: false,
    neutronFluxPct: 100.0,
    reactivityPcm: 0.0,
    reactorPeriodSec: Infinity,
    boronPpm: 450,
    coreDeltaTC: 34.0,
    tSatPrimaryC: 344.8,
    subcoolingMarginC: 18.8,
    dnbrEstimate: 2.18,
    rcp1On: true,
    rcp2On: true,
    rcp1Rpm: 1485,
    rcp2Rpm: 1485,
    loop1FlowPct: 100,
    loop2FlowPct: 100,
    pzrHeaterMode: 'AUTO',
    pzrSprayMode: 'AUTO',
    pzrLevelPct: 58.0,
    pzrHeaterKw: 240,
    pzrSprayPct: 8,
    sg1LevelPct: 52.0,
    sg2LevelPct: 52.0,
    steamValvePct: 100,
    turbineVibUm: 26,
    gridBreakerClosed: true,
    gridVoltageKV: 400.0,
    genMVA: 1105,
    genMvar: 345,
    statorCurrentKA: 25.5,
    thermalEffPct: 33.9,
    heatRateKJ: 10628
  },
  targetPower: 1.0,
  scramElapsed: 0,
  lastSampleTime: -1,
  eventSeq: 0,
  history: [],
  events: [],
  alarms: {
    rxTrip:   { id: 'alm-rx-trip',   code: 'RX TRIP',   sev: 'crit', active: false, ack: true, label: 'Reactor Protection Trip (SCRAM)' },
    pzrPress: { id: 'alm-pzr-press', code: 'PZR PRESS', sev: 'crit', active: false, ack: true, label: 'Pressurizer Pressure Deviation' },
    subcool:  { id: 'alm-subcool',   code: 'SUBCOOL',   sev: 'crit', active: false, ack: true, label: 'Core Subcooling Margin Low' },
    rcp1:     { id: 'alm-rcp1',      code: 'RCP-1 TRP', sev: 'warn', active: false, ack: true, label: 'Reactor Coolant Pump 1 Tripped' },
    rcp2:     { id: 'alm-rcp2',      code: 'RCP-2 TRP', sev: 'warn', active: false, ack: true, label: 'Reactor Coolant Pump 2 Tripped' },
    coreDt:   { id: 'alm-core-dt',   code: 'CORE ΔT',   sev: 'warn', active: false, ack: true, label: 'Core Delta-T High (>39°C)' },
    pzrLvl:   { id: 'alm-pzr-lvl',   code: 'PZR LVL',   sev: 'warn', active: false, ack: true, label: 'Pressurizer Level Deviation' },
    gen52g:   { id: 'alm-gen-52g',   code: 'GEN 52G',   sev: 'warn', active: false, ack: true, label: 'Main Generator Breaker 52G Open' }
  },

  init() {
    this.history = [];
    for (let i = -59; i <= 0; i++) {
      const wob = Math.sin(i * 0.35) * 0.25;
      this.history.push({
        t: i,
        thMW: Math.round(3100 + wob * 12),
        elMW: Math.round(1050 + wob * 4),
        pPrim: +(15.5 + wob * 0.03).toFixed(2),
        tHot: +(326.0 + wob * 0.35).toFixed(1),
        tCold: +(292.0 + wob * 0.2).toFixed(1),
        pzrLvl: +(58.0 + wob * 0.5).toFixed(1),
        rodWithdrawnPct: +(88.0 + wob * 0.2).toFixed(1)
      });
    }
    this.lastSampleTime = 0;
    this.events = [];
    this.logEvent('INFO', 'RPCS', 'Control Rod Bank D in AUTO (201/228 steps).');
    this.logEvent('INFO', '52G', 'Main Generator synchronized on 400.0 kV grid bus.');
    this.logEvent('INFO', 'RCS', 'RCP-1 & RCP-2 nominal at 1485 RPM; Subcooling +18.8°C.');
    this.logEvent('INFO', 'MCR', 'Unit-1 PWR Digital Twin steady at 3100 MWth / 1050 MWe.');
  },

  _formatSimTime(sec) {
    const s = Math.max(0, sec);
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
    if (this.events.length > 65) this.events.length = 65;
  },

  setPowerPercent(pct) {
    if (this.data.scramActive && pct > 0) return;
    this.targetPower = Math.max(0, Math.min(1, pct / 100));
    this.data.autoControl = true;
  },

  setAutoControl(on) {
    this.data.autoControl = !!on;
    this.logEvent('OPER', 'RODS', `Rod Control switched to ${on ? 'AUTO' : 'MANUAL'}`);
  },

  stepRods(deltaSteps) {
    if (this.data.scramActive) return;
    this.data.autoControl = false;
    this.data.rodBankSteps = Math.max(0, Math.min(228, Math.round(this.data.rodBankSteps + deltaSteps)));
    const frac = Math.max(0, Math.min(1, (this.data.rodBankSteps - 28) / 200));
    this.targetPower = frac;
    this.logEvent('OPER', 'RODS', `Manual rod step ${deltaSteps > 0 ? '+' : ''}${deltaSteps} -> ${this.data.rodBankSteps}/228`);
  },

  triggerScram(reason = 'Operator Manual SCRAM Actuated') {
    if (!this.data.scramActive) {
      this.data.scramActive = true;
      this.scramElapsed = 0;
      this.targetPower = 0;
      this.data.gridBreakerClosed = false;
      this.data.reactivityPcm = -3850;
      this.logEvent('CRIT', 'RPCS', reason);
      this.logEvent('CRIT', '52G', 'Turbine Trip & Main Breaker 52G Opened automatically.');
    }
  },

  resetScram() {
    if (!this.data.scramActive) return;
    this.data.scramActive = false;
    this.data.scenarioId = 'normal';
    this.data.autoControl = true;
    this.targetPower = 0.25;
    this.data.rodBankSteps = 78;
    this.logEvent('OPER', 'RPCS', 'Reactor Trip Reset -> Reactor Startup Mode (25% target).');
  },

  toggleRcp(pumpNum) {
    const key = pumpNum === 1 ? 'rcp1On' : 'rcp2On';
    this.data[key] = !this.data[key];
    this.logEvent(this.data[key] ? 'OPER' : 'WARN', `RCP-${pumpNum}`, `Reactor Coolant Pump ${pumpNum} ${this.data[key] ? 'STARTED' : 'TRIPPED'}.`);
  },

  setPzrHeaterMode(mode) {
    this.data.pzrHeaterMode = mode;
    this.logEvent('OPER', 'PZR-HTR', `Pressurizer Backup Heaters set to ${mode}.`);
  },

  setPzrSprayMode(mode) {
    this.data.pzrSprayMode = mode;
    this.logEvent('OPER', 'PZR-SPR', `Pressurizer Spray Valve set to ${mode}.`);
  },

  toggleGridBreaker() {
    if (this.data.scramActive && !this.data.gridBreakerClosed) {
      this.logEvent('WARN', '52G', 'Breaker 52G close blocked while Reactor Trip active.');
      return false;
    }
    this.data.gridBreakerClosed = !this.data.gridBreakerClosed;
    this.logEvent(this.data.gridBreakerClosed ? 'OPER' : 'WARN', '52G', `Main Generator Breaker 52G ${this.data.gridBreakerClosed ? 'CLOSED (Synchronized)' : 'OPENED (Load Shed)'}.`);
    return true;
  },

  ackAllAlarms() {
    let count = 0;
    for (const k of Object.keys(this.alarms)) {
      if (!this.alarms[k].ack) {
        this.alarms[k].ack = true;
        count++;
      }
    }
    if (count > 0) this.logEvent('OPER', 'ALM', `Operator acknowledged ${count} annunciator window(s).`);
  },

  applyScenario(id) {
    this.data.scenarioId = id;
    if (id === 'normal') {
      this.data.scramActive = false;
      this.data.rcp1On = true;
      this.data.rcp2On = true;
      this.data.rcp1Rpm = 1485;
      this.data.rcp2Rpm = 1485;
      this.data.pzrHeaterMode = 'AUTO';
      this.data.pzrSprayMode = 'AUTO';
      this.data.gridBreakerClosed = true;
      this.data.autoControl = true;
      this.targetPower = 1.0;
      this.data.powerFraction = 1.0;
      this.data.rodBankSteps = 201;
      this.data.turbineRpm = 1500;
      this.data.neutronFluxPct = 100.0;
      this.logEvent('OPER', 'SIM', 'Scenario: 100% Steady Base-Load Operation restored.');
    } else if (id === 'load-follow') {
      this.data.scramActive = false;
      this.data.rcp1On = true;
      this.data.rcp2On = true;
      this.data.gridBreakerClosed = true;
      this.data.autoControl = true;
      this.targetPower = 0.65;
      this.logEvent('OPER', 'SIM', 'Scenario: Grid Load-Follow maneuver ramping to 65%.');
    } else if (id === 'rcp-trip') {
      this.data.scramActive = false;
      this.data.rcp1On = true;
      this.data.rcp2On = false;
      this.data.gridBreakerClosed = true;
      this.data.autoControl = true;
      this.targetPower = 0.85;
      this.logEvent('WARN', 'SIM', 'Fault Drill: Single RCP-2 Pump Trip injected (asymmetric loop coastdown).');
    } else if (id === 'load-reject') {
      this.data.scramActive = false;
      this.data.rcp1On = true;
      this.data.rcp2On = true;
      this.data.gridBreakerClosed = false;
      this.data.autoControl = true;
      this.targetPower = 0.35;
      this.logEvent('WARN', 'SIM', 'Fault Drill: 52G Breaker Load Rejection (turbine overspeed transient).');
    } else if (id === 'scram') {
      this.triggerScram('Emergency Drill: Automatic Reactor SCRAM Initiated');
    }
  },

  _updateAlarms() {
    const d = this.data;
    const conditions = {
      rxTrip: d.scramActive,
      pzrPress: d.primaryPressureMPa < 14.8 || d.primaryPressureMPa > 16.05,
      subcool: d.subcoolingMarginC < 12.0,
      rcp1: !d.rcp1On,
      rcp2: !d.rcp2On,
      coreDt: d.coreDeltaTC > 39.0,
      pzrLvl: d.pzrLevelPct < 30.0 || d.pzrLevelPct > 75.0,
      gen52g: !d.gridBreakerClosed && !d.scramActive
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

  step(dt, isPlaying) {
    const d = this.data;
    if (isPlaying) {
      d.simTime += dt;
    }

    // 1. Reactor Coolant Pump Flywheel Coastdown / Spinup
    const pumpStep = (rpm, on) => {
      const goal = on ? 1485 : 0;
      if (!isPlaying) return rpm;
      const rate = on ? 420 : (rpm > 450 ? 155 : 65);
      if (rpm < goal) return Math.min(goal, rpm + dt * rate);
      if (rpm > goal) return Math.max(goal, rpm - dt * rate);
      return rpm;
    };
    d.rcp1Rpm = Math.round(pumpStep(d.rcp1Rpm, d.rcp1On));
    d.rcp2Rpm = Math.round(pumpStep(d.rcp2Rpm, d.rcp2On));
    d.loop1FlowPct = Math.round((d.rcp1Rpm / 1485) * 100);
    d.loop2FlowPct = Math.round((d.rcp2Rpm / 1485) * 100);
    const avgRcpFrac = (d.rcp1Rpm + d.rcp2Rpm) / 2970;

    // Automatic Low-Flow Reactor Protection Trip if both RCPs stop while at power
    if (!d.rcp1On && !d.rcp2On && d.powerFraction > 0.22 && !d.scramActive && isPlaying) {
      this.triggerScram('RPCS AUTO-TRIP: Low Primary Coolant Flow (2/2 RCP Stop)');
    }

    // 2. Rod Bank & Thermal Power Kinetics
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
      const effectiveTarget = avgRcpFrac < 0.72 ? Math.min(this.targetPower, Math.max(0.45, avgRcpFrac + 0.22)) : this.targetPower;
      const pDiff = effectiveTarget - p;
      p += pDiff * Math.min(1, dt * 1.4);
      if (Math.abs(pDiff) < 0.0005) p = effectiveTarget;
      d.neutronFluxPct = +(Math.max(0.2, p * 100 + Math.sin(d.simTime * 2.1) * 0.14)).toFixed(1);
      d.reactivityPcm = +(Math.abs(pDiff) > 0.004 ? Math.max(-450, Math.min(450, pDiff * 620)) : Math.sin(d.simTime * 0.9) * 1.4).toFixed(1);
      d.reactorPeriodSec = Math.abs(d.reactivityPcm) > 25 ? +(2800 / d.reactivityPcm).toFixed(1) : Infinity;
    }

    d.powerFraction = p;
    const stepsInt = Math.round(d.rodBankSteps);
    d.controlRodInsertionPct = Math.round(100 - (stepsInt / 228) * 100);

    // Plant Mode Banner
    if (d.scramActive) d.plantMode = 'REACTOR TRIP • SCRAM';
    else if (!d.rcp1On || !d.rcp2On) d.plantMode = 'ABNORMAL • LOOP COASTDOWN';
    else if (!d.gridBreakerClosed) d.plantMode = 'ABNORMAL • 52G LOAD REJECT';
    else if (p < 0.04) d.plantMode = 'MODE 3 • HOT STANDBY';
    else if (p < 0.25) d.plantMode = 'MODE 2 • STARTUP';
    else d.plantMode = 'MODE 1 • POWER OP';

    // 3. Primary Thermal-Hydraulics (Natural Circ floor 8% on zero pump speed)
    const noise = Math.sin(d.simTime * 1.7) * 0.0015;
    const flowEff = Math.max(0.08, avgRcpFrac);
    d.thermalPowerMW = Math.round(3100 * p);
    d.primaryFlowKgS = Math.round(isPlaying ? 17500 * flowEff : 0);
    const coreDt = (34.0 * Math.max(0.03, p)) / Math.pow(Math.max(0.24, avgRcpFrac), 0.72);
    d.coreDeltaTC = +coreDt.toFixed(1);
    const tAvg = 286.0 + 23.0 * p + (!d.gridBreakerClosed && p > 0.12 ? 6.5 : 0);
    d.primaryHotTempC = +(tAvg + coreDt * 0.5 + noise * 20).toFixed(1);
    d.primaryColdTempC = +(tAvg - coreDt * 0.5 + noise * 15).toFixed(1);

    // Pressurizer Dynamics (Heater & Spray overrides physically shift pressure)
    let pGoal = 15.2 + 0.30 * p + (!d.gridBreakerClosed && !d.scramActive ? 0.55 : 0);
    if (d.pzrHeaterMode === 'ON') pGoal += 0.95;
    else if (d.pzrHeaterMode === 'OFF') pGoal -= 0.85;
    if (d.pzrSprayMode === 'ON') pGoal -= 1.15;
    else if (d.pzrSprayMode === 'OFF') pGoal += 0.65;
    if (d.scramActive) pGoal = 15.05;
    pGoal = Math.max(12.8, Math.min(16.8, pGoal));
    d.primaryPressureMPa = +(d.primaryPressureMPa + (pGoal - d.primaryPressureMPa) * Math.min(1, dt * 0.45)).toFixed(2);

    if (d.pzrHeaterMode === 'ON') d.pzrHeaterKw = 1800;
    else if (d.pzrHeaterMode === 'OFF') d.pzrHeaterKw = 0;
    else d.pzrHeaterKw = Math.round(Math.max(80, Math.min(1800, 240 + (15.48 - d.primaryPressureMPa) * 2600)));

    if (d.pzrSprayMode === 'ON') d.pzrSprayPct = 100;
    else if (d.pzrSprayMode === 'OFF') d.pzrSprayPct = 0;
    else d.pzrSprayPct = Math.round(Math.max(0, Math.min(100, 6 + (d.primaryPressureMPa - 15.5) * 180)));

    d.tSatPrimaryC = +(100 + 244.8 * Math.pow(d.primaryPressureMPa / 15.5, 0.215)).toFixed(1);
    d.subcoolingMarginC = +(d.tSatPrimaryC - d.primaryHotTempC).toFixed(1);
    d.pzrLevelPct = +(26.0 + 32.0 * p + Math.sin(d.simTime * 0.42) * 0.25).toFixed(1);
    d.boronPpm = Math.round(920 - 470 * Math.min(1, p));
    d.dnbrEstimate = +Math.max(1.08, Math.min(4.8, (2.18 * Math.pow(Math.max(0.28, avgRcpFrac), 0.65) * (d.primaryPressureMPa / 15.5)) / Math.max(0.32, p))).toFixed(2);

    // 4. Secondary Steam & Turbine-Generator
    d.steamPressureMPa = +(5.5 + 1.3 * p + (!d.gridBreakerClosed && !d.scramActive ? 0.52 : 0)).toFixed(2);
    d.steamTempC = +(270 + 15.0 * p).toFixed(1);
    d.steamValvePct = Math.round(d.scramActive ? 0 : (d.gridBreakerClosed ? 8 + 92 * p : 14));
    d.steamFlowKgS = Math.round(1720 * p * (d.gridBreakerClosed ? 1 : 0.14));
    d.feedwaterTempC = +(140 + 87.0 * p).toFixed(1);
    d.sg1LevelPct = +(50 + 3 * p + Math.sin(d.simTime * 0.6) * 0.4).toFixed(1);
    d.sg2LevelPct = +(50 + 3 * p - Math.sin(d.simTime * 0.6) * 0.4).toFixed(1);

    let targetRpm = 0;
    if (!d.scramActive) {
      if (!d.gridBreakerClosed && p > 0.08) targetRpm = 1585; // Overspeed on sudden load loss
      else if (p > 0.02) targetRpm = 1500 * Math.min(1, 0.35 + 0.65 * Math.pow(p, 0.45));
    }
    const rpmStep = targetRpm > d.turbineRpm ? 320 : (d.scramActive ? 190 : 120);
    if (isPlaying) {
      if (d.turbineRpm < targetRpm) d.turbineRpm = Math.min(targetRpm, d.turbineRpm + dt * rpmStep);
      else if (d.turbineRpm > targetRpm) d.turbineRpm = Math.max(targetRpm, d.turbineRpm - dt * rpmStep);
    }
    d.turbineRpm = Math.round(d.turbineRpm);

    d.generatorFreqHz = +(d.turbineRpm / 30).toFixed(2);
    d.turbineVibUm = Math.round(16 + (d.turbineRpm / 1500) * 10 + (d.turbineRpm > 850 && d.turbineRpm < 1180 ? 18 : 0) + (d.turbineRpm > 1545 ? 14 : 0));
    const syncLoadOk = d.gridBreakerClosed && !d.scramActive && d.turbineRpm > 1100;
    d.electricalPowerMW = syncLoadOk ? Math.round(1050 * Math.pow(p, 1.04) * Math.min(1, d.turbineRpm / 1500)) : 0;
    d.genMVA = Math.round(d.electricalPowerMW / 0.95);
    d.genMvar = Math.round(d.genMVA * 0.312);
    d.statorCurrentKA = +(d.genMVA / (1.732 * 25.0)).toFixed(1);
    d.gridVoltageKV = d.gridBreakerClosed ? +(400.0 + Math.sin(d.simTime * 0.7) * 0.4).toFixed(1) : 0.0;

    // 5. Condenser, Heat Balance & Tertiary Cooling
    d.heatRejectedMW = Math.max(35, d.thermalPowerMW - d.electricalPowerMW);
    d.thermalEffPct = d.thermalPowerMW > 40 && d.electricalPowerMW > 0 ? +((d.electricalPowerMW / d.thermalPowerMW) * 100).toFixed(1) : 0.0;
    d.heatRateKJ = d.thermalEffPct > 1 ? Math.round(3600 / (d.thermalEffPct / 100)) : 0;
    d.condenserPressureKPa = +(3.5 + 1.5 * p).toFixed(1);
    d.condenserTempC = +(26.5 + 6.5 * p).toFixed(1);
    d.coolingInletTempC = 22.0;
    d.coolingOutletTempC = +(22.0 + 10.0 * Math.min(1.15, d.heatRejectedMW / 2050)).toFixed(1);
    d.coolingFlowM3S = +(48.0 * (0.32 + 0.68 * p)).toFixed(1);

    // 6. Alarms & 0.5s Rolling Trend Sampling
    this._updateAlarms();
    if (isPlaying && d.simTime - this.lastSampleTime >= 0.5) {
      this.lastSampleTime = d.simTime;
      this.history.push({
        t: +d.simTime.toFixed(1),
        thMW: d.thermalPowerMW,
        elMW: d.electricalPowerMW,
        pPrim: d.primaryPressureMPa,
        tHot: d.primaryHotTempC,
        tCold: d.primaryColdTempC,
        pzrLvl: d.pzrLevelPct,
        rodWithdrawnPct: +(100 - d.controlRodInsertionPct).toFixed(1)
      });
      if (this.history.length > 120) this.history.shift();
    }
  }
};
