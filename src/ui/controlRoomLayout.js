// Nuclear Main Control Room (MCR) Layout Builder
// Builds cohesive dark industrial Control Room shell inside #app alongside #viewer-container and #labels-layer.
// Strict R3 compliance: ZERO #info-panel and ZERO equipment detail popup modals.

import { SCENES, PLANT_VIEWPOINTS, SYSTEM_COLORS } from '../sim/data.js';
import { SimulationEngine } from '../sim/simulationEngine.js';

export function svgIcon(name, size = 14) {
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  switch (name) {
    case 'atom':
      return `<svg ${common}><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)"/></svg>`;
    case 'cube':
      return `<svg ${common}><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path d="M3 7l9 5 9-5"/><path d="M12 12v10"/></svg>`;
    case 'schema':
      return `<svg ${common}><rect x="3" y="4" width="6" height="6" rx="1"/><rect x="15" y="4" width="6" height="6" rx="1"/><rect x="9" y="14" width="6" height="6" rx="1"/><path d="M9 7h6M6 10v7h3M18 10v7h-3"/></svg>`;
    case 'sliders':
      return `<svg ${common}><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`;
    case 'chart':
      return `<svg ${common}><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>`;
    case 'cutaway':
      return `<svg ${common}><path d="M12 3a9 9 0 1 0 9 9h-9V3z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15V3.5z"/></svg>`;
    case 'explode':
      return `<svg ${common}><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/></svg>`;
    case 'flow':
      return `<svg ${common}><path d="M3 8c3-3 6 3 9 0s6 3 9 0"/><path d="M3 16c3-3 6 3 9 0s6 3 9 0"/></svg>`;
    case 'tag':
      return `<svg ${common}><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.3" fill="currentColor"/></svg>`;
    case 'reset':
      return `<svg ${common}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`;
    case 'play':
      return `<svg ${common}><polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/></svg>`;
    case 'pause':
      return `<svg ${common}><rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/></svg>`;
    case 'chevron-left':
      return `<svg ${common}><path d="m15 18-6-6 6-6"/></svg>`;
    case 'chevron-right':
      return `<svg ${common}><path d="m9 18 6-6-6-6"/></svg>`;
    case 'close':
      return `<svg ${common}><path d="M18 6 6 18M6 6l12 12"/></svg>`;
    case 'layers':
      return `<svg ${common}><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>`;
    default:
      return `<svg ${common}><circle cx="12" cy="12" r="8"/></svg>`;
  }
}

