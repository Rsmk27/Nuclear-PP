import { AppStore, SimulationEngine } from './store.js';
import { SYSTEM_COLORS, SCENES, COMPONENT_CATALOG } from './data.js';
import { ViewerEngine } from './viewer.js';

export const MCRController = {
  SCENARIO_DESCS: {
    normal: 'All 2 RCS loops active; core criticality nominal at 3100 MWth / 1050 MWe.',
    'load-follow': 'Grid dispatch maneuver: Auto rod bank stepping in to ramp plant smoothly to 65%.',
    'rcp-trip': 'Single RCP-2 pump trip: Loop 2 flywheel coastdown rises Core ΔT and activates alarm.',
    'load-reject': 'Main Breaker 52G opened: Electrical load drops to 0 MWe; turbine governor throttles overspeed.',
    scram: 'Reactor SCRAM active: Control rods dropped, core flux decayed, turbine tripped on reverse flow.'
  },
  lastSoeCount: -1,

  init() {
    // Workspace mode pills (3D Twin / SCADA P&ID / HMI Console / Analytics)
    document.querySelectorAll('[data-ws-mode]').forEach((btn) => {
      btn.addEventListener('click', () => this.setWorkspace(btn.dataset.wsMode));
    });
    document.querySelectorAll('[data-mcr-tab]').forEach((btn) => {
      btn.addEventListener('click', () => this.setWorkspace(btn.dataset.mcrTab));
    });

    document.getElementById('btn-mcr-close').addEventListener('click', () => this.setWorkspace('3d'));
    document.getElementById('btn-mcr-expand').addEventListener('click', () => {
      const next = !AppStore.state.mcrExpanded;
      AppStore.set({ mcrExpanded: next });
      const drawer = document.getElementById('mcr-drawer');
      if (next) {
        drawer.classList.remove('h-[44vh]', 'max-h-[450px]');
        drawer.classList.add('h-[72vh]', 'max-h-[760px]');
      } else {
        drawer.classList.remove('h-[72vh]', 'max-h-[760px]');
        drawer.classList.add('h-[44vh]', 'max-h-[450px]');
      }
      if (AppStore.state.mcrWorkspace === 'analytics') this._drawAllCharts();
    });

    document.getElementById('btn-top-alarm-pill').addEventListener('click', () => {
      if (AppStore.state.mcrWorkspace === '3d') {
        this.setWorkspace('scada');
      } else {
        SimulationEngine.ackAllAlarms();
        this.update(SimulationEngine.data);
      }
    });

    document.getElementById('btn-ack-alarms').addEventListener('click', () => {
      SimulationEngine.ackAllAlarms();
      this.update(SimulationEngine.data);
      UIController.showToast('Active Alarms Acknowledged');
    });

    // Interactive SCADA P&ID blocks -> highlight & inspect 3D equipment
    document.querySelectorAll('.pid-comp[data-comp]').forEach((el) => {
      el.addEventListener('click', () => {
        const cid = el.dataset.comp;
        if (cid) {
          UIController.selectComponent(cid);
          UIController.showToast(`SCADA Focused: ${cid.toUpperCase()}`);
        }
      });
    });

    // HMI Console Controls
    document.getElementById('btn-hmi-scram').addEventListener('click', () => {
      AppStore.set({ isPlaying: true, reactorPower: 0 });
      SimulationEngine.triggerScram('Operator Manual SCRAM Actuated from HMI Console');
      this._syncPowerSliders(0);
      UIController.showToast('REACTOR SCRAM INITIATED!');
    });

    document.getElementById('btn-hmi-reset-scram').addEventListener('click', () => {
      if (!SimulationEngine.data.scramActive) {
        UIController.showToast('No Active Trip to Reset');
        return;
      }
      AppStore.set({ isPlaying: true, reactorPower: 25 });
      SimulationEngine.resetScram();
      this._syncPowerSliders(25);
      UIController.showToast('Trip Reset — 25% Startup Power');
    });

    document.getElementById('btn-hmi-rod-auto').addEventListener('click', () => {
      SimulationEngine.setAutoControl(true);
      UIController.showToast('Rod Control: AUTO');
    });
    document.getElementById('btn-hmi-rod-man').addEventListener('click', () => {
      SimulationEngine.setAutoControl(false);
      UIController.showToast('Rod Control: MANUAL');
    });

    document.getElementById('btn-hmi-rod-in').addEventListener('click', () => {
      AppStore.set({ isPlaying: true });
      SimulationEngine.stepRods(-12);
      const p = Math.round(SimulationEngine.targetPower * 100);
      this._syncPowerSliders(p);
    });
    document.getElementById('btn-hmi-rod-out').addEventListener('click', () => {
      AppStore.set({ isPlaying: true });
      SimulationEngine.stepRods(12);
      const p = Math.round(SimulationEngine.targetPower * 100);
      this._syncPowerSliders(p);
    });

    document.getElementById('btn-hmi-rcp1').addEventListener('click', () => {
      AppStore.set({ isPlaying: true });
      SimulationEngine.toggleRcp(1);
      UIController.showToast(`RCP-1 ${SimulationEngine.data.rcp1On ? 'Started' : 'Tripped'}`);
    });
    document.getElementById('btn-hmi-rcp2').addEventListener('click', () => {
      AppStore.set({ isPlaying: true });
      SimulationEngine.toggleRcp(2);
      UIController.showToast(`RCP-2 ${SimulationEngine.data.rcp2On ? 'Started' : 'Tripped'}`);
    });

    document.querySelectorAll('[data-htr-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AppStore.set({ isPlaying: true });
        SimulationEngine.setPzrHeaterMode(btn.dataset.htrMode);
      });
    });
    document.querySelectorAll('[data-spr-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AppStore.set({ isPlaying: true });
        SimulationEngine.setPzrSprayMode(btn.dataset.sprMode);
      });
    });

    const hmiLoad = document.getElementById('hmi-load-slider');
    hmiLoad.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      AppStore.set({ isPlaying: true, reactorPower: val });
      SimulationEngine.setPowerPercent(val);
      this._syncPowerSliders(val);
    });

    document.querySelectorAll('[data-load-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.loadPreset, 10);
        AppStore.set({ isPlaying: true, reactorPower: val });
        SimulationEngine.setPowerPercent(val);
        this._syncPowerSliders(val);
      });
    });

    document.getElementById('btn-hmi-bkr52g').addEventListener('click', () => {
      AppStore.set({ isPlaying: true });
      const ok = SimulationEngine.toggleGridBreaker();
      if (!ok) UIController.showToast('52G Interlock: Reset Reactor Trip first');
    });

    document.querySelectorAll('[data-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = btn.dataset.scenario;
        AppStore.set({ isPlaying: true });
        SimulationEngine.applyScenario(sc);
        this._syncPowerSliders(Math.round(SimulationEngine.targetPower * 100));
        document.getElementById('hmi-scenario-desc').textContent = this.SCENARIO_DESCS[sc] || '';
        UIController.showToast(`Scenario Activated: ${sc.toUpperCase()}`);
      });
    });

    document.getElementById('btn-soe-clear').addEventListener('click', () => {
      SimulationEngine.events = [];
      SimulationEngine.logEvent('OPER', 'SOE', 'Event sequence log cleared by operator.');
      this._renderSoe();
    });

    window.addEventListener('resize', () => {
      if (AppStore.state.mcrWorkspace === 'analytics') this._drawAllCharts();
    });
  },

  _syncPowerSliders(pct) {
    const pSlider = document.getElementById('power-slider');
    const hSlider = document.getElementById('hmi-load-slider');
    if (pSlider) pSlider.value = String(pct);
    if (hSlider) hSlider.value = String(pct);
    document.getElementById('power-value').textContent = `${pct}%`;
    document.getElementById('hmi-load-val').textContent = `${pct}%`;
    AppStore.set({ reactorPower: pct });
  },

  setWorkspace(mode) {
    if (!['3d', 'scada', 'hmi', 'analytics'].includes(mode)) return;
    AppStore.set({ mcrWorkspace: mode });
    const drawer = document.getElementById('mcr-drawer');
    const showDrawer = mode !== '3d';
    drawer.classList.toggle('hidden', !showDrawer);

    document.querySelectorAll('[data-ws-mode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.wsMode === mode);
    });
    document.querySelectorAll('[data-mcr-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.mcrTab === mode);
    });

    if (showDrawer) {
      document.getElementById('mcr-pane-scada').classList.toggle('hidden', mode !== 'scada');
      document.getElementById('mcr-pane-hmi').classList.toggle('hidden', mode !== 'hmi');
      document.getElementById('mcr-pane-analytics').classList.toggle('hidden', mode !== 'analytics');
      this.update(SimulationEngine.data);
      if (mode === 'analytics') {
        requestAnimationFrame(() => this._drawAllCharts());
      }
    }
  },

  update(sim) {
    // 1. Update Top Compact Plant Mode & Alarm Pill (Always Visible)
    const modeDot = document.getElementById('top-mode-dot');
    const modeText = document.getElementById('top-mode-text');
    const alarmPill = document.getElementById('btn-top-alarm-pill');
    modeText.textContent = sim.plantMode.split('•')[0].trim();
    let activeAlms = 0, critAlms = 0, unackAlms = 0;
    for (const k of Object.keys(SimulationEngine.alarms)) {
      const al = SimulationEngine.alarms[k];
      if (al.active) {
        activeAlms++;
        if (al.sev === 'crit') critAlms++;
        if (!al.ack) unackAlms++;
      }
      const tile = document.getElementById(al.id);
      if (tile) {
        tile.className = 'alm-tile';
        if (al.active) {
          tile.classList.add(al.ack ? `ack-${al.sev}` : `unack-${al.sev}`);
        }
      }
    }
    modeDot.className = `w-2 h-2 rounded-full shrink-0 ${critAlms > 0 ? 'bg-red-600 animate-ping' : (activeAlms > 0 ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500')}`;
    alarmPill.textContent = activeAlms === 0 ? '0 ALMS' : `${activeAlms} ALM${activeAlms > 1 ? 'S' : ''}${unackAlms > 0 ? ' !' : ''}`;
    alarmPill.className = `px-1.5 py-0.5 rounded font-mono text-[10px] font-bold hover:brightness-95 cursor-pointer ${critAlms > 0 ? 'bg-red-600 text-white' : (activeAlms > 0 ? 'bg-amber-400 text-slate-950' : 'bg-emerald-100 text-emerald-800')}`;

    if (AppStore.state.mcrWorkspace === '3d') return;

    // 2. SCADA P&ID Mimic Updates
    if (AppStore.state.mcrWorkspace === 'scada') {
      const badge = document.getElementById('pid-mode-badge');
      badge.textContent = sim.plantMode;
      badge.className = `px-1.5 py-0.5 rounded font-bold border ${sim.scramActive ? 'bg-red-950 border-red-600 text-red-300' : (activeAlms > 0 ? 'bg-amber-950 border-amber-600 text-amber-300' : 'bg-emerald-950 border-emerald-700/60 text-emerald-300')}`;

      document.getElementById('pid-ni41').textContent = `${sim.neutronFluxPct.toFixed(1)}%`;
      document.getElementById('pid-ti401').textContent = `${sim.primaryHotTempC.toFixed(1)}°C`;
      document.getElementById('pid-ti402').textContent = `${sim.primaryColdTempC.toFixed(1)}°C`;
      document.getElementById('pid-pi403').textContent = sim.primaryPressureMPa.toFixed(2);
      document.getElementById('pid-li459').textContent = `${Math.round(sim.pzrLevelPct)}%`;
      document.getElementById('pid-fi411').textContent = `L1:${sim.loop1FlowPct}%`;
      document.getElementById('pid-fi412').textContent = `L2:${sim.loop2FlowPct}%`;
      document.getElementById('pid-pi501').textContent = `${sim.steamPressureMPa.toFixed(2)} MPa`;
      document.getElementById('pid-si601').textContent = `${sim.turbineRpm} RPM`;
      document.getElementById('pid-ei701').textContent = `${sim.electricalPowerMW} MWe`;
      document.getElementById('pid-pi801').textContent = `PI-801: ${sim.condenserPressureKPa.toFixed(1)} kPa`;
      document.getElementById('pid-ti901').textContent = `${sim.coolingOutletTempC.toFixed(1)}°C`;

      // Rod bank bar + core glow + levels + breaker + pump lamps
      const insH = Math.max(4, Math.min(44, (sim.controlRodInsertionPct / 100) * 44));
      document.getElementById('pid-rod-bar').setAttribute('height', insH.toFixed(1));
      document.getElementById('pid-core-glow').setAttribute('fill-opacity', Math.max(0.08, sim.neutronFluxPct / 170).toFixed(2));

      const pzrH = Math.max(10, Math.min(62, (sim.pzrLevelPct / 100) * 64));
      const pzrEl = document.getElementById('pid-pzr-lvl-rect');
      pzrEl.setAttribute('y', (114 - pzrH).toFixed(1));
      pzrEl.setAttribute('height', pzrH.toFixed(1));
      document.getElementById('pid-pzr-htr-ind').setAttribute('fill', sim.pzrHeaterKw > 300 ? '#fb923c' : '#475569');
      document.getElementById('pid-pzr-spr-ind').setAttribute('fill', sim.pzrSprayPct > 20 ? '#38bdf8' : '#334155');

      const setLamp = (id, on) => {
        const el = document.getElementById(id);
        el.setAttribute('fill', on ? '#064e3b' : '#450a0a');
        el.setAttribute('stroke', on ? '#34d399' : '#f87171');
      };
      setLamp('pid-rcp1-lamp', sim.rcp1On);
      setLamp('pid-rcp2-lamp', sim.rcp2On);

      const bkr = document.getElementById('pid-bkr-52g');
      if (sim.gridBreakerClosed) {
        bkr.setAttribute('y2', '108');
        bkr.setAttribute('stroke', '#10b981');
      } else {
        bkr.setAttribute('y2', '97');
        bkr.setAttribute('stroke', '#f87171');
      }

      document.getElementById('pid-flow-hot1').classList.toggle('stopped', sim.loop1FlowPct < 10);
      document.getElementById('pid-flow-cold1').classList.toggle('stopped', sim.loop1FlowPct < 10);
      document.getElementById('pid-flow-hot2').classList.toggle('stopped', sim.loop2FlowPct < 10);
      document.getElementById('pid-flow-cold2').classList.toggle('stopped', sim.loop2FlowPct < 10);
      document.getElementById('pid-flow-steam1').classList.toggle('stopped', sim.steamFlowKgS < 40);
      document.getElementById('pid-flow-steam2').classList.toggle('stopped', sim.steamFlowKgS < 40);
      document.getElementById('pid-flow-feed').classList.toggle('stopped', sim.steamFlowKgS < 40);
      document.getElementById('pid-flow-grid').classList.toggle('stopped', !sim.gridBreakerClosed || sim.electricalPowerMW < 5);

      document.getElementById('scada-thmw').textContent = `${sim.thermalPowerMW} MWth`;
      document.getElementById('scada-dt').textContent = `${sim.coreDeltaTC.toFixed(1)} °C`;
      document.getElementById('scada-subcool').textContent = `${sim.subcoolingMarginC.toFixed(1)} °C`;
      document.getElementById('scada-dnbr').textContent = sim.dnbrEstimate.toFixed(2);
      document.getElementById('scada-react').textContent = `${sim.reactivityPcm >= 0 ? '+' : ''}${sim.reactivityPcm} pcm`;
      document.getElementById('scada-boron').textContent = `${sim.boronPpm} ppm`;
      document.getElementById('scada-stmflow').textContent = `${sim.steamFlowKgS} kg/s`;
      document.getElementById('scada-eff').textContent = `${sim.thermalEffPct.toFixed(1)} %`;
    }

    // 3. HMI Console Updates
    if (AppStore.state.mcrWorkspace === 'hmi') {
      const rxBadge = document.getElementById('hmi-rx-status');
      rxBadge.textContent = sim.scramActive ? 'SCRAM TRIPPED' : (sim.powerFraction < 0.04 ? 'SHUTDOWN' : 'CRITICAL');
      rxBadge.className = `px-1.5 py-0.5 rounded font-mono text-[9px] font-bold border ${sim.scramActive ? 'bg-red-950 border-red-600 text-red-300 animate-pulse' : 'bg-emerald-950 border-emerald-700 text-emerald-300'}`;

      document.getElementById('btn-hmi-rod-auto').classList.toggle('active', sim.autoControl);
      document.getElementById('btn-hmi-rod-man').classList.toggle('active', !sim.autoControl);
      const steps = Math.round(sim.rodBankSteps);
      document.getElementById('hmi-rod-steps').textContent = `${steps} / 228 steps`;
      document.getElementById('hmi-rod-bar').style.width = `${Math.round((steps / 228) * 100)}%`;
      document.getElementById('hmi-flux').textContent = `${sim.neutronFluxPct.toFixed(1)} %`;
      document.getElementById('hmi-react').textContent = `${sim.reactivityPcm >= 0 ? '+' : ''}${sim.reactivityPcm} pcm`;

      document.getElementById('hmi-pzr-p').textContent = `${sim.primaryPressureMPa.toFixed(2)} MPa`;
      const setRcpCard = (num, on, rpm) => {
        const st = document.getElementById(`hmi-rcp${num}-state`);
        st.textContent = on ? 'RUN' : 'TRIPPED';
        st.className = `font-bold ${on ? 'text-emerald-400' : 'text-red-400'}`;
        document.getElementById(`hmi-rcp${num}-rpm`).textContent = `${rpm} RPM`;
      };
      setRcpCard(1, sim.rcp1On, sim.rcp1Rpm);
      setRcpCard(2, sim.rcp2On, sim.rcp2Rpm);

      document.getElementById('hmi-pzr-htr-kw').textContent = `${sim.pzrHeaterKw} kW`;
      document.getElementById('hmi-pzr-spr-pct').textContent = `${sim.pzrSprayPct}%`;
      document.getElementById('hmi-pzr-lvl').textContent = `${sim.pzrLevelPct.toFixed(1)} %`;
      document.getElementById('hmi-subcool').textContent = `${sim.subcoolingMarginC.toFixed(1)} °C`;
      document.querySelectorAll('[data-htr-mode]').forEach(b => b.classList.toggle('active', b.dataset.htrMode === sim.pzrHeaterMode));
      document.querySelectorAll('[data-spr-mode]').forEach(b => b.classList.toggle('active', b.dataset.sprMode === sim.pzrSprayMode));

      const bkrEl = document.getElementById('hmi-bkr-state');
      bkrEl.textContent = sim.gridBreakerClosed ? '52G CLOSED' : '52G OPEN';
      bkrEl.className = `px-1.5 py-0.5 rounded font-mono text-[9px] font-bold border ${sim.gridBreakerClosed ? 'bg-emerald-950 border-emerald-700 text-emerald-300' : 'bg-red-950 border-red-600 text-red-300'}`;
      document.getElementById('hmi-mwe').textContent = `${sim.electricalPowerMW} MW`;
      document.getElementById('hmi-freq').textContent = `${sim.generatorFreqHz.toFixed(1)} Hz`;
      document.getElementById('hmi-kv').textContent = `${sim.gridVoltageKV.toFixed(0)} kV`;

      document.querySelectorAll('[data-scenario]').forEach(b => b.classList.toggle('active', b.dataset.scenario === sim.scenarioId));
    }

    // 4. Analytics & SOE Log Updates
    if (AppStore.state.mcrWorkspace === 'analytics') {
      this._drawAllCharts();
      document.getElementById('ana-eff-pct').textContent = `${sim.thermalEffPct.toFixed(1)}%`;
      document.getElementById('ana-heat-rate').textContent = sim.heatRateKJ || '—';
      const elRatio = sim.thermalPowerMW > 40 ? Math.min(45, (sim.electricalPowerMW / sim.thermalPowerMW) * 100) : 0;
      document.getElementById('bar-eff-el').style.width = `${elRatio.toFixed(1)}%`;
      document.getElementById('bar-eff-loss').style.width = `${(100 - elRatio).toFixed(1)}%`;
      document.getElementById('ana-subcool').textContent = `${sim.subcoolingMarginC.toFixed(1)}°C`;
      document.getElementById('ana-coredt').textContent = `${sim.coreDeltaTC.toFixed(1)}°C`;
      document.getElementById('ana-dnbr').textContent = sim.dnbrEstimate.toFixed(2);
      document.getElementById('ana-vib').textContent = `${sim.turbineVibUm} μm`;
      this._renderSoe();
    }
  },

  _renderSoe() {
    const list = document.getElementById('soe-log-list');
    if (!list) return;
    const count = SimulationEngine.eventSeq;
    if (count === this.lastSoeCount && list.children.length > 0) return;
    this.lastSoeCount = count;
    document.getElementById('soe-count').textContent = `(${SimulationEngine.events.length})`;

    const sevStyle = {
      CRIT: 'bg-red-950/90 text-red-300 border-red-700',
      WARN: 'bg-amber-950/90 text-amber-300 border-amber-700',
      OPER: 'bg-sky-950/90 text-sky-300 border-sky-700',
      INFO: 'bg-slate-800 text-slate-300 border-slate-600'
    };
    list.innerHTML = SimulationEngine.events.map(ev => `
      <div class="flex items-start gap-1.5 bg-slate-950/70 rounded px-1.5 py-1 border border-slate-800/90 leading-tight">
        <span class="text-slate-500 shrink-0">${ev.tStr}</span>
        <span class="px-1 rounded border text-[8.5px] font-bold shrink-0 ${sevStyle[ev.sev] || sevStyle.INFO}">${ev.tag}</span>
        <span class="text-slate-200">${ev.msg}</span>
      </div>
    `).join('');
  },

  _drawAllCharts() {
    const hist = SimulationEngine.history;
    if (!hist || hist.length < 2) return;

    this._drawChart(document.getElementById('chart-power-rods'), hist, [
      { key: 'thMW', min: 0, max: 3200, color: '#fb923c', fill: 'rgba(251,146,60,0.12)', label: 'MWth' },
      { key: 'elMW', min: 0, max: 1150, color: '#34d399', label: 'MWe' },
      { key: 'rodWithdrawnPct', min: 0, max: 100, color: '#38bdf8', dashed: true, label: 'Rod%' }
    ], '0..100%');

    this._drawChart(document.getElementById('chart-rcs-thermo'), hist, [
      { key: 'tHot', min: 250, max: 350, color: '#ef4444', fill: 'rgba(239,68,68,0.10)', label: 'Thot' },
      { key: 'tCold', min: 250, max: 350, color: '#60a5fa', label: 'Tcold' },
      { key: 'pPrim', min: 12.5, max: 17.0, color: '#fbbf24', label: 'MPa' },
      { key: 'pzrLvl', min: 15, max: 85, color: '#2dd4bf', dashed: true, label: 'PZR%' }
    ], 'RCS');
  },

  _drawChart(canvas, data, seriesList, yTag) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 24 || rect.height < 24) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width), h = Math.round(rect.height);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const padL = 8, padR = 72, padT = 10, padB = 12;
    const plotW = Math.max(20, w - padL - padR);
    const plotH = Math.max(20, h - padT - padB);

    // Background Gridlines
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.55)';
    ctx.lineWidth = 0.8;
    for (let g = 0; g <= 4; g++) {
      const y = padT + (g / 4) * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
    }
    for (let g = 0; g <= 5; g++) {
      const x = padL + (g / 5) * plotW;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
    }

    // Draw series polylines + live cursor pills
    ctx.font = 'bold 9.5px monospace';
    seriesList.forEach((s, idx) => {
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.fill ? 2.0 : 1.6;
      if (s.dashed) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      let lastX = padL, lastY = padT + plotH;
      for (let i = 0; i < data.length; i++) {
        const x = padL + (i / (data.length - 1)) * plotW;
        const norm = Math.max(0, Math.min(1, (data[i][s.key] - s.min) / (s.max - s.min)));
        const y = padT + (1 - norm) * plotH;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        lastX = x; lastY = y;
      }
      ctx.stroke();

      if (s.fill) {
        ctx.lineTo(lastX, padT + plotH);
        ctx.lineTo(padL, padT + plotH);
        ctx.closePath();
        ctx.fillStyle = s.fill;
        ctx.fill();
      }
      ctx.restore();

      // Live dot & right-edge label
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(lastX, lastY, 2.5, 0, Math.PI * 2);
      ctx.fill();

      const val = data[data.length - 1][s.key];
      ctx.fillStyle = s.color;
      ctx.fillText(`${s.label}:${val}`, w - padR + 5, padT + 11 + idx * 14);
    });

    ctx.fillStyle = 'rgba(148,163,184,0.65)';
    ctx.font = '9px monospace';
    ctx.fillText(yTag, padL + 3, padT + 10);
  }
};

