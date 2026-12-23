// Full-Plant Interactive SCADA P&ID Mimic & 6-Subsystem Live Telemetry Matrix
// Covers Primary Containment, Turbine & Feedwater, Cooling Tower & Outfall, Safety, Auxiliary & 400kV Grid.
// Zero click popups: clicking P&ID blocks highlights equipment in 3D & updates inline readout only.

import { formatPeriod, formatMetric } from '../sim/simulationEngine.js';

export const ScadaView = {
  container: null,
  onSelectComponent: null,

  mount(container, onSelectComponent) {
    if (!container) return;
    this.container = container;
    this.onSelectComponent = onSelectComponent;

    container.innerHTML = `
      <div class="mcr-pane-header">
        <div class="mcr-pane-title">
          <span>FULL-PLANT SCADA P&amp;ID MIMIC</span>
          <span id="pid-mode-badge" class="status-badge ok">MODE 1 • POWER OP</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">
          Click any P&amp;ID equipment block to highlight in 3D &amp; inspect inline readout (No popups)
        </div>
      </div>

      <div class="scada-svg-wrap">
        <svg id="scada-pid-svg" class="scada-svg" viewBox="0 0 1200 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full-Plant PWR SCADA Process and Instrumentation Diagram">
          <defs>
            <marker id="arr-hot" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 z" fill="#ef4444" />
            </marker>
            <marker id="arr-cold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 z" fill="#3b82f6" />
            </marker>
            <marker id="arr-stm" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 z" fill="#f59e0b" />
            </marker>
            <marker id="arr-cw" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 z" fill="#06b6d4" />
            </marker>
          </defs>

          <!-- Island 1: Primary Containment (NSSS) -->
          <rect x="10" y="14" width="380" height="330" rx="10" fill="rgba(15,23,42,0.55)" stroke="#334155" stroke-width="1.5" stroke-dasharray="7 4" />
          <text x="22" y="32" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">ISLAND 1: PRIMARY CONTAINMENT (NSSS)</text>

          <!-- Island 2: Turbine & Feedwater -->
          <rect x="404" y="14" width="440" height="330" rx="10" fill="rgba(15,23,42,0.55)" stroke="#334155" stroke-width="1.5" />
          <text x="416" y="32" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">ISLAND 2: TURBINE, MSR &amp; FEEDWATER</text>

          <!-- Island 3: Cooling Tower & Outfall Sink -->
          <rect x="858" y="14" width="332" height="330" rx="10" fill="rgba(15,23,42,0.55)" stroke="#334155" stroke-width="1.5" />
          <text x="870" y="32" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">ISLAND 3: COOLING TOWER &amp; OUTFALL</text>

          <!-- Island 4: Safety, Auxiliary & 400kV Grid -->
          <rect x="10" y="356" width="1180" height="132" rx="10" fill="rgba(15,23,42,0.65)" stroke="#334155" stroke-width="1.5" />
          <text x="22" y="374" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">ISLAND 4: CONTAINMENT SAFETY, AUXILIARY (CVCS/SFP/EDG) &amp; 400 kV SWITCHYARD</text>

          <!-- PRIMARY PIPING -->
          <!-- Hot Leg to SG-1 & SG-2 -->
          <path d="M135,142 L135,105 L210,105" fill="none" stroke="#dc2626" stroke-width="5" />
          <path id="pid-flow-hot1" class="pid-flow" d="M135,142 L135,105 L210,105" fill="none" stroke="#fca5a5" stroke-width="2.5" marker-end="url(#arr-hot)" />
          <path d="M135,230 L135,258 L210,258" fill="none" stroke="#dc2626" stroke-width="5" />
          <path id="pid-flow-hot2" class="pid-flow" d="M135,230 L135,258 L210,258" fill="none" stroke="#fca5a5" stroke-width="2.5" marker-end="url(#arr-hot)" />

          <!-- Surge Line to Pressurizer -->
          <path d="M170,105 L170,78 L286,78" fill="none" stroke="#f97316" stroke-width="3" />

          <!-- Cold Leg from SG-1/SG-2 via RCP-1/RCP-2 back to RPV -->
          <path d="M238,148 L238,162 L292,162 L292,188 L158,188" fill="none" stroke="#2563eb" stroke-width="4.5" />
          <path id="pid-flow-cold1" class="pid-flow" d="M238,148 L238,162 L292,162 L292,188 L158,188" fill="none" stroke="#93c5fd" stroke-width="2.2" marker-end="url(#arr-cold)" />
          <path d="M238,302 L238,318 L292,318 L292,202 L158,202" fill="none" stroke="#2563eb" stroke-width="4.5" />
          <path id="pid-flow-cold2" class="pid-flow" d="M238,302 L238,318 L292,318 L292,202 L158,202" fill="none" stroke="#93c5fd" stroke-width="2.2" marker-end="url(#arr-cold)" />

          <!-- SECONDARY PIPING -->
          <!-- Main Steam Header SG-1/SG-2 -> MSR/Turbine -->
          <path d="M266,95 L370,95 L370,122 L438,122" fill="none" stroke="#d97706" stroke-width="5" />
          <path id="pid-flow-steam1" class="pid-flow" d="M266,95 L370,95 L370,122 L438,122" fill="none" stroke="#fde68a" stroke-width="2.4" marker-end="url(#arr-stm)" />
          <path d="M266,252 L370,252 L370,122" fill="none" stroke="#d97706" stroke-width="4.5" />
          <path id="pid-flow-steam2" class="pid-flow" d="M266,252 L370,252 L370,122" fill="none" stroke="#fde68a" stroke-width="2.2" />

          <!-- HP Turbine -> MSR -> LP Turbine -->
          <path d="M510,122 L538,122 L538,76 L562,76" fill="none" stroke="#d97706" stroke-width="4" />
          <path d="M642,76 L666,76 L666,122 L682,122" fill="none" stroke="#f59e0b" stroke-width="4" />

          <!-- Exhaust down to Condenser -->
          <path d="M500,148 L500,204" fill="none" stroke="#94a3b8" stroke-width="4" />
          <path d="M635,152 L635,204" fill="none" stroke="#94a3b8" stroke-width="4" />

          <!-- Feedwater Return Condenser -> MFP-1/2 -> SG-1/2 -->
          <path d="M510,275 L435,275 L435,296 L266,296" fill="none" stroke="#0891b2" stroke-width="4.5" />
          <path id="pid-flow-feed" class="pid-flow" d="M510,275 L435,275 L435,296 L266,296" fill="none" stroke="#67e8f9" stroke-width="2.2" marker-end="url(#arr-cw)" />

          <!-- COOLING WATER LOOP -->
          <!-- Condenser Warm Outfall -> Cooling Tower -->
          <path d="M695,232 L898,232 L898,176" fill="none" stroke="#0284c7" stroke-width="5" />
          <path id="pid-flow-cw-out" class="pid-flow" d="M695,232 L898,232 L898,176" fill="none" stroke="#7dd3fc" stroke-width="2.4" marker-end="url(#arr-cw)" />
          <!-- Cooling Basin Cold Return -> CWP -> Condenser -->
          <path d="M970,295 L872,295 L872,272 L695,272" fill="none" stroke="#0369a1" stroke-width="5" />
          <path id="pid-flow-cw-in" class="pid-flow" d="M970,295 L872,295 L872,272 L695,272" fill="none" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-cw)" />

          <!-- EQUIPMENT NODES (Click to highlight in 3D) -->
          <!-- RPV -->
          <g class="pid-comp" data-comp="reactor">
            <rect x="64" y="138" width="94" height="96" rx="16" fill="#0f172a" stroke="#ef4444" stroke-width="2.2" />
            <rect id="pid-core-glow" x="76" y="176" width="70" height="44" rx="5" fill="#f97316" fill-opacity="0.55" />
            <rect x="92" y="142" width="38" height="44" fill="none" stroke="#38bdf8" stroke-width="1" />
            <rect id="pid-rod-bar" x="96" y="144" width="30" height="8" fill="#38bdf8" />
            <text x="111" y="166" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="11" font-weight="700">RPV CORE</text>
            <text id="pid-ni41" x="111" y="210" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="10.5" font-weight="700">100.0%</text>
            <text id="pid-ti401" x="48" y="114" fill="#fca5a5" font-family="monospace" font-size="9.5" font-weight="700">TH: 326.0°C</text>
            <text id="pid-ti402" x="48" y="250" fill="#93c5fd" font-family="monospace" font-size="9.5" font-weight="700">TC: 292.0°C</text>
          </g>

          <!-- Pressurizer -->
          <g class="pid-comp" data-comp="pressurizer">
            <rect x="286" y="44" width="74" height="88" rx="14" fill="#0f172a" stroke="#f97316" stroke-width="2" />
            <rect id="pid-pzr-lvl-rect" x="292" y="80" width="62" height="46" rx="4" fill="#0284c7" fill-opacity="0.55" />
            <rect id="pid-pzr-htr-ind" x="302" y="121" width="42" height="6" rx="2" fill="#fb923c" />
            <circle id="pid-pzr-spr-ind" cx="323" cy="52" r="4" fill="#38bdf8" />
            <text x="323" y="68" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="10" font-weight="700">PZR</text>
            <text id="pid-pi403" x="323" y="96" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="10" font-weight="700">15.50 MPa</text>
            <text id="pid-li459" x="323" y="111" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="9.5">LVL 58%</text>
          </g>

          <!-- SG-1 & SG-2 -->
          <g class="pid-comp" data-comp="steam-generator">
            <rect x="210" y="74" width="56" height="76" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
            <text x="238" y="98" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10.5" font-weight="700">SG-1</text>
            <text id="pid-sg1-lvl" x="238" y="116" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="9.5">52.0%</text>
            <text id="pid-pi501" x="238" y="132" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">6.80 MPa</text>

            <rect x="210" y="230" width="56" height="76" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
            <text x="238" y="254" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10.5" font-weight="700">SG-2</text>
            <text id="pid-sg2-lvl" x="238" y="272" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="9.5">52.0%</text>
            <text id="pid-stm-flow" x="238" y="288" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">1720 kg/s</text>
          </g>

          <!-- RCP-1 & RCP-2 -->
          <g class="pid-comp" data-comp="rcp">
            <circle id="pid-rcp1-lamp" cx="292" cy="176" r="16" fill="#064e3b" stroke="#34d399" stroke-width="2.2" />
            <text x="292" y="179" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">RCP1</text>
            <text id="pid-fi411" x="336" y="179" fill="#93c5fd" font-family="monospace" font-size="9">100%</text>

            <circle id="pid-rcp2-lamp" cx="292" cy="316" r="16" fill="#064e3b" stroke="#34d399" stroke-width="2.2" />
            <text x="292" y="319" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">RCP2</text>
            <text id="pid-fi412" x="336" y="319" fill="#93c5fd" font-family="monospace" font-size="9">100%</text>
          </g>

          <!-- MSR -->
          <g class="pid-comp" data-comp="msr">
            <rect x="562" y="54" width="80" height="44" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.8" />
            <text x="602" y="72" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10" font-weight="700">TWIN MSR</text>
            <text id="pid-msr-temp" x="602" y="88" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="9.5">267.0°C</text>
          </g>

          <!-- Steam Turbine (HP & LP) -->
          <g class="pid-comp" data-comp="steam-turbine">
            <polygon points="438,104 510,94 510,150 438,140" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
            <text x="474" y="120" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10" font-weight="700">HP TURB</text>
            <text id="pid-cv-pct" x="474" y="135" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="9">CV 100%</text>

            <polygon points="562,102 682,88 682,156 562,142" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
            <text x="622" y="119" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10.5" font-weight="700">LP TURBINE</text>
            <text id="pid-si601" x="622" y="135" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-size="9.5" font-weight="700">1500 RPM</text>
          </g>

          <!-- Shaft to Generator -->
          <line x1="682" y1="122" x2="722" y2="122" stroke="#94a3b8" stroke-width="4" />

          <!-- Generator -->
          <g class="pid-comp" data-comp="generator">
            <rect x="722" y="90" width="98" height="64" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2.2" />
            <text x="771" y="112" text-anchor="middle" fill="#d1fae5" font-family="monospace" font-size="10.5" font-weight="700">GENERATOR</text>
            <text id="pid-ei701" x="771" y="128" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="10.5" font-weight="700">1050 MWe</text>
            <text id="pid-gen-hz" x="771" y="143" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">50.00 Hz</text>
          </g>

          <!-- Surface Condenser & MFP-1/2 (Turbine Hall) -->
          <g class="pid-comp" data-comp="turbine-hall">
            <rect x="510" y="204" width="185" height="86" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
            <text x="602" y="224" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="10.5" font-weight="700">SURFACE CONDENSER</text>
            <text id="pid-pi801" x="602" y="242" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="10" font-weight="700">5.0 kPa • 33.0°C</text>
            <text id="pid-fw-info" x="602" y="260" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9.5">FW: 227.0°C • 1720 kg/s</text>
            <text id="pid-mfp-info" x="602" y="276" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="9">MFP-1/2: 4950 / 4950 RPM</text>

            <circle id="pid-mfp1-lamp" cx="435" cy="276" r="13" fill="#064e3b" stroke="#34d399" stroke-width="2" />
            <text x="435" y="279" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="8.5" font-weight="700">MFP</text>
          </g>

          <!-- Cooling Tower & Outfall Basin -->
          <g class="pid-comp" data-comp="cooling-tower">
            <path d="M930,68 Q955,140 916,216 L1088,216 Q1048,140 1072,68 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2" />
            <rect x="920" y="224" width="164" height="58" rx="6" fill="#082f49" stroke="#0284c7" stroke-width="1.8" />
            <text x="1002" y="106" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="10.5" font-weight="700">COOLING TOWER</text>
            <text id="pid-ti901" x="1002" y="124" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="10" font-weight="700">OUTFALL: 32.0°C</text>
            <text id="pid-cw-ret" x="1002" y="140" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="9.5">RETURN: 22.0°C</text>
            <text id="pid-cw-flow" x="1002" y="156" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">48.0 m³/s • 2050 MWth</text>
            <text id="pid-basin-lvl" x="1002" y="250" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="10" font-weight="700">BASIN: 82.5%</text>
            <text id="pid-makeup-st" x="1002" y="266" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="9">MAKEUP: OPEN (0.86 m³/s)</text>

            <circle id="pid-cwp1-lamp" cx="928" cy="306" r="14" fill="#064e3b" stroke="#34d399" stroke-width="2" />
            <text x="928" y="309" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="8.5" font-weight="700">CWP1</text>
            <circle id="pid-cwp2-lamp" cx="972" cy="306" r="14" fill="#064e3b" stroke="#34d399" stroke-width="2" />
            <text x="972" y="309" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="8.5" font-weight="700">CWP2</text>
          </g>

          <!-- Island 4 Blocks -->
          <!-- Containment & Safety -->
          <g class="pid-comp" data-comp="reactor-building">
            <rect x="24" y="388" width="355" height="86" rx="7" fill="#0f172a" stroke="#e11d48" stroke-width="1.8" />
            <text x="36" y="406" fill="#fda4af" font-family="monospace" font-size="10" font-weight="700">CONTAINMENT, SPRAY &amp; ECCS SAFETY</text>
            <text id="pid-cnmt-pt" x="36" y="425" fill="#f8fafc" font-family="monospace" font-size="10">Press: 101.3 kPa  |  Temp: 28.5°C  |  RH: 44.0%</text>
            <text id="pid-cnmt-rad" x="36" y="443" fill="#cbd5e1" font-family="monospace" font-size="9.5">RMS Rad: 0.002 mSv/h  |  ECCS Accum: 4.20 MPa</text>
            <text id="pid-cnmt-act" x="36" y="461" fill="#6ee7b7" font-family="monospace" font-size="9.5">Spray: AUTO (OFF)  |  Isol: NORMAL  |  RWST: 96.5%</text>
          </g>

          <!-- Auxiliary, CVCS, SFP & EDG -->
          <g class="pid-comp" data-comp="auxiliary">
            <rect x="396" y="388" width="390" height="86" rx="7" fill="#0f172a" stroke="#8b5cf6" stroke-width="1.8" />
            <text x="408" y="406" fill="#c4b5fd" font-family="monospace" font-size="10" font-weight="700">AUXILIARY ISLAND: CVCS, SFP &amp; EMERGENCY DIESELS</text>
            <text id="pid-cvcs-txt" x="408" y="425" fill="#f8fafc" font-family="monospace" font-size="10">CVCS Chg/Let: 5.2 / 5.2 kg/s  |  Boron: 450 ppm  |  VCT: 62%</text>
            <text id="pid-sfp-txt" x="408" y="443" fill="#cbd5e1" font-family="monospace" font-size="9.5">SFP Temp: 31.4°C  |  SFP Lvl: 98.2%  |  SFP Flow: 110 kg/s</text>
            <text id="pid-edg-txt" x="408" y="461" fill="#6ee7b7" font-family="monospace" font-size="9.5">EDG-A: STANDBY  |  EDG-B: STANDBY  |  Aux Load: 48.0 MWe</text>
          </g>

          <!-- Switchyard & 52G Breaker -->
          <g class="pid-comp" data-comp="switchyard">
            <rect x="804" y="388" width="372" height="86" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="1.8" />
            <text x="816" y="406" fill="#6ee7b7" font-family="monospace" font-size="10" font-weight="700">400 kV SWITCHYARD &amp; BREAKER 52G</text>
            <text id="pid-sw-net" x="816" y="425" fill="#f8fafc" font-family="monospace" font-size="10">Net Export: 1002.0 MWe  |  Bus: 400.0 kV  |  1105 MVA</text>
            <text id="pid-sw-bkr" x="816" y="443" fill="#34d399" font-family="monospace" font-size="10" font-weight="700">BREAKER 52G: CLOSED (SYNCHRONIZED)</text>
            <line x1="816" y1="460" x2="875" y2="460" stroke="#10b981" stroke-width="3" />
            <line id="pid-bkr-52g" x1="875" y1="460" x2="915" y2="460" stroke="#10b981" stroke-width="3.5" />
            <line x1="915" y1="460" x2="1156" y2="460" stroke="#10b981" stroke-width="3" />
            <path id="pid-flow-grid" class="pid-flow" d="M920,460 L1156,460" fill="none" stroke="#a7f3d0" stroke-width="2" />
            <text x="1080" y="454" fill="#a7f3d0" font-family="monospace" font-size="9">400 kV GRID</text>
          </g>
        </svg>
      </div>

      <!-- 6-Subsystem Full-Plant Live Tag Matrix -->
      <div class="scada-tag-grid">
        <div class="mcr-card">
          <div class="mcr-card-title"><span>1. Reactor Core &amp; Reactivity</span><span>NSSS</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">Thermal Power</span><span id="scada-thmw" class="scada-tag-v">3100 MWth</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Neutron Flux</span><span id="scada-flux" class="scada-tag-v">100.0 %</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Reactivity</span><span id="scada-react" class="scada-tag-v">0.0 pcm</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Reactor Period</span><span id="scada-period" class="scada-tag-v">STABLE</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Rod Bank D</span><span id="scada-rods" class="scada-tag-v">201/228</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Fuel Centerline</span><span id="scada-fuelt" class="scada-tag-v">1185 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Min DNBR</span><span id="scada-dnbr" class="scada-tag-v">2.18</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Subcooling</span><span id="scada-subcool" class="scada-tag-v">18.8 °C</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>2. Primary RCS &amp; Pressurizer</span><span>15.5 MPa</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">RCS Pressure</span><span id="scada-pprim" class="scada-tag-v">15.50 MPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Core ΔT</span><span id="scada-dt" class="scada-tag-v">34.0 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Hot / Cold Leg</span><span id="scada-legs" class="scada-tag-v">326.0 / 292.0°C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Total RCS Flow</span><span id="scada-rcsflow" class="scada-tag-v">17500 kg/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">RCP-1 / RCP-2</span><span id="scada-rcps" class="scada-tag-v">1485 / 1485</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">PZR Level</span><span id="scada-pzrlvl" class="scada-tag-v">58.0 %</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">PZR Heaters</span><span id="scada-pzrhtr" class="scada-tag-v">240 kW</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">PZR Spray</span><span id="scada-pzrspr" class="scada-tag-v">8 %</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>3. Secondary Turbine &amp; Feed</span><span>RANKINE</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">Steam Press</span><span id="scada-pstm" class="scada-tag-v">6.80 MPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Steam Flow</span><span id="scada-stmflow" class="scada-tag-v">1720 kg/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">SG-1 / SG-2 Lvl</span><span id="scada-sglvl" class="scada-tag-v">52.0 / 52.0%</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">MSR Reheat</span><span id="scada-msr" class="scada-tag-v">267.0 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Turbine Speed</span><span id="scada-trpm" class="scada-tag-v">1500 RPM</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Condenser Vac</span><span id="scada-cond" class="scada-tag-v">5.0 kPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Feedwater Flow</span><span id="scada-fwflow" class="scada-tag-v">1720 kg/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">MFP-1 / MFP-2</span><span id="scada-mfps" class="scada-tag-v">4950 / 4950</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>4. Cooling Tower &amp; Outfall</span><span>TERTIARY</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">Outfall Temp</span><span id="scada-cwout" class="scada-tag-v">32.0 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Return Temp</span><span id="scada-cwin" class="scada-tag-v">22.0 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Circ Flow</span><span id="scada-cwflow" class="scada-tag-v">48.0 m³/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Heat Rejected</span><span id="scada-qrej" class="scada-tag-v">2050 MWth</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Basin Level</span><span id="scada-basin" class="scada-tag-v">82.5 %</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Approach / Range</span><span id="scada-appr" class="scada-tag-v">4.2 / 10.0°C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Evap / Makeup</span><span id="scada-evap" class="scada-tag-v">0.86 / 0.86</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">CWP-1 / CWP-2</span><span id="scada-cwps" class="scada-tag-v">ON / ON</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>5. Containment &amp; Safety</span><span>BARRIER</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">Cnmt Pressure</span><span id="scada-cnmtp" class="scada-tag-v">101.3 kPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Cnmt Temp</span><span id="scada-cnmtt" class="scada-tag-v">28.5 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Cnmt Humidity</span><span id="scada-cnmtrh" class="scada-tag-v">44.0 %</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Area Radiation</span><span id="scada-rad" class="scada-tag-v">0.002 mSv/h</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Cnmt Spray</span><span id="scada-spray" class="scada-tag-v">AUTO (OFF)</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Isolation</span><span id="scada-iso" class="scada-tag-v">NORMAL</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">ECCS Accum</span><span id="scada-eccs" class="scada-tag-v">4.20 MPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">RWST Level</span><span id="scada-rwst" class="scada-tag-v">96.5 %</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>6. Auxiliary, CVCS &amp; Grid</span><span>400 kV</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">RCS Boron</span><span id="scada-boron" class="scada-tag-v">450 ppm</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Chg / Letdown</span><span id="scada-cvcs" class="scada-tag-v">5.2 / 5.2 kg/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">SFP Temp / Lvl</span><span id="scada-sfp" class="scada-tag-v">31.4°C / 98.2%</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">EDG-A / EDG-B</span><span id="scada-edg" class="scada-tag-v">STBY / STBY</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Gross / Net</span><span id="scada-elec" class="scada-tag-v">1050 / 1002 MWe</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Aux Load</span><span id="scada-aux" class="scada-tag-v">48.0 MWe</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">52G / Bus kV</span><span id="scada-grid" class="scada-tag-v">CLOSED / 400.0</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Net Efficiency</span><span id="scada-eff" class="scada-tag-v">32.3 %</span></div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('.pid-comp[data-comp]').forEach((el) => {
      el.addEventListener('click', () => {
        const cid = el.dataset.comp;
        if (cid && typeof this.onSelectComponent === 'function') {
          this.onSelectComponent(cid);
        }
      });
    });
  },

  update(sim) {
    if (!this.container || !sim) return;

    const badge = document.getElementById('pid-mode-badge');
    if (badge) {
      badge.textContent = sim.plantMode;
      badge.className = `status-badge ${
        sim.scramActive ? 'crit' : !sim.rcp1On || !sim.rcp2On || !sim.gridBreakerClosed ? 'warn' : 'ok'
      }`;
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && el.textContent !== text) el.textContent = text;
    };

    // SVG live tags
    setText('pid-ni41', `${formatMetric(sim.neutronFluxPct, 1)}%`);
    setText('pid-ti401', `TH: ${formatMetric(sim.primaryHotTempC, 1, '°C')}`);
    setText('pid-ti402', `TC: ${formatMetric(sim.primaryColdTempC, 1, '°C')}`);
    setText('pid-pi403', formatMetric(sim.primaryPressureMPa, 2, 'MPa'));
    setText('pid-li459', `LVL ${Math.round(sim.pzrLevelPct)}%`);
    setText('pid-sg1-lvl', `${formatMetric(sim.sg1LevelPct, 1)}%`);
    setText('pid-sg2-lvl', `${formatMetric(sim.sg2LevelPct, 1)}%`);
    setText('pid-pi501', formatMetric(sim.steamPressureMPa, 2, 'MPa'));
    setText('pid-stm-flow', formatMetric(sim.steamFlowKgS, 0, 'kg/s'));
    setText('pid-fi411', `${sim.loop1FlowPct}%`);
    setText('pid-fi412', `${sim.loop2FlowPct}%`);
    setText('pid-msr-temp', formatMetric(sim.msrReheatTempC, 1, '°C'));
    setText('pid-cv-pct', `CV ${sim.steamValvePct}%`);
    setText('pid-si601', `${sim.turbineRpm} RPM`);
    setText('pid-ei701', `${sim.electricalPowerMW} MWe`);
    setText('pid-gen-hz', formatMetric(sim.generatorFreqHz, 2, 'Hz'));
    setText(
      'pid-pi801',
      `${formatMetric(sim.condenserPressureKPa, 1, 'kPa')} • ${formatMetric(sim.condenserTempC, 1, '°C')}`
    );
    setText('pid-fw-info', `FW: ${formatMetric(sim.feedwaterTempC, 1, '°C')} • ${sim.feedwaterFlowKgS} kg/s`);
    setText('pid-mfp-info', `MFP-1/2: ${sim.mfp1Rpm} / ${sim.mfp2Rpm} RPM`);
    setText('pid-ti901', `OUTFALL: ${formatMetric(sim.coolingOutletTempC, 1, '°C')}`);
    setText('pid-cw-ret', `RETURN: ${formatMetric(sim.coolingInletTempC, 1, '°C')}`);
    setText('pid-cw-flow', `${formatMetric(sim.coolingFlowM3S, 1)} m³/s • ${sim.heatRejectedMW} MWth`);
    setText('pid-basin-lvl', `BASIN: ${formatMetric(sim.basinLevelPct, 1)}%`);
    setText(
      'pid-makeup-st',
      `MAKEUP: ${sim.makeupValveOpen ? 'OPEN' : 'CLOSED'} (${formatMetric(sim.makeupM3S, 2)} m³/s)`
    );

    setText(
      'pid-cnmt-pt',
      `Press: ${formatMetric(sim.containmentPressureKPa, 1, 'kPa')}  |  Temp: ${formatMetric(sim.containmentTempC, 1, '°C')}  |  RH: ${formatMetric(sim.containmentHumidityPct, 1, '%')}`
    );
    setText(
      'pid-cnmt-rad',
      `RMS Rad: ${formatMetric(sim.containmentRadMSvH, 3, 'mSv/h')}  |  ECCS Accum: ${formatMetric(sim.eccsAccumMPa, 2, 'MPa')}`
    );
    setText(
      'pid-cnmt-act',
      `Spray: ${sim.containmentSprayMode} (${sim.containmentSprayOn ? 'ON' : 'OFF'})  |  Isol: ${sim.containmentIsolated ? 'ISOLATED' : 'NORMAL'}  |  RWST: ${formatMetric(sim.rwstLevelPct, 1, '%')}`
    );
    setText(
      'pid-cvcs-txt',
      `CVCS Chg/Let: ${formatMetric(sim.chargingFlowKgS, 1)} / ${formatMetric(sim.letdownFlowKgS, 1)} kg/s  |  Boron: ${sim.boronPpm} ppm  |  VCT: ${formatMetric(sim.vctLevelPct, 0)}%`
    );
    setText(
      'pid-sfp-txt',
      `SFP Temp: ${formatMetric(sim.sfpTempC, 1, '°C')}  |  SFP Lvl: ${formatMetric(sim.sfpLevelPct, 1, '%')}  |  SFP Flow: ${formatMetric(sim.sfpFlowKgS, 0, 'kg/s')}`
    );
    setText(
      'pid-edg-txt',
      `EDG-A: ${sim.edgAStatus}  |  EDG-B: ${sim.edgBStatus}  |  Aux Load: ${formatMetric(sim.auxLoadMW, 1, 'MWe')}`
    );
    setText(
      'pid-sw-net',
      `Net Export: ${formatMetric(sim.netElectricalMW, 1, 'MWe')}  |  Bus: ${formatMetric(sim.gridVoltageKV, 1, 'kV')}  |  ${sim.genMVA} MVA`
    );
    setText(
      'pid-sw-bkr',
      `BREAKER 52G: ${sim.gridBreakerClosed ? 'CLOSED (SYNCHRONIZED)' : 'OPEN (ISOLATED)'}`
    );

    // SVG dynamic graphics
    const insH = Math.max(4, Math.min(40, (sim.controlRodInsertionPct / 100) * 40));
    document.getElementById('pid-rod-bar')?.setAttribute('height', insH.toFixed(1));
    document.getElementById('pid-core-glow')?.setAttribute('fill-opacity', Math.max(0.08, sim.neutronFluxPct / 160).toFixed(2));

    const pzrH = Math.max(10, Math.min(58, (sim.pzrLevelPct / 100) * 60));
    const pzrEl = document.getElementById('pid-pzr-lvl-rect');
    if (pzrEl) {
      pzrEl.setAttribute('y', (124 - pzrH).toFixed(1));
      pzrEl.setAttribute('height', pzrH.toFixed(1));
    }
    document.getElementById('pid-pzr-htr-ind')?.setAttribute('fill', sim.pzrHeaterKw > 300 ? '#fb923c' : '#475569');
    document.getElementById('pid-pzr-spr-ind')?.setAttribute('fill', sim.pzrSprayPct > 20 ? '#38bdf8' : '#334155');

    const setLamp = (id, on) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.setAttribute('fill', on ? '#064e3b' : '#450a0a');
      el.setAttribute('stroke', on ? '#34d399' : '#f87171');
    };
    setLamp('pid-rcp1-lamp', sim.rcp1On);
    setLamp('pid-rcp2-lamp', sim.rcp2On);
    setLamp('pid-mfp1-lamp', sim.mfp1On || sim.mfp2On);
    setLamp('pid-cwp1-lamp', sim.cwp1On);
    setLamp('pid-cwp2-lamp', sim.cwp2On);

    const bkr = document.getElementById('pid-bkr-52g');
    if (bkr) {
      bkr.setAttribute('y2', sim.gridBreakerClosed ? '460' : '449');
      bkr.setAttribute('stroke', sim.gridBreakerClosed ? '#10b981' : '#f87171');
    }

    document.getElementById('pid-flow-hot1')?.classList.toggle('stopped', sim.loop1FlowPct < 10);
    document.getElementById('pid-flow-cold1')?.classList.toggle('stopped', sim.loop1FlowPct < 10);
    document.getElementById('pid-flow-hot2')?.classList.toggle('stopped', sim.loop2FlowPct < 10);
    document.getElementById('pid-flow-cold2')?.classList.toggle('stopped', sim.loop2FlowPct < 10);
    document.getElementById('pid-flow-steam1')?.classList.toggle('stopped', sim.steamFlowKgS < 40);
    document.getElementById('pid-flow-steam2')?.classList.toggle('stopped', sim.steamFlowKgS < 40);
    document.getElementById('pid-flow-feed')?.classList.toggle('stopped', sim.feedwaterFlowKgS < 40);
    document.getElementById('pid-flow-cw-out')?.classList.toggle('stopped', sim.coolingFlowM3S < 5);
    document.getElementById('pid-flow-cw-in')?.classList.toggle('stopped', sim.coolingFlowM3S < 5);
    document.getElementById('pid-flow-grid')?.classList.toggle('stopped', !sim.gridBreakerClosed || sim.electricalPowerMW < 5);

    // 6-Subsystem Tag Matrix
    setText('scada-thmw', `${sim.thermalPowerMW} MWth`);
    setText('scada-flux', `${formatMetric(sim.neutronFluxPct, 1)} %`);
    setText('scada-react', `${sim.reactivityPcm >= 0 ? '+' : ''}${formatMetric(sim.reactivityPcm, 1)} pcm`);
    setText('scada-period', formatPeriod(sim.reactorPeriodSec));
    setText('scada-rods', `${Math.round(sim.rodBankSteps)}/228`);
    setText('scada-fuelt', formatMetric(sim.fuelCenterlineTempC, 0, '°C'));
    setText('scada-dnbr', formatMetric(sim.dnbrEstimate, 2));
    setText('scada-subcool', formatMetric(sim.subcoolingMarginC, 1, '°C'));

    setText('scada-pprim', formatMetric(sim.primaryPressureMPa, 2, 'MPa'));
    setText('scada-dt', formatMetric(sim.coreDeltaTC, 1, '°C'));
    setText('scada-legs', `${formatMetric(sim.primaryHotTempC, 1)} / ${formatMetric(sim.primaryColdTempC, 1)}°C`);
    setText('scada-rcsflow', `${sim.primaryFlowKgS} kg/s`);
    setText('scada-rcps', `${sim.rcp1Rpm} / ${sim.rcp2Rpm}`);
    setText('scada-pzrlvl', `${formatMetric(sim.pzrLevelPct, 1)} %`);
    setText('scada-pzrhtr', `${sim.pzrHeaterKw} kW`);
    setText('scada-pzrspr', `${sim.pzrSprayPct} %`);

    setText('scada-pstm', formatMetric(sim.steamPressureMPa, 2, 'MPa'));
    setText('scada-stmflow', `${sim.steamFlowKgS} kg/s`);
    setText('scada-sglvl', `${formatMetric(sim.sg1LevelPct, 1)} / ${formatMetric(sim.sg2LevelPct, 1)}%`);
    setText('scada-msr', formatMetric(sim.msrReheatTempC, 1, '°C'));
    setText('scada-trpm', `${sim.turbineRpm} RPM`);
    setText('scada-cond', formatMetric(sim.condenserPressureKPa, 1, 'kPa'));
    setText('scada-fwflow', `${sim.feedwaterFlowKgS} kg/s`);
    setText('scada-mfps', `${sim.mfp1Rpm} / ${sim.mfp2Rpm}`);

    setText('scada-cwout', formatMetric(sim.coolingOutletTempC, 1, '°C'));
    setText('scada-cwin', formatMetric(sim.coolingInletTempC, 1, '°C'));
    setText('scada-cwflow', `${formatMetric(sim.coolingFlowM3S, 1)} m³/s`);
    setText('scada-qrej', `${sim.heatRejectedMW} MWth`);
    setText('scada-basin', `${formatMetric(sim.basinLevelPct, 1)} %`);
    setText('scada-appr', `${formatMetric(sim.towerApproachC, 1)} / ${formatMetric(sim.towerRangeC, 1)}°C`);
    setText('scada-evap', `${formatMetric(sim.evaporationM3S, 2)} / ${formatMetric(sim.makeupM3S, 2)}`);
    setText('scada-cwps', `${sim.cwp1On ? 'ON' : 'OFF'} / ${sim.cwp2On ? 'ON' : 'OFF'}`);

    setText('scada-cnmtp', formatMetric(sim.containmentPressureKPa, 1, 'kPa'));
    setText('scada-cnmtt', formatMetric(sim.containmentTempC, 1, '°C'));
    setText('scada-cnmtrh', `${formatMetric(sim.containmentHumidityPct, 1)} %`);
    setText('scada-rad', formatMetric(sim.containmentRadMSvH, 3, 'mSv/h'));
    setText('scada-spray', `${sim.containmentSprayMode} (${sim.containmentSprayOn ? 'ON' : 'OFF'})`);
    setText('scada-iso', sim.containmentIsolated ? 'ISOLATED' : 'NORMAL');
    setText('scada-eccs', formatMetric(sim.eccsAccumMPa, 2, 'MPa'));
    setText('scada-rwst', `${formatMetric(sim.rwstLevelPct, 1)} %`);

    setText('scada-boron', `${sim.boronPpm} ppm`);
    setText('scada-cvcs', `${formatMetric(sim.chargingFlowKgS, 1)} / ${formatMetric(sim.letdownFlowKgS, 1)} kg/s`);
    setText('scada-sfp', `${formatMetric(sim.sfpTempC, 1)}°C / ${formatMetric(sim.sfpLevelPct, 1)}%`);
    setText('scada-edg', `${sim.edgAStatus === 'RUNNING' ? 'RUN' : 'STBY'} / ${sim.edgBStatus === 'RUNNING' ? 'RUN' : 'STBY'}`);
    setText('scada-elec', `${sim.electricalPowerMW} / ${formatMetric(sim.netElectricalMW, 0)} MWe`);
    setText('scada-aux', formatMetric(sim.auxLoadMW, 1, 'MWe'));
    setText('scada-grid', `${sim.gridBreakerClosed ? 'CLOSED' : 'OPEN'} / ${formatMetric(sim.gridVoltageKV, 1)}`);
    setText('scada-eff', `${formatMetric(sim.netEfficiencyPct, 1)} %`);
  }
};