export const ControlRoomLayout = {
  mount() {
    const app = document.getElementById('app');
    if (!app) return null;

    // Remove any existing shell if re-mounted
    app.querySelectorAll('[data-mcr-shell="true"]').forEach((el) => el.remove());

    const alarmTilesHtml = Object.values(SimulationEngine.alarms)
      .map(
        (al) =>
          `<div id="${al.id}" class="alm-tile" title="${al.label}" data-alm-tag="${al.tag}">${al.code}</div>`
      )
      .join('');

    const sceneItemsHtml = SCENES.map(
      (s) => `
      <button type="button" class="mcr-scene-item${s.id === 'plant' ? ' active' : ''}" data-scene-id="${s.id}" title="${s.name} (${s.code})">
        <span>${s.shortName}</span>
      </button>
    `
    ).join('');

    const presetBtnsHtml = PLANT_VIEWPOINTS.map(
      (vp) => `
      <button type="button" class="mcr-preset-btn${vp.id === 'iso' ? ' active' : ''}" data-preset-id="${vp.id}" title="${vp.name}">
        ${vp.name.replace(' View', '')}
      </button>
    `
    ).join('');

    const legendItemsHtml = Object.entries(SYSTEM_COLORS)
      .map(
        ([, sys]) => `
      <div class="mcr-legend-chip">
        <span class="mcr-legend-dot" style="background:${sys.hex}"></span>
        <span>${sys.label}</span>
      </div>
    `
      )
      .join('');

    const shellHtml = `
      <!-- Top Control Room Bar -->
      <header id="mcr-topbar" class="mcr-topbar" data-hud-obstacle="true" data-mcr-shell="true">
        <div class="mcr-topbar-row1">
          <div class="mcr-brand-group">
            <div class="mcr-unit-badge">
              ${svgIcon('atom', 14)}
              <span>UNIT-1 PWR-1050 MCR</span>
            </div>
            <div id="mcr-mode-pill" class="mcr-mode-pill">
              <span id="mcr-mode-dot" class="mcr-mode-dot"></span>
              <span id="mcr-mode-text">MODE 1 • POWER OP</span>
            </div>
            <div id="mcr-sim-clock" class="mcr-clock-pill" title="Simulation Elapsed Time">T+00:00.0</div>
          </div>

          <nav class="mcr-ws-tabs" aria-label="Control Room Workspaces">
            <button type="button" class="mcr-ws-tab active" data-ws-mode="3d" id="tab-ws-3d">
              ${svgIcon('cube', 13)}
              <span>3D Control View</span>
              <span class="mcr-ws-key">1</span>
            </button>
            <button type="button" class="mcr-ws-tab" data-ws-mode="scada" id="tab-ws-scada">
              ${svgIcon('schema', 13)}
              <span>SCADA P&amp;ID</span>
              <span class="mcr-ws-key">2</span>
            </button>
            <button type="button" class="mcr-ws-tab" data-ws-mode="hmi" id="tab-ws-hmi">
              ${svgIcon('sliders', 13)}
              <span>HMI Console</span>
              <span class="mcr-ws-key">3</span>
            </button>
            <button type="button" class="mcr-ws-tab" data-ws-mode="analytics" id="tab-ws-analytics">
              ${svgIcon('chart', 13)}
              <span>Analytics &amp; KPIs</span>
              <span class="mcr-ws-key">4</span>
            </button>
          </nav>

          <div id="selected-equipment-readout" class="mcr-selected-readout" aria-live="polite">
            <span id="selected-eq-dot" class="mcr-selected-dot"></span>
            <span id="selected-eq-text" class="mcr-selected-text">SELECTED: None</span>
            <button type="button" id="btn-clear-selected" class="mcr-selected-clear hidden" title="Clear Selection" aria-label="Clear selected equipment">
              ${svgIcon('close', 10)}
            </button>
          </div>
        </div>

        <div class="mcr-topbar-row2">
          <div class="mcr-annunciator-group mcr-scroll">
            <div class="mcr-annunciator-strip" aria-label="ISA-18.1 Annunciator Strip">
              ${alarmTilesHtml}
            </div>
            <button type="button" id="btn-ack-alarms" class="mcr-btn" title="Acknowledge Active Alarms (A)">
              ACK ALM
            </button>
          </div>

          <div id="mcr-3d-toolbar" class="mcr-3d-toolbar">
            <button type="button" id="btn-cutaway" class="mcr-btn active" title="Toggle Cutaway View (C)" aria-pressed="true">
              ${svgIcon('cutaway', 12)}
              <span>Cutaway (C)</span>
            </button>
            <button type="button" id="btn-explode" class="mcr-btn" title="Toggle Exploded View (E)" aria-pressed="false">
              ${svgIcon('explode', 12)}
              <span>Explode (E)</span>
            </button>
            <button type="button" id="btn-flow" class="mcr-btn active" title="Toggle Flow Particles" aria-pressed="true">
              ${svgIcon('flow', 12)}
              <span>Flow</span>
            </button>
            <button type="button" id="btn-toggle-labels" class="mcr-btn active" title="Toggle 3D Callout Labels (L)" aria-pressed="true">
              ${svgIcon('tag', 12)}
              <span id="label-toggle-text">Labels: ON</span>
            </button>
            <select id="label-filter" class="mcr-select" aria-label="Filter 3D equipment labels">
              <option value="all">Labels: All</option>
              <option value="primary">Primary Loop</option>
              <option value="secondary">Secondary</option>
              <option value="cooling">Cooling Sink</option>
              <option value="safety">Safety &amp; Aux</option>
            </select>
            <button type="button" id="btn-reset-camera" class="mcr-btn" title="Reset Camera (Home)">
              ${svgIcon('reset', 12)}
              <span>Reset Camera</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Left Scene & Process Inspection Rail -->
      <aside id="mcr-left-rail" class="mcr-left-rail" data-hud-obstacle="true" data-mcr-shell="true" aria-label="Scene and Camera Inspection">
        <div class="mcr-rail-header">
          <span class="mcr-rail-title">Plant Inspection</span>
          <button type="button" id="btn-toggle-rail" class="mcr-rail-toggle" title="Collapse/Expand Rail" aria-label="Toggle inspection rail">
            ${svgIcon('chevron-left', 12)}
          </button>
        </div>
        <div class="mcr-rail-body mcr-scroll">
          <div>
            <div class="mcr-rail-section-label">12 Plant Scenes</div>
            <div id="mcr-scene-list" class="mcr-scene-list">
              ${sceneItemsHtml}
            </div>
          </div>
          <div>
            <div class="mcr-rail-section-label">8 Camera Presets</div>
            <div id="mcr-preset-grid" class="mcr-preset-grid">
              ${presetBtnsHtml}
            </div>
          </div>
        </div>
      </aside>

      <!-- Bottom Control Room Telemetry & Quick-Control Bar -->
      <footer id="mcr-bottom-bar" class="mcr-bottom-bar" data-hud-obstacle="true" data-mcr-shell="true">
        <div class="mcr-telemetry-strip mcr-scroll">
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Thermal</span>
            <span id="stat-thermal" class="mcr-telem-val">3100 MWth</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Net Elec</span>
            <span id="stat-mwe" class="mcr-telem-val" style="color:#34d399">1002.0 MWe</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">RCS Press</span>
            <span id="stat-primary" class="mcr-telem-val">15.50 MPa</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Thot / Tcold</span>
            <span id="stat-temps" class="mcr-telem-val">326.0 / 292.0°C</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Subcool</span>
            <span id="stat-subcool" class="mcr-telem-val">18.8 °C</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Turbine</span>
            <span id="stat-rpm" class="mcr-telem-val">1500 RPM</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Condenser</span>
            <span id="stat-cond" class="mcr-telem-val">5.0 kPa</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Outfall</span>
            <span id="stat-outfall" class="mcr-telem-val">32.0 °C</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Cnmt</span>
            <span id="stat-cnmt" class="mcr-telem-val">101.3 kPa</span>
          </div>
        </div>

        <div class="mcr-quick-controls">
          <div class="mcr-power-control">
            <span class="mcr-telem-label">Demand</span>
            <input type="range" id="quick-power-slider" class="mcr-slider" min="0" max="100" value="100" style="width:76px" aria-label="Plant Load Demand Percent" />
            <span id="quick-power-val" class="mcr-telem-val" style="min-width:34px;text-align:right">100%</span>
          </div>
          <button type="button" id="btn-play-pause" class="mcr-btn active" title="Play/Pause Simulation (Space)">
            <span id="icon-play-pause">${svgIcon('pause', 11)}</span>
            <span id="label-play-pause">Pause</span>
          </button>
          <button type="button" id="btn-quick-100" class="mcr-btn success" title="Restore 100% Base-Load">100%</button>
          <button type="button" id="btn-quick-scram" class="mcr-btn danger" title="Manual Reactor SCRAM">SCRAM</button>
          <button type="button" id="btn-legend" class="mcr-btn" title="Toggle Circuit Color Legend">
            ${svgIcon('layers', 11)}
            <span>Legend</span>
          </button>
        </div>
      </footer>

      <div id="circuit-legend" class="mcr-legend-popover hidden" data-hud-obstacle="true" data-mcr-shell="true">
        ${legendItemsHtml}
      </div>

      <!-- Full-Workspace Overlay Container (SCADA P&ID / HMI Console / Analytics & KPIs) -->
      <main id="mcr-workspaces" class="mcr-workspaces mcr-scroll hidden" data-mcr-shell="true">
        <section id="workspace-scada" class="hidden" aria-label="SCADA P&amp;ID Workspace"></section>
        <section id="workspace-hmi" class="hidden" aria-label="HMI Operator Console Workspace"></section>
        <section id="workspace-analytics" class="hidden" aria-label="Plant Analytics and KPIs Workspace"></section>
      </main>

      <div id="toast-container" class="mcr-toast-stack" data-mcr-shell="true" aria-live="polite"></div>
    `;

    app.insertAdjacentHTML('beforeend', shellHtml);
    return {
      scadaEl: document.getElementById('workspace-scada'),
      hmiEl: document.getElementById('workspace-hmi'),
      analyticsEl: document.getElementById('workspace-analytics')
    };
  }
};
