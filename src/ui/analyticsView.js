// Complete Plant Analytics & KPI Dashboard Page
// 8 Live KPI Cards, 3 Multi-Series Canvas Trend Charts, 6-Subsystem Breakdown Table,
// Rankine Energy Balance & Sequence of Events (SOE) Log.
// Zero Placeholder Rule: Never renders '—', 'N/A', 'TBD', Infinity, or NaN.

import { drawMultiSeriesChart } from './charts.js';
import { formatPeriod, formatMetric } from '../sim/simulationEngine.js';

export const AnalyticsView = {
  container: null,
  lastSoeSeq: -1,

  mount(container, onClearSoe) {
    if (!container) return;
    this.container = container;

    container.innerHTML = `
      <div class="mcr-pane-header">
        <div class="mcr-pane-title">
          <span>PLANT ANALYTICS, EFFICIENCY &amp; KPI DASHBOARD</span>
          <span id="ana-mode-badge" class="status-badge ok">MODE 1 • POWER OP</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">
          Live thermodynamic &amp; operational performance sourced from Unit-1 coupled PWR simulation
        </div>
      </div>

      <!-- 8 Live KPI Cards -->
      <div class="kpi-grid-8">
        <div class="kpi-card">
          <div class="kpi-card-label">Net Electrical Output</div>
          <div id="kpi-net-mwe" class="kpi-card-val" style="color:var(--mcr-emerald)">1002.0 MWe</div>
          <div id="kpi-gross-mwe" class="kpi-card-sub">Gross: 1050 MWe • Cumul: 12450.0 MWh</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Core Thermal Power</div>
          <div id="kpi-th-mw" class="kpi-card-val" style="color:var(--mcr-amber)">3100 MWth</div>
          <div id="kpi-flux-sub" class="kpi-card-sub">Flux: 100.0% • Period: STABLE</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Net Thermal Efficiency</div>
          <div id="kpi-net-eff" class="kpi-card-val" style="color:var(--mcr-sky)">32.3 %</div>
          <div id="kpi-gross-eff" class="kpi-card-sub">Gross Rankine: 33.9% • Iso: 88.4%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Capacity Factor</div>
          <div id="kpi-cap-factor" class="kpi-card-val">100.0 %</div>
          <div id="kpi-avail-sub" class="kpi-card-sub">Grid Availability: 100.0%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Net Heat Rate</div>
          <div id="kpi-heat-rate" class="kpi-card-val">10628 kJ/kWh</div>
          <div id="kpi-core-dt-sub" class="kpi-card-sub">Core ΔT: 34.0 °C</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Min DNBR Margin</div>
          <div id="kpi-dnbr" class="kpi-card-val">2.18</div>
          <div id="kpi-subcool-sub" class="kpi-card-sub">Subcooling: 18.8 °C</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Condenser Vacuum</div>
          <div id="kpi-cond-vac" class="kpi-card-val">5.0 kPa</div>
          <div id="kpi-cond-temp" class="kpi-card-sub">Sat Temp: 33.0 °C • Outfall: 32.0 °C</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Auxiliary House Load</div>
          <div id="kpi-aux-load" class="kpi-card-val">48.0 MWe</div>
          <div id="kpi-aux-pct" class="kpi-card-sub">4.6% of Gross • 400.0 kV Bus</div>
        </div>
      </div>

      <!-- 3 Multi-Series Live Canvas Trend Charts -->
      <div class="analytics-charts-3">
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>Chart A: Power, Flux &amp; Rod Position</span>
            <span>MW / %</span>
          </div>
          <canvas id="chart-power-flux" class="analytics-chart-canvas"></canvas>
        </div>
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>Chart B: Primary &amp; Secondary Thermo-Hydraulics</span>
            <span>°C / MPa / %</span>
          </div>
          <canvas id="chart-rcs-thermo" class="analytics-chart-canvas"></canvas>
        </div>
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>Chart C: Efficiency, Condenser &amp; Cooling/Cnmt</span>
            <span>% / kPa / °C</span>
          </div>
          <canvas id="chart-eff-cooling" class="analytics-chart-canvas"></canvas>
        </div>
      </div>

      <!-- Bottom Grid: 6-Subsystem Breakdown Table + Energy Balance & SOE Log -->
      <div class="analytics-bottom-grid">
        <div class="mcr-card" style="overflow-x:auto">
          <div class="mcr-card-title">
            <span>Full 6-Subsystem Telemetry Breakdown</span>
            <span>LIVE AUDIT</span>
          </div>
          <table class="subsystem-table">
            <thead>
              <tr>
                <th>Subsystem</th>
                <th>Live Primary Metrics</th>
                <th>Setpoint / Design Limit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody id="ana-subsystem-tbody"></tbody>
          </table>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="mcr-card">
            <div class="mcr-card-title">
              <span>Rankine Cycle Energy Balance</span>
              <span id="ana-balance-total">3100 MWth</span>
            </div>
            <div class="energy-balance-bar">
              <div id="bar-bal-net" style="width:32.3%;background:#10b981" title="Net Electrical Export"></div>
              <div id="bar-bal-aux" style="width:1.6%;background:#8b5cf6" title="Plant Auxiliary Load"></div>
              <div id="bar-bal-loss" style="width:66.1%;background:#0284c7" title="Condenser & Cooling Heat Rejection"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">
              <span id="lbl-bal-net" style="color:#6ee7b7">Net: 1002.0 MWe (32.3%)</span>
              <span id="lbl-bal-aux" style="color:#c4b5fd">Aux: 48.0 MWe (1.6%)</span>
              <span id="lbl-bal-loss" style="color:#7dd3fc">Rejected: 2050 MWth (66.1%)</span>
            </div>
          </div>

          <div class="mcr-card" style="flex:1;display:flex;flex-direction:column">
            <div class="mcr-card-title">
              <span>Sequence of Events (SOE) Log <span id="soe-count">(0)</span></span>
              <button type="button" id="btn-soe-clear" class="mcr-btn" style="height:20px;font-size:9.5px">Clear</button>
            </div>
            <div id="soe-log-list" class="soe-list mcr-scroll"></div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-soe-clear')?.addEventListener('click', () => {
      if (typeof onClearSoe === 'function') onClearSoe();
    });
  },

  drawCharts(history) {
    if (!Array.isArray(history) || history.length < 2) return;

    drawMultiSeriesChart(
      document.getElementById('chart-power-flux'),
      history,
      [
        { key: 'thMW', min: 0, max: 3250, color: '#fb923c', fill: 'rgba(251,146,60,0.14)', label: 'Thermal', unit: ' MW', decimals: 0 },
        { key: 'netMW', min: 0, max: 1150, color: '#34d399', label: 'Net Elec', unit: ' MW', decimals: 0 },
        { key: 'fluxPct', min: 0, max: 110, color: '#facc15', dashed: true, label: 'Flux', unit: '%', decimals: 1 },
        { key: 'rodPct', min: 0, max: 100, color: '#38bdf8', dashed: true, label: 'Rod Bank', unit: '%', decimals: 1 }
      ],
      { yTag: 'POWER & RODS' }
    );

    drawMultiSeriesChart(
      document.getElementById('chart-rcs-thermo'),
      history,
      [
        { key: 'tHot', min: 240, max: 350, color: '#ef4444', fill: 'rgba(239,68,68,0.10)', label: 'T-Hot', unit: '°C', decimals: 1 },
        { key: 'tCold', min: 240, max: 350, color: '#60a5fa', label: 'T-Cold', unit: '°C', decimals: 1 },
        { key: 'pPrim', min: 12.0, max: 17.0, color: '#fbbf24', label: 'RCS P', unit: ' MPa', decimals: 2 },
        { key: 'pzrLvl', min: 15, max: 85, color: '#2dd4bf', dashed: true, label: 'PZR Lvl', unit: '%', decimals: 1 }
      ],
      { yTag: 'RCS THERMO' }
    );

    drawMultiSeriesChart(
      document.getElementById('chart-eff-cooling'),
      history,
      [
        { key: 'effPct', min: 0, max: 40, color: '#38bdf8', fill: 'rgba(56,189,248,0.12)', label: 'Net Eff', unit: '%', decimals: 1 },
        { key: 'condKPa', min: 2, max: 12, color: '#a78bfa', label: 'Cond Vac', unit: ' kPa', decimals: 1 },
        { key: 'coolOutC', min: 18, max: 45, color: '#22d3ee', label: 'Outfall', unit: '°C', decimals: 1 },
        { key: 'cnmtKPa', min: 95, max: 145, color: '#fb7185', dashed: true, label: 'Cnmt P', unit: ' kPa', decimals: 1 }
      ],
      { yTag: 'EFF & SINK' }
    );
  },

  update(sim, history, events, eventSeq) {
    if (!this.container || !sim) return;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && el.textContent !== text) el.textContent = text;
    };

    const modeBadge = document.getElementById('ana-mode-badge');
    if (modeBadge) {
      modeBadge.textContent = sim.plantMode;
      modeBadge.className = `status-badge ${sim.scramActive ? 'crit' : !sim.rcp1On || !sim.rcp2On || !sim.gridBreakerClosed ? 'warn' : 'ok'}`;
    }

    // 8 KPI Cards (Zero Placeholder Rule strictly enforced)
    setText('kpi-net-mwe', `${formatMetric(sim.netElectricalMW, 1)} MWe`);
    setText('kpi-gross-mwe', `Gross: ${sim.electricalPowerMW} MWe • Cumul: ${formatMetric(sim.cumulativeMWh, 1)} MWh`);

    setText('kpi-th-mw', `${sim.thermalPowerMW} MWth`);
    setText('kpi-flux-sub', `Flux: ${formatMetric(sim.neutronFluxPct, 1)}% • Period: ${formatPeriod(sim.reactorPeriodSec)}`);

    setText('kpi-net-eff', `${formatMetric(sim.netEfficiencyPct, 1)} %`);
    setText('kpi-gross-eff', `Gross Rankine: ${formatMetric(sim.thermalEffPct, 1)}% • Iso: ${formatMetric(sim.turbineIsoEffPct, 1)}%`);

    setText('kpi-cap-factor', `${formatMetric(sim.capacityFactorPct, 1)} %`);
    setText('kpi-avail-sub', `Grid Availability: ${formatMetric(sim.availabilityPct, 1)}%`);

    setText('kpi-heat-rate', `${Math.round(sim.heatRateKJ || 0)} kJ/kWh`);
    setText('kpi-core-dt-sub', `Core ΔT: ${formatMetric(sim.coreDeltaTC, 1)} °C`);

    setText('kpi-dnbr', formatMetric(sim.dnbrEstimate, 2));
    setText('kpi-subcool-sub', `Subcooling: ${formatMetric(sim.subcoolingMarginC, 1)} °C`);

    setText('kpi-cond-vac', `${formatMetric(sim.condenserPressureKPa, 1)} kPa`);
    setText('kpi-cond-temp', `Sat Temp: ${formatMetric(sim.condenserTempC, 1)} °C • Outfall: ${formatMetric(sim.coolingOutletTempC, 1)} °C`);

    const auxPct = sim.electricalPowerMW > 10 ? (sim.auxLoadMW / sim.electricalPowerMW) * 100 : 100.0;
    setText('kpi-aux-load', `${formatMetric(sim.auxLoadMW, 1)} MWe`);
    setText('kpi-aux-pct', `${formatMetric(auxPct, 1)}% of Gross • ${formatMetric(sim.gridVoltageKV, 1)} kV Bus`);

    // 3 Charts
    this.drawCharts(history);

    // Energy Balance Bar
    const th = Math.max(1, sim.thermalPowerMW);
    const netPct = Math.min(45, (sim.netElectricalMW / th) * 100);
    const auxThPct = Math.min(15, (sim.auxLoadMW / th) * 100);
    const lossPct = Math.max(0, 100 - netPct - auxThPct);

    setText('ana-balance-total', `${sim.thermalPowerMW} MWth`);
    const bNet = document.getElementById('bar-bal-net');
    const bAux = document.getElementById('bar-bal-aux');
    const bLoss = document.getElementById('bar-bal-loss');
    if (bNet) bNet.style.width = `${netPct.toFixed(1)}%`;
    if (bAux) bAux.style.width = `${auxThPct.toFixed(1)}%`;
    if (bLoss) bLoss.style.width = `${lossPct.toFixed(1)}%`;

    setText('lbl-bal-net', `Net: ${formatMetric(sim.netElectricalMW, 1)} MWe (${netPct.toFixed(1)}%)`);
    setText('lbl-bal-aux', `Aux: ${formatMetric(sim.auxLoadMW, 1)} MWe (${auxThPct.toFixed(1)}%)`);
    setText('lbl-bal-loss', `Rejected: ${sim.heatRejectedMW} MWth (${lossPct.toFixed(1)}%)`);

    // 6-Subsystem Breakdown Table
    this._renderSubsystemTable(sim);

    // SOE Log
    this._renderSoe(events, eventSeq);
  },

  _renderSubsystemTable(sim) {
    const tbody = document.getElementById('ana-subsystem-tbody');
    if (!tbody) return;

    const rows = [
      {
        name: '1. Reactor Core',
        metrics: `${sim.thermalPowerMW} MWth • ${formatMetric(sim.neutronFluxPct, 1)}% Flux • Rod ${Math.round(sim.rodBankSteps)}/228 • Fuel ${formatMetric(sim.fuelCenterlineTempC, 0)}°C`,
        limit: '3100 MWth / DNBR >= 1.30',
        status: sim.scramActive ? ['crit', 'TRIPPED'] : sim.dnbrEstimate < 1.5 ? ['warn', 'MARGIN'] : ['ok', 'NOMINAL']
      },
      {
        name: '2. Primary RCS',
        metrics: `${formatMetric(sim.primaryPressureMPa, 2)} MPa • ${formatMetric(sim.primaryHotTempC, 1)}/${formatMetric(sim.primaryColdTempC, 1)}°C • ${sim.primaryFlowKgS} kg/s • PZR ${formatMetric(sim.pzrLevelPct, 1)}%`,
        limit: '15.50 MPa / Subcool >= 12°C',
        status:
          sim.subcoolingMarginC < 12 || sim.primaryPressureMPa < 14.8 || sim.primaryPressureMPa > 16.05
            ? ['crit', 'ALARM']
            : !sim.rcp1On || !sim.rcp2On
              ? ['warn', 'DEGRADED']
              : ['ok', 'NOMINAL']
      },
      {
        name: '3. Turbine & Feedwater',
        metrics: `${formatMetric(sim.steamPressureMPa, 2)} MPa • ${sim.steamFlowKgS} kg/s • ${sim.turbineRpm} RPM • Vib ${sim.turbineVibUm} um • SG ${formatMetric(sim.sg1LevelPct, 1)}%`,
        limit: '1500 RPM / Cond <= 8.0 kPa',
        status:
          sim.condenserPressureKPa > 8.0 || sim.turbineRpm > 1550
            ? ['warn', 'CAUTION']
            : ['ok', 'NOMINAL']
      },
      {
        name: '4. Cooling Sink & Outfall',
        metrics: `Outfall ${formatMetric(sim.coolingOutletTempC, 1)}°C • Return ${formatMetric(sim.coolingInletTempC, 1)}°C • ${formatMetric(sim.coolingFlowM3S, 1)} m³/s • Basin ${formatMetric(sim.basinLevelPct, 1)}%`,
        limit: '48.0 m³/s / Basin 60–95%',
        status: !sim.cwp1On || !sim.cwp2On ? ['warn', '1-PUMP'] : ['ok', 'NOMINAL']
      },
      {
        name: '5. Containment & Safety',
        metrics: `${formatMetric(sim.containmentPressureKPa, 1)} kPa • ${formatMetric(sim.containmentTempC, 1)}°C • RMS ${formatMetric(sim.containmentRadMSvH, 3)} mSv/h • RWST ${formatMetric(sim.rwstLevelPct, 1)}%`,
        limit: '101.3 kPa / RMS < 0.05 mSv/h',
        status:
          sim.containmentPressureKPa > 110 || sim.containmentRadMSvH > 0.05
            ? ['crit', 'ISOLATED']
            : ['ok', 'NOMINAL']
      },
      {
        name: '6. Auxiliary, EDG & Grid',
        metrics: `Boron ${sim.boronPpm} ppm • SFP ${formatMetric(sim.sfpTempC, 1)}°C • EDG ${sim.edgAStatus}/${sim.edgBStatus} • ${formatMetric(sim.gridVoltageKV, 1)} kV`,
        limit: '400.0 kV / 52G Closed',
        status: !sim.gridBreakerClosed ? ['warn', '52G OPEN'] : ['ok', 'NOMINAL']
      }
    ];

    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td style="font-weight:700;color:var(--mcr-ink-strong);white-space:nowrap">${r.name}</td>
        <td style="font-family:var(--font-mono);font-size:10.5px">${r.metrics}</td>
        <td style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted);white-space:nowrap">${r.limit}</td>
        <td><span class="status-badge ${r.status[0]}">${r.status[1]}</span></td>
      </tr>
    `
      )
      .join('');
  },

  _renderSoe(events, eventSeq) {
    const list = document.getElementById('soe-log-list');
    if (!list) return;
    if (eventSeq === this.lastSoeSeq && list.children.length > 0) return;
    this.lastSoeSeq = eventSeq;

    const countEl = document.getElementById('soe-count');
    if (countEl) countEl.textContent = `(${events.length})`;

    const badgeMap = {
      CRIT: 'crit',
      WARN: 'warn',
      OPER: 'ok',
      INFO: 'ok'
    };

    list.innerHTML = events
      .map(
        (ev) => `
      <div class="soe-row">
        <span style="color:var(--mcr-dim);flex-shrink:0">${ev.tStr}</span>
        <span class="status-badge ${badgeMap[ev.sev] || 'ok'}" style="flex-shrink:0">${ev.tag}</span>
        <span style="color:var(--mcr-ink)">${ev.msg}</span>
      </div>
    `
      )
      .join('');
  }
};