/* =====================================================================
   11. UI CONTROLLER (Bindings, Info Panel, Telemetry & Shortcuts)
   ===================================================================== */
export const UIController = {
  lastTelemetryAt: 0,
  toastTimer: null,

  init() {
    SimulationEngine.init();
    this._populateModelDropdown();
    this._bindControls();
    this._bindKeyboard();
    MCRController.init();

    // Ensure info panel stacks cleanly above MCR drawer (z-40)
    const infoPanel = document.getElementById('info-panel');
    if (infoPanel) infoPanel.style.zIndex = '40';

    // Subscribe to state updates for synced UI indicators
    AppStore.subscribe((state) => this._syncUI(state));
    MCRController.update(SimulationEngine.data);
  },

  _populateModelDropdown() {
    const sel = document.getElementById('select-model');
    sel.innerHTML = '';
    for (const sc of SCENES) {
      const opt = document.createElement('option');
      opt.value = sc.id;
      opt.textContent = sc.name;
      sel.appendChild(opt);
    }
  },

  _bindControls() {
    // Model Dropdown & Prev/Next
    const selModel = document.getElementById('select-model');
    selModel.addEventListener('change', (e) => this.switchScene(e.target.value));

    document.getElementById('btn-prev-model').addEventListener('click', () => {
      const idx = SCENES.findIndex(s => s.id === AppStore.state.currentSceneId);
      const prev = SCENES[(idx - 1 + SCENES.length) % SCENES.length];
      this.switchScene(prev.id);
    });

    document.getElementById('btn-next-model').addEventListener('click', () => {
      const idx = SCENES.findIndex(s => s.id === AppStore.state.currentSceneId);
      const next = SCENES[(idx + 1) % SCENES.length];
      this.switchScene(next.id);
    });

    // Return to Complete Plant & Scene Details
    document.getElementById('btn-return-plant').addEventListener('click', () => this.switchScene('plant'));
    document.getElementById('btn-info-return-plant').addEventListener('click', () => this.switchScene('plant'));
    document.getElementById('btn-scene-details').addEventListener('click', () => {
      this.selectComponent(AppStore.state.currentSceneId);
    });

    // Camera Preset Selector
    document.getElementById('select-camera-view').addEventListener('change', async (e) => {
      await ViewerEngine.goToPresetId(e.target.value);
    });

    // View Modes: All, Cutaway, Exploded
    document.getElementById('btn-all-components').addEventListener('click', () => {
      AppStore.set({ explodedMode: false, selectedComponentId: null });
      ViewerEngine.clearHighlight();
      document.getElementById('info-panel').classList.add('hidden');
      ViewerEngine.goToViewpointIndex(0);
      this.showToast('All Components View');
    });

    document.getElementById('btn-cutaway').addEventListener('click', () => this.toggleCutaway());
    document.getElementById('btn-exploded').addEventListener('click', () => this.toggleExploded());

    // Labels Mode
    document.getElementById('select-label-mode').addEventListener('change', (e) => {
      AppStore.set({ labelMode: e.target.value });
    });

    // Legend Toggle
    document.getElementById('btn-legend').addEventListener('click', () => {
      AppStore.set({ showLegend: !AppStore.state.showLegend });
    });

    // Reset Camera & Fullscreen
    document.getElementById('btn-reset-cam').addEventListener('click', () => {
      ViewerEngine.goToViewpointIndex(0);
      this.showToast('Camera Reset');
    });

    document.getElementById('btn-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    // Help Modal
    const helpModal = document.getElementById('help-modal');
    document.getElementById('btn-help').addEventListener('click', () => helpModal.classList.remove('hidden'));
    document.getElementById('btn-close-help').addEventListener('click', () => helpModal.classList.add('hidden'));
    document.getElementById('btn-help-ok').addEventListener('click', () => helpModal.classList.add('hidden'));
    helpModal.addEventListener('click', (e) => {
      if (e.target === helpModal) helpModal.classList.add('hidden');
    });

    // Info Panel Controls
    document.getElementById('btn-close-info').addEventListener('click', () => {
      document.getElementById('info-panel').classList.add('hidden');
      ViewerEngine.clearHighlight();
      AppStore.set({ selectedComponentId: null });
    });

    document.getElementById('tab-beginner').addEventListener('click', () => {
      AppStore.set({ infoLevel: 'beginner' });
      this._renderInfoPanel();
    });

    document.getElementById('tab-technical').addEventListener('click', () => {
      AppStore.set({ infoLevel: 'technical' });
      this._renderInfoPanel();
    });

    document.getElementById('btn-isolate-scene').addEventListener('click', () => {
      const cid = AppStore.state.selectedComponentId;
      if (!cid) return;
      if (cid === AppStore.state.currentSceneId) {
        this.switchScene('plant');
      } else {
        this.switchScene(cid);
      }
    });

    // Playback Controls: Play/Pause, Stop, Reset, Flow Toggle
    document.getElementById('btn-play-pause').addEventListener('click', () => this.togglePlayPause());

    document.getElementById('btn-stop').addEventListener('click', () => {
      AppStore.set({ isPlaying: false, reactorPower: 0 });
      SimulationEngine.setPowerPercent(0);
      MCRController._syncPowerSliders(0);
      this.showToast('Simulation Stopped (0% Power)');
    });

    document.getElementById('btn-reset-anim').addEventListener('click', () => {
      AppStore.set({ isPlaying: true, showFlow: true, reactorPower: 100 });
      SimulationEngine.applyScenario('normal');
      ViewerEngine.applyFlowVisibility(true);
      MCRController._syncPowerSliders(100);
      this.showToast('Animation & Nominal 100% Full Power Restored');
    });

    document.getElementById('btn-flow-toggle').addEventListener('click', () => {
      const next = !AppStore.state.showFlow;
      AppStore.set({ showFlow: next });
      ViewerEngine.applyFlowVisibility(next);
      this.showToast(next ? 'Flow Particles Shown' : 'Flow Particles Hidden');
    });

    // Reactor Power Slider
    const pSlider = document.getElementById('power-slider');
    pSlider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      AppStore.set({ reactorPower: val });
      SimulationEngine.setPowerPercent(val);
      MCRController._syncPowerSliders(val);
    });

    // Prev / Next Guided View
    document.getElementById('btn-prev-view').addEventListener('click', () => {
      ViewerEngine.goToViewpointIndex(AppStore.state.currentViewIndex - 1);
    });
    document.getElementById('btn-next-view').addEventListener('click', () => {
      ViewerEngine.goToViewpointIndex(AppStore.state.currentViewIndex + 1);
    });
  },

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.code === 'Home') {
        e.preventDefault();
        ViewerEngine.goToViewpointIndex(0);
        this.showToast('Camera Reset');
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        ViewerEngine.goToViewpointIndex(AppStore.state.currentViewIndex + 1);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        ViewerEngine.goToViewpointIndex(AppStore.state.currentViewIndex - 1);
      } else if (e.code === 'Space') {
        e.preventDefault();
        this.togglePlayPause();
      } else if (e.key === 'c' || e.key === 'C') {
        this.toggleCutaway();
      } else if (e.key === 'e' || e.key === 'E') {
        this.toggleExploded();
      } else if (e.key === 'l' || e.key === 'L') {
        const modes = ['all', 'selected', 'primary', 'secondary', 'cooling', 'none'];
        const next = modes[(modes.indexOf(AppStore.state.labelMode) + 1) % modes.length];
        AppStore.set({ labelMode: next });
        document.getElementById('select-label-mode').value = next;
        this.showToast(`Labels: ${next.toUpperCase()}`);
      } else if (e.key === '1') {
        MCRController.setWorkspace('3d');
      } else if (e.key === '2') {
        MCRController.setWorkspace('scada');
      } else if (e.key === '3') {
        MCRController.setWorkspace('hmi');
      } else if (e.key === '4') {
        MCRController.setWorkspace('analytics');
      } else if (e.key === 'a' || e.key === 'A') {
        SimulationEngine.ackAllAlarms();
        MCRController.update(SimulationEngine.data);
        this.showToast('Alarms Acknowledged');
      } else if (e.key === 'Escape') {
        document.getElementById('help-modal').classList.add('hidden');
        document.getElementById('info-panel').classList.add('hidden');
        MCRController.setWorkspace('3d');
        ViewerEngine.clearHighlight();
        AppStore.set({ selectedComponentId: null });
      }
    });
  },

  async switchScene(sceneId) {
    if (!COMPONENT_CATALOG[sceneId]) return;
    AppStore.set({
      currentSceneId: sceneId,
      explodedMode: false,
      selectedComponentId: sceneId === 'plant' ? null : sceneId
    });
    await ViewerEngine.loadScene(sceneId);
    document.getElementById('select-model').value = sceneId;

    if (sceneId !== 'plant') {
      this._renderInfoPanel();
      document.getElementById('info-panel').classList.remove('hidden');
    } else {
      document.getElementById('info-panel').classList.add('hidden');
    }

    const scMeta = SCENES.find(s => s.id === sceneId);
    if (scMeta) this.showToast(`Scene: ${scMeta.shortName}`);
  },

  selectComponent(componentId) {
    if (!COMPONENT_CATALOG[componentId]) return;
    AppStore.set({ selectedComponentId: componentId });
    ViewerEngine.highlightComponent(componentId);
    this._renderInfoPanel();
    document.getElementById('info-panel').classList.remove('hidden');
  },

  togglePlayPause() {
    const next = !AppStore.state.isPlaying;
    AppStore.set({ isPlaying: next });
    this.showToast(next ? 'Simulation Running' : 'Simulation Paused');
  },

  toggleCutaway() {
    const next = !AppStore.state.cutawayMode;
    AppStore.set({ cutawayMode: next });
    ViewerEngine.applyCutaway(next);
    this.showToast(next ? 'Cutaway Section Open' : 'Exterior Shell Closed');
  },

  toggleExploded() {
    const next = !AppStore.state.explodedMode;
    AppStore.set({ explodedMode: next });
    this.showToast(next ? 'Exploded Assembly View' : 'Assembled View');
  },

  _renderInfoPanel() {
    const cid = AppStore.state.selectedComponentId || AppStore.state.currentSceneId;
    const item = COMPONENT_CATALOG[cid];
    if (!item) return;

    const sys = SYSTEM_COLORS[item.system] || SYSTEM_COLORS.structural;
    const badge = document.getElementById('info-system-badge');
    badge.textContent = sys.label;
    badge.className = `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${sys.badgeBg} ${sys.badgeText}`;

    document.getElementById('info-code-badge').textContent = item.code;
    document.getElementById('info-title').textContent = item.title;

    const level = AppStore.state.infoLevel;
    const copy = item[level] || item.beginner;
    document.getElementById('info-purpose').textContent = copy.purpose;
    document.getElementById('info-principle').textContent = copy.principle;
    document.getElementById('info-context').textContent = copy.context;

    // Tab active state
    const tabBeg = document.getElementById('tab-beginner');
    const tabTech = document.getElementById('tab-technical');
    if (level === 'beginner') {
      tabBeg.className = 'flex-1 rounded-md py-1 text-xs font-semibold transition bg-white text-slate-900 shadow-sm cursor-pointer';
      tabTech.className = 'flex-1 rounded-md py-1 text-xs font-semibold transition text-slate-600 hover:text-slate-900 cursor-pointer';
    } else {
      tabTech.className = 'flex-1 rounded-md py-1 text-xs font-semibold transition bg-white text-slate-900 shadow-sm cursor-pointer';
      tabBeg.className = 'flex-1 rounded-md py-1 text-xs font-semibold transition text-slate-600 hover:text-slate-900 cursor-pointer';
    }

    // Main Construction Elements
    const elList = document.getElementById('info-elements');
    elList.innerHTML = item.elements.map(txt => `<li>${txt}</li>`).join('');

    // Interactive Connected Components Pills
    const connEl = document.getElementById('info-connections');
    connEl.innerHTML = '';
    for (const connId of item.connections) {
      const target = COMPONENT_CATALOG[connId];
      if (!target) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'px-2 py-1 rounded-md bg-white border border-slate-300 text-[11px] font-medium text-slate-700 hover:border-slate-800 hover:text-slate-900 transition cursor-pointer';
      btn.textContent = target.title.replace(/\s*\(.*?\)/g, '');
      btn.addEventListener('click', () => {
        if (AppStore.state.currentSceneId === 'plant') {
          this.selectComponent(connId);
        } else {
          this.switchScene(connId);
        }
      });
      connEl.appendChild(btn);
    }

    // Action Footer Isolate / Return Button
    const isolateText = document.getElementById('btn-isolate-text');
    const returnBtn = document.getElementById('btn-info-return-plant');
    if (cid === AppStore.state.currentSceneId) {
      isolateText.textContent = cid === 'plant' ? 'Viewing Complete Plant' : 'Return to Complete Power Plant';
      returnBtn.classList.add('hidden');
    } else {
      isolateText.textContent = `Isolate ${item.title.split('(')[0].trim()}`;
      returnBtn.classList.toggle('hidden', AppStore.state.currentSceneId === 'plant');
    }

    this._updateInfoParams(SimulationEngine.data);
  },

  _updateInfoParams(sim) {
    const panel = document.getElementById('info-panel');
    if (panel.classList.contains('hidden')) return;
    const cid = AppStore.state.selectedComponentId || AppStore.state.currentSceneId;
    const item = COMPONENT_CATALOG[cid];
    if (!item || !item.getParams) return;

    const paramsEl = document.getElementById('info-params');
    const rows = item.getParams(sim);
    paramsEl.innerHTML = rows.map(([k, v]) => `
      <div class="bg-white/85 rounded-md px-2 py-1.5 border border-slate-200/70">
        <div class="text-[9px] font-semibold uppercase tracking-wider text-slate-400">${k}</div>
        <div class="font-mono text-[11px] font-bold text-slate-800">${v}</div>
      </div>
    `).join('');
  },

  _syncUI(state) {
    const isPlant = state.currentSceneId === 'plant';
    document.getElementById('btn-return-plant').classList.toggle('hidden', isPlant);
    const scMeta = SCENES.find(s => s.id === state.currentSceneId);
    document.getElementById('scene-details-label').textContent = isPlant ? 'Plant Overview' : `${scMeta.shortName} Details`;

    // Toggle active classes on toolbar buttons
    document.getElementById('btn-cutaway').classList.toggle('active', state.cutawayMode);
    document.getElementById('btn-exploded').classList.toggle('active', state.explodedMode);
    document.getElementById('btn-all-components').classList.toggle('active', !state.explodedMode && !state.selectedComponentId);
    document.getElementById('btn-flow-toggle').classList.toggle('active', state.showFlow);
    document.getElementById('btn-legend').classList.toggle('active', state.showLegend);
    document.getElementById('circuit-legend').classList.toggle('hidden', !state.showLegend);

    // Play/Pause button visuals
    document.getElementById('btn-play-pause').classList.toggle('active', state.isPlaying);
    document.getElementById('icon-pause').classList.toggle('hidden', !state.isPlaying);
    document.getElementById('icon-play').classList.toggle('hidden', state.isPlaying);
    document.getElementById('label-play-pause').textContent = state.isPlaying ? 'Pause' : 'Play';
    document.getElementById('sim-status-dot').className = state.isPlaying && state.reactorPower > 0
      ? 'w-2 h-2 rounded-full bg-orange-600 animate-pulse'
      : 'w-2 h-2 rounded-full bg-slate-400';

    // Viewpoint counter
    if (ViewerEngine.activeSceneData) {
      const total = ViewerEngine.activeSceneData.viewpoints.length;
      document.getElementById('view-counter').textContent = `${state.currentViewIndex + 1}/${total}`;
      const curVp = ViewerEngine.activeSceneData.viewpoints[state.currentViewIndex];
      const camSel = document.getElementById('select-camera-view');
      if (curVp && Array.from(camSel.options).some(o => o.value === curVp.id)) {
        camSel.value = curVp.id;
      }
    }
  },

  tickTelemetry(sim) {
    const now = performance.now();
    if (now - this.lastTelemetryAt < 180) return;
    this.lastTelemetryAt = now;

    document.getElementById('stat-thermal').textContent = `${sim.thermalPowerMW} MWth`;
    document.getElementById('stat-primary').textContent = `${sim.primaryPressureMPa.toFixed(2)} MPa`;
    document.getElementById('stat-subcool').textContent = `${sim.subcoolingMarginC.toFixed(1)}°C`;
    document.getElementById('stat-rpm').textContent = `${sim.turbineRpm} RPM`;
    document.getElementById('stat-mwe').textContent = `${sim.electricalPowerMW} MWe`;

    document.getElementById('leg-t-hot').textContent = `${sim.primaryHotTempC}°C`;
    document.getElementById('leg-t-cold').textContent = `${sim.primaryColdTempC}°C`;
    document.getElementById('leg-t-steam').textContent = `${sim.steamTempC}°C`;
    document.getElementById('leg-t-feed').textContent = `${sim.feedwaterTempC}°C`;
    document.getElementById('leg-t-cool').textContent = `${sim.coolingInletTempC}→${sim.coolingOutletTempC}°C`;

    MCRController.update(sim);
    this._updateInfoParams(sim);
  },

  showToast(message) {
    const toast = document.getElementById('toast-msg');
    toast.textContent = message;
    toast.classList.remove('opacity-0', '-translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', '-translate-y-2');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 1800);
  }
};
