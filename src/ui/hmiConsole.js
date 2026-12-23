// Full-Plant Operator HMI Console (6 Interactive Stations Wired to SimulationEngine)

import { SimulationEngine, formatPeriod, formatMetric } from '../sim/simulationEngine.js';

const DRILL_DESCS = {
  normal: 'All 2 RCS loops active; core criticality nominal at 3100 MWth / 1002.0 MWe net.',
  'load-follow': 'Grid dispatch maneuver: Auto rod bank stepping in to ramp plant smoothly to 65%.',
  'rcp-trip': 'Single RCP-2 pump trip: Loop 2 flywheel coastdown elevates Core ΔT and asserts RCP-2 alarm.',
  'load-reject': 'Main Breaker 52G opened: Net export drops to 0 MWe; turbine governor throttles overspeed.',
  'cnmt-drill': 'Containment Isolation & Spray drill: Isolation valves closed, Spray ON, pressure/rad transient.',
  scram: 'Reactor SCRAM active: Control rods dropped, core flux decayed, 52G tripped automatically.'
};

export const HmiConsole = {
  container: null,
  onSyncLoad: null,
  onToast: null,

  mount(container, { onSyncLoad, onToast } = {}) {
    if (!container) return;
    this.container = container;
    this.onSyncLoad = onSyncLoad;
    this.onToast = onToast;

    container.innerHTML = `
      <div class="mcr-pane-header">
        <div class="mcr-pane-title">
          <span>OPERATOR HMI CONTROL STATIONS (6 SUBSYSTEMS)</span>
          <span id="hmi-plant-mode-badge" class="status-badge ok">MODE 1 • POWER OP</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">
          Direct operator command &amp; transient simulation controls
        </div>
      </div>

      <div class="hmi-grid">
        <!-- Station 1: Reactor Protection & Rod Control -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>1. Reactor Protection &amp; Rod Control</span>
            <span id="hmi-rx-status" class="status-badge ok">MODE 1 · NOMINAL</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-scram" class="mcr-btn danger">REACTOR SCRAM</button>
            <button type="button" id="btn-hmi-reset-trip" class="mcr-btn success">RESET TRIP</button>
            <button type="button" id="btn-hmi-rod-auto" class="mcr-btn active">AUTO</button>
            <button type="button" id="btn-hmi-rod-man" class="mcr-btn">MANUAL</button>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-rod-in" class="mcr-btn">INSERT (-12)</button>
            <button type="button" id="btn-hmi-rod-out" class="mcr-btn">WITHDRAW (+12)</button>
            <button type="button" id="btn-hmi-boron-down" class="mcr-btn">BORON -25</button>
            <button type="button" id="btn-hmi-boron-up" class="mcr-btn">BORON +25</button>
          </div>
          <div style="margin-top:8px">
            <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px">
              <span style="color:var(--mcr-muted)">Rod Bank D Position</span>
              <span id="hmi-rod-steps" style="color:var(--mcr-ink-strong);font-weight:700">201 / 228 steps</span>
            </div>
            <div class="hmi-progress-track">
              <div id="hmi-rod-bar" class="hmi-progress-fill" style="width:88%"></div>
            </div>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">Neutron Flux</div><div id="hmi-flux" class="hmi-kv-val">100.0 %</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Reactivity / Period</div><div id="hmi-react-per" class="hmi-kv-val">0.0 pcm • STABLE</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Fuel Centerline</div><div id="hmi-fuel-t" class="hmi-kv-val">1185 °C</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Boron / Min DNBR</div><div id="hmi-boron-dnbr" class="hmi-kv-val">450 ppm • 2.18</div></div>
          </div>
        </div>

        <!-- Station 2: Primary RCS & Pressurizer -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>2. Primary RCS &amp; Pressurizer</span>
            <span id="hmi-pzr-p" class="status-badge ok">15.50 MPa</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-rcp1" class="mcr-btn active">RCP-1: <span id="hmi-rcp1-lbl">RUN</span></button>
            <button type="button" id="btn-hmi-rcp2" class="mcr-btn active">RCP-2: <span id="hmi-rcp2-lbl">RUN</span></button>
          </div>
          <div style="margin-top:8px;font-family:var(--font-mono);font-size:9.5px;color:var(--mcr-muted)">PZR BACKUP HEATERS</div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn active" data-htr-mode="AUTO">AUTO</button>
            <button type="button" class="mcr-btn" data-htr-mode="ON">ON</button>
            <button type="button" class="mcr-btn" data-htr-mode="OFF">OFF</button>
          </div>
          <div style="margin-top:7px;font-family:var(--font-mono);font-size:9.5px;color:var(--mcr-muted)">PZR SPRAY VALVE</div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn active" data-spr-mode="AUTO">AUTO</button>
            <button type="button" class="mcr-btn" data-spr-mode="ON">ON</button>
            <button type="button" class="mcr-btn" data-spr-mode="OFF">OFF</button>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">RCP-1 / RCP-2</div><div id="hmi-rcps-rpm" class="hmi-kv-val">1485 / 1485 RPM</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">PZR Level / Subcool</div><div id="hmi-pzr-sub" class="hmi-kv-val">58.0% • 18.8°C</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Heater / Spray</div><div id="hmi-htr-spr" class="hmi-kv-val">240 kW • 8%</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">CVCS Chg / Let</div><div id="hmi-cvcs-val" class="hmi-kv-val">5.2 / 5.2 kg/s</div></div>
          </div>
        </div>

        <!-- Station 3: Secondary Turbine, Feedwater & 52G Grid -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>3. Turbine, Feedwater &amp; 52G Grid</span>
            <span id="hmi-bkr-state" class="status-badge ok">52G CLOSED</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">Load Demand</span>
            <input type="range" id="hmi-load-slider" class="mcr-slider" min="0" max="100" value="100" style="flex:1" aria-label="HMI Load Demand Percent" />
            <span id="hmi-load-val" style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--mcr-sky);min-width:34px;text-align:right">100%</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn" data-load-preset="25">25%</button>
            <button type="button" class="mcr-btn" data-load-preset="50">50%</button>
            <button type="button" class="mcr-btn" data-load-preset="75">75%</button>
            <button type="button" class="mcr-btn" data-load-preset="100">100%</button>
            <button type="button" id="btn-hmi-bkr52g" class="mcr-btn amber">TOGGLE 52G</button>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-mfp1" class="mcr-btn active">MFP-1: <span id="hmi-mfp1-lbl">RUN</span></button>
            <button type="button" id="btn-hmi-mfp2" class="mcr-btn active">MFP-2: <span id="hmi-mfp2-lbl">RUN</span></button>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">Gross / Net MWe</div><div id="hmi-mwe" class="hmi-kv-val">1050 / 1002 MWe</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Turbine / Freq</div><div id="hmi-rpm-hz" class="hmi-kv-val">1500 RPM • 50.00 Hz</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Steam P / Flow</div><div id="hmi-stm-pf" class="hmi-kv-val">6.80 MPa • 1720 kg/s</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Condenser / MSR</div><div id="hmi-cond-msr" class="hmi-kv-val">5.0 kPa • 267.0°C</div></div>
          </div>
        </div>

        <!-- Station 4: Cooling Water & Outfall -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>4. Cooling Water &amp; Outfall Sink</span>
            <span id="hmi-cw-badge" class="status-badge ok">48.0 m³/s</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-cwp1" class="mcr-btn active">CWP-1: <span id="hmi-cwp1-lbl">ON</span></button>
            <button type="button" id="btn-hmi-cwp2" class="mcr-btn active">CWP-2: <span id="hmi-cwp2-lbl">ON</span></button>
            <button type="button" id="btn-hmi-makeup" class="mcr-btn active">Makeup: <span id="hmi-makeup-lbl">OPEN</span></button>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">Basin Level</div><div id="hmi-basin-lvl" class="hmi-kv-val">82.5 %</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Outfall / Return</div><div id="hmi-cw-temps" class="hmi-kv-val">32.0 / 22.0 °C</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Approach / Range</div><div id="hmi-cw-appr" class="hmi-kv-val">4.2 / 10.0 °C</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Heat Rejected</div><div id="hmi-qrej" class="hmi-kv-val">2050 MWth</div></div>
          </div>
        </div>

        <!-- Station 5: Containment, Safety & Auxiliary -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>5. Containment, Safety &amp; Aux</span>
            <span id="hmi-cnmt-badge" class="status-badge ok">101.3 kPa</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn active" data-spray-mode="AUTO">SPRAY AUTO</button>
            <button type="button" class="mcr-btn" data-spray-mode="ON">SPRAY ON</button>
            <button type="button" class="mcr-btn" data-spray-mode="OFF">SPRAY OFF</button>
            <button type="button" id="btn-hmi-cnmt-iso" class="mcr-btn">ISOL: <span id="hmi-iso-lbl">NORMAL</span></button>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-edga" class="mcr-btn">EDG-A: <span id="hmi-edga-lbl">STANDBY</span></button>
            <button type="button" id="btn-hmi-edgb" class="mcr-btn">EDG-B: <span id="hmi-edgb-lbl">STANDBY</span></button>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">Cnmt T / RH</div><div id="hmi-cnmt-trh" class="hmi-kv-val">28.5°C • 44.0%</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">RMS Radiation</div><div id="hmi-cnmt-rad" class="hmi-kv-val">0.002 mSv/h</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">ECCS / RWST</div><div id="hmi-eccs-rwst" class="hmi-kv-val">4.20 MPa • 96.5%</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">SFP Temp / Lvl</div><div id="hmi-sfp-val" class="hmi-kv-val">31.4°C • 98.2%</div></div>
          </div>
        </div>

        <!-- Station 6: Transient Training Drills -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>6. Transient Training Drills</span>
            <span id="hmi-drill-id" class="status-badge ok">NORMAL</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn active" data-scenario="normal">100% Base-Load</button>
            <button type="button" class="mcr-btn" data-scenario="load-follow">65% Load-Follow</button>
            <button type="button" class="mcr-btn" data-scenario="rcp-trip">Single RCP-2 Trip</button>
            <button type="button" class="mcr-btn" data-scenario="load-reject">52G Load Rejection</button>
            <button type="button" class="mcr-btn amber" data-scenario="cnmt-drill">Cnmt Isolation/Spray</button>
            <button type="button" class="mcr-btn danger" data-scenario="scram">Reactor SCRAM</button>
          </div>
          <div id="hmi-scenario-desc" style="margin-top:10px;padding:8px;border-radius:6px;background:rgba(7,13,24,0.85);border:1px solid rgba(51,65,85,0.75);font-size:11px;color:var(--mcr-ink);line-height:1.45">
            ${DRILL_DESCS.normal}
          </div>
        </div>
      </div>
    `;

    this._bindEvents();
  },

  _bindEvents() {
    const syncSlider = (pct) => {
      const sl = document.getElementById('hmi-load-slider');
      const val = document.getElementById('hmi-load-val');
      if (sl) sl.value = String(pct);
      if (val) val.textContent = `${pct}%`;
      if (typeof this.onSyncLoad === 'function') this.onSyncLoad(pct);
    };

    const toast = (msg, type = 'info') => {
      if (typeof this.onToast === 'function') this.onToast(msg, type);
    };

    document.getElementById('btn-hmi-scram')?.addEventListener('click', () => {
      SimulationEngine.scram('Operator Manual SCRAM Actuated from HMI');
      syncSlider(0);
      toast('REACTOR SCRAM INITIATED', 'crit');
    });

    document.getElementById('btn-hmi-reset-trip')?.addEventListener('click', () => {
      if (!SimulationEngine.data.scramActive) {
        toast('No active Reactor Trip to reset');
        return;
      }
      SimulationEngine.resetTrip();
      syncSlider(25);
      toast('Trip Reset — 25% Startup Power');
    });

    document.getElementById('btn-hmi-rod-auto')?.addEventListener('click', () => {
      SimulationEngine.toggleAuto(true);
      toast('Rod Control: AUTO');
    });

    document.getElementById('btn-hmi-rod-man')?.addEventListener('click', () => {
      SimulationEngine.toggleAuto(false);
      toast('Rod Control: MANUAL');
    });

    document.getElementById('btn-hmi-rod-in')?.addEventListener('click', () => {
      SimulationEngine.moveRods(-12);
      syncSlider(Math.round(SimulationEngine.targetPower * 100));
    });

    document.getElementById('btn-hmi-rod-out')?.addEventListener('click', () => {
      SimulationEngine.moveRods(12);
      syncSlider(Math.round(SimulationEngine.targetPower * 100));
    });

    document.getElementById('btn-hmi-boron-down')?.addEventListener('click', () => {
      SimulationEngine.setBoron(-25);
      toast(`Boron diluted to ${SimulationEngine.data.boronPpm} ppm`);
    });

    document.getElementById('btn-hmi-boron-up')?.addEventListener('click', () => {
      SimulationEngine.setBoron(25);
      toast(`Boron borated to ${SimulationEngine.data.boronPpm} ppm`);
    });

    document.getElementById('btn-hmi-rcp1')?.addEventListener('click', () => {
      SimulationEngine.toggleRcp(1);
      toast(`RCP-1 ${SimulationEngine.data.rcp1On ? 'STARTED' : 'TRIPPED'}`, SimulationEngine.data.rcp1On ? 'info' : 'warn');
    });

    document.getElementById('btn-hmi-rcp2')?.addEventListener('click', () => {
      SimulationEngine.toggleRcp(2);
      toast(`RCP-2 ${SimulationEngine.data.rcp2On ? 'STARTED' : 'TRIPPED'}`, SimulationEngine.data.rcp2On ? 'info' : 'warn');
    });

    this.container.querySelectorAll('[data-htr-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SimulationEngine.setPzrHeaterMode(btn.dataset.htrMode);
        toast(`PZR Heaters: ${btn.dataset.htrMode}`);
      });
    });

    this.container.querySelectorAll('[data-spr-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SimulationEngine.setPzrSprayMode(btn.dataset.sprMode);
        toast(`PZR Spray: ${btn.dataset.sprMode}`);
      });
    });

    document.getElementById('hmi-load-slider')?.addEventListener('input', (e) => {
      const pct = parseInt(e.target.value, 10);
      SimulationEngine.setLoadTarget(pct);
      syncSlider(pct);
    });

    this.container.querySelectorAll('[data-load-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pct = parseInt(btn.dataset.loadPreset, 10);
        SimulationEngine.setLoadTarget(pct);
        syncSlider(pct);
      });
    });

    document.getElementById('btn-hmi-bkr52g')?.addEventListener('click', () => {
      const ok = SimulationEngine.toggleBreaker52G();
      if (!ok) toast('52G Close Blocked: Reset Reactor Trip first', 'warn');
      else toast(`Breaker 52G ${SimulationEngine.data.gridBreakerClosed ? 'CLOSED' : 'OPENED'}`);
    });

    document.getElementById('btn-hmi-mfp1')?.addEventListener('click', () => {
      SimulationEngine.toggleMfp(1);
      toast(`MFP-1 ${SimulationEngine.data.mfp1On ? 'RUNNING' : 'STOPPED'}`);
    });

    document.getElementById('btn-hmi-mfp2')?.addEventListener('click', () => {
      SimulationEngine.toggleMfp(2);
      toast(`MFP-2 ${SimulationEngine.data.mfp2On ? 'RUNNING' : 'STOPPED'}`);
    });

    document.getElementById('btn-hmi-cwp1')?.addEventListener('click', () => {
      SimulationEngine.toggleCwp(1);
      toast(`CWP-1 ${SimulationEngine.data.cwp1On ? 'ON' : 'OFF'}`);
    });

    document.getElementById('btn-hmi-cwp2')?.addEventListener('click', () => {
      SimulationEngine.toggleCwp(2);
      toast(`CWP-2 ${SimulationEngine.data.cwp2On ? 'ON' : 'OFF'}`);
    });

    document.getElementById('btn-hmi-makeup')?.addEventListener('click', () => {
      SimulationEngine.toggleMakeup();
      toast(`Makeup Valve ${SimulationEngine.data.makeupValveOpen ? 'OPEN' : 'CLOSED'}`);
    });

    this.container.querySelectorAll('[data-spray-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SimulationEngine.toggleContainmentSpray(btn.dataset.sprayMode);
        toast(`Containment Spray: ${btn.dataset.sprayMode}`);
      });
    });

    document.getElementById('btn-hmi-cnmt-iso')?.addEventListener('click', () => {
      SimulationEngine.toggleContainmentIsolation();
      toast(
        `Containment Isolation: ${SimulationEngine.data.containmentIsolated ? 'ISOLATED' : 'NORMAL'}`,
        SimulationEngine.data.containmentIsolated ? 'warn' : 'info'
      );
    });

    document.getElementById('btn-hmi-edga')?.addEventListener('click', () => {
      SimulationEngine.toggleEdg('A');
      toast(`EDG-A: ${SimulationEngine.data.edgAStatus}`);
    });

    document.getElementById('btn-hmi-edgb')?.addEventListener('click', () => {
      SimulationEngine.toggleEdg('B');
      toast(`EDG-B: ${SimulationEngine.data.edgBStatus}`);
    });

    this.container.querySelectorAll('[data-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = btn.dataset.scenario;
        SimulationEngine.runDrill(sc);
        syncSlider(Math.round(SimulationEngine.targetPower * 100));
        const descEl = document.getElementById('hmi-scenario-desc');
        if (descEl) descEl.textContent = DRILL_DESCS[sc] || '';
        toast(`Training Drill: ${sc.toUpperCase()}`, sc === 'scram' ? 'crit' : 'info');
      });
    });
  },

  update(sim) {
    if (!this.container || !sim) return;
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && el.textContent !== text) el.textContent = text;
    };

    const modeBadge = document.getElementById('hmi-plant-mode-badge');
    if (modeBadge) {
      modeBadge.textContent = sim.plantMode;
      modeBadge.className = `status-badge ${sim.scramActive ? 'crit' : !sim.rcp1On || !sim.rcp2On || !sim.gridBreakerClosed ? 'warn' : 'ok'}`;
    }

    const rxBadge = document.getElementById('hmi-rx-status');
    if (rxBadge) {
      rxBadge.textContent = sim.scramActive ? 'SCRAM TRIPPED' : sim.powerFraction < 0.04 ? 'SHUTDOWN' : 'MODE 1 · NOMINAL';
      rxBadge.className = `status-badge ${sim.scramActive ? 'crit' : 'ok'}`;
    }

    document.getElementById('btn-hmi-rod-auto')?.classList.toggle('active', sim.autoControl);
    document.getElementById('btn-hmi-rod-man')?.classList.toggle('active', !sim.autoControl);

    const steps = Math.round(sim.rodBankSteps);
    setText('hmi-rod-steps', `${steps} / 228 steps`);
    const rodBar = document.getElementById('hmi-rod-bar');
    if (rodBar) rodBar.style.width = `${Math.round((steps / 228) * 100)}%`;

    setText('hmi-flux', `${formatMetric(sim.neutronFluxPct, 1)} %`);
    setText(
      'hmi-react-per',
      `${sim.reactivityPcm >= 0 ? '+' : ''}${formatMetric(sim.reactivityPcm, 1)} pcm • ${formatPeriod(sim.reactorPeriodSec)}`
    );
    setText('hmi-fuel-t', formatMetric(sim.fuelCenterlineTempC, 0, '°C'));
    setText('hmi-boron-dnbr', `${sim.boronPpm} ppm • ${formatMetric(sim.dnbrEstimate, 2)}`);

    setText('hmi-pzr-p', formatMetric(sim.primaryPressureMPa, 2, 'MPa'));
    setText('hmi-rcp1-lbl', sim.rcp1On ? 'RUN' : 'TRIP');
    setText('hmi-rcp2-lbl', sim.rcp2On ? 'RUN' : 'TRIP');
    document.getElementById('btn-hmi-rcp1')?.classList.toggle('active', sim.rcp1On);
    document.getElementById('btn-hmi-rcp1')?.classList.toggle('danger', !sim.rcp1On);
    document.getElementById('btn-hmi-rcp2')?.classList.toggle('active', sim.rcp2On);
    document.getElementById('btn-hmi-rcp2')?.classList.toggle('danger', !sim.rcp2On);

    this.container.querySelectorAll('[data-htr-mode]').forEach((b) =>
      b.classList.toggle('active', b.dataset.htrMode === sim.pzrHeaterMode)
    );
    this.container.querySelectorAll('[data-spr-mode]').forEach((b) =>
      b.classList.toggle('active', b.dataset.sprMode === sim.pzrSprayMode)
    );

    setText('hmi-rcps-rpm', `${sim.rcp1Rpm} / ${sim.rcp2Rpm} RPM`);
    setText('hmi-pzr-sub', `${formatMetric(sim.pzrLevelPct, 1)}% • ${formatMetric(sim.subcoolingMarginC, 1)}°C`);
    setText('hmi-htr-spr', `${sim.pzrHeaterKw} kW • ${sim.pzrSprayPct}%`);
    setText('hmi-cvcs-val', `${formatMetric(sim.chargingFlowKgS, 1)} / ${formatMetric(sim.letdownFlowKgS, 1)} kg/s`);

    const bkrEl = document.getElementById('hmi-bkr-state');
    if (bkrEl) {
      bkrEl.textContent = sim.gridBreakerClosed ? '52G CLOSED' : '52G OPEN';
      bkrEl.className = `status-badge ${sim.gridBreakerClosed ? 'ok' : 'crit'}`;
    }
    setText('hmi-mfp1-lbl', sim.mfp1On ? 'RUN' : 'OFF');
    setText('hmi-mfp2-lbl', sim.mfp2On ? 'RUN' : 'OFF');
    document.getElementById('btn-hmi-mfp1')?.classList.toggle('active', sim.mfp1On);
    document.getElementById('btn-hmi-mfp2')?.classList.toggle('active', sim.mfp2On);

    setText('hmi-mwe', `${sim.electricalPowerMW} / ${formatMetric(sim.netElectricalMW, 0)} MWe`);
    setText('hmi-rpm-hz', `${sim.turbineRpm} RPM • ${formatMetric(sim.generatorFreqHz, 2)} Hz`);
    setText('hmi-stm-pf', `${formatMetric(sim.steamPressureMPa, 2)} MPa • ${sim.steamFlowKgS} kg/s`);
    setText('hmi-cond-msr', `${formatMetric(sim.condenserPressureKPa, 1)} kPa • ${formatMetric(sim.msrReheatTempC, 1)}°C`);

    setText('hmi-cw-badge', `${formatMetric(sim.coolingFlowM3S, 1)} m³/s`);
    setText('hmi-cwp1-lbl', sim.cwp1On ? 'ON' : 'OFF');
    setText('hmi-cwp2-lbl', sim.cwp2On ? 'ON' : 'OFF');
    setText('hmi-makeup-lbl', sim.makeupValveOpen ? 'OPEN' : 'CLOSED');
    document.getElementById('btn-hmi-cwp1')?.classList.toggle('active', sim.cwp1On);
    document.getElementById('btn-hmi-cwp2')?.classList.toggle('active', sim.cwp2On);
    document.getElementById('btn-hmi-makeup')?.classList.toggle('active', sim.makeupValveOpen);

    setText('hmi-basin-lvl', `${formatMetric(sim.basinLevelPct, 1)} %`);
    setText('hmi-cw-temps', `${formatMetric(sim.coolingOutletTempC, 1)} / ${formatMetric(sim.coolingInletTempC, 1)} °C`);
    setText('hmi-cw-appr', `${formatMetric(sim.towerApproachC, 1)} / ${formatMetric(sim.towerRangeC, 1)} °C`);
    setText('hmi-qrej', `${sim.heatRejectedMW} MWth`);

    const cnmtBadge = document.getElementById('hmi-cnmt-badge');
    if (cnmtBadge) {
      cnmtBadge.textContent = formatMetric(sim.containmentPressureKPa, 1, 'kPa');
      cnmtBadge.className = `status-badge ${sim.containmentPressureKPa > 110 ? 'crit' : 'ok'}`;
    }

    this.container.querySelectorAll('[data-spray-mode]').forEach((b) =>
      b.classList.toggle('active', b.dataset.sprayMode === sim.containmentSprayMode)
    );
    setText('hmi-iso-lbl', sim.containmentIsolated ? 'ISOLATED' : 'NORMAL');
    document.getElementById('btn-hmi-cnmt-iso')?.classList.toggle('amber', sim.containmentIsolated);

    setText('hmi-edga-lbl', sim.edgAStatus);
    setText('hmi-edgb-lbl', sim.edgBStatus);
    document.getElementById('btn-hmi-edga')?.classList.toggle('success', sim.edgAStatus === 'RUNNING');
    document.getElementById('btn-hmi-edgb')?.classList.toggle('success', sim.edgBStatus === 'RUNNING');

    setText('hmi-cnmt-trh', `${formatMetric(sim.containmentTempC, 1)}°C • ${formatMetric(sim.containmentHumidityPct, 1)}%`);
    setText('hmi-cnmt-rad', formatMetric(sim.containmentRadMSvH, 3, 'mSv/h'));
    setText('hmi-eccs-rwst', `${formatMetric(sim.eccsAccumMPa, 2)} MPa • ${formatMetric(sim.rwstLevelPct, 1)}%`);
    setText('hmi-sfp-val', `${formatMetric(sim.sfpTempC, 1)}°C • ${formatMetric(sim.sfpLevelPct, 1)}%`);

    setText('hmi-drill-id', sim.scenarioId.toUpperCase());
    this.container.querySelectorAll('[data-scenario]').forEach((b) =>
      b.classList.toggle('active', b.dataset.scenario === sim.scenarioId)
    );
  }
};
