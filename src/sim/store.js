// Reactive Application State Store for Unit-1 PWR Digital Twin & Control Room

const DEFAULT_STATE = {
  currentSceneId: 'plant',
  selectedComponentId: null,
  cutaway: true,
  exploded: false,
  explodeProgress: 0,
  flowVisible: true,
  labelsVisible: true,
  labelFilter: 'all', // 'all' | 'selected' | 'primary' | 'secondary' | 'cooling' | 'safety'
  mcrWorkspace: '3d', // '3d' | 'scada' | 'hmi' | 'analytics'
  activeCameraPreset: 'iso',
  isPlaying: true,
  showLegend: true,
  loading: false,
  error: null,
  toasts: []
};

let nextToastId = 1;

export const AppStore = {
  state: {
    ...DEFAULT_STATE,
    toasts: []
  },
  listeners: new Set(),

  subscribe(fn) {
    if (typeof fn !== 'function') return () => {};
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  },

  getState() {
    return {
      ...this.state,
      toasts: this.state.toasts.map((t) => ({ ...t }))
    };
  },

  set(partial) {
    if (!partial || typeof partial !== 'object') return this.state;
    Object.assign(this.state, partial);
    for (const fn of this.listeners) {
      try {
        fn(this.state, partial);
      } catch (err) {
        console.error('[AppStore] subscriber error:', err);
      }
    }
    return this.state;
  },

  addToast(message, type = 'info', durationMs = 3500) {
    const id = nextToastId++;
    const toast = {
      id,
      message: String(message ?? ''),
      type,
      timestamp: Date.now()
    };
    const nextToasts = [...this.state.toasts, toast].slice(-5);
    this.set({ toasts: nextToasts });
    if (durationMs > 0 && typeof setTimeout === 'function') {
      setTimeout(() => {
        this.dismissToast(id);
      }, durationMs);
    }
    return id;
  },

  dismissToast(id) {
    const filtered = this.state.toasts.filter((t) => t.id !== id);
    if (filtered.length !== this.state.toasts.length) {
      this.set({ toasts: filtered });
    }
  },

  resetViewDefaults() {
    this.set({
      cutaway: true,
      exploded: false,
      flowVisible: true,
      labelsVisible: true,
      labelFilter: 'all',
      activeCameraPreset: 'iso'
    });
  }
};
