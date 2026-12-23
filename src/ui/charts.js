// High-DPI Multi-Series Canvas Trend Chart Renderer

/**
 * Draw a multi-series live trend chart onto a Canvas element.
 * Guards against missing canvas, zero-size bounds, NaN, and Infinity.
 */
export function drawMultiSeriesChart(canvas, data, seriesList, options = {}) {
  if (!canvas || !Array.isArray(data) || data.length < 2 || !Array.isArray(seriesList)) {
    return;
  }

  const rect = canvas.getBoundingClientRect();
  if (rect.width < 24 || rect.height < 24) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(rect.width);
  const h = Math.round(rect.height);

  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  // Subtle dark chart background
  ctx.fillStyle = 'rgba(6, 11, 20, 0.85)';
  ctx.fillRect(0, 0, w, h);

  const padL = 8;
  const padR = options.padR ?? 92;
  const padT = 14;
  const padB = 16;
  const plotW = Math.max(20, w - padL - padR);
  const plotH = Math.max(20, h - padT - padB);

  // Gridlines
  ctx.strokeStyle = 'rgba(51, 65, 85, 0.45)';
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

  // Time span axis labels
  const firstT = Number.isFinite(data[0]?.t) ? data[0].t : 0;
  const lastT = Number.isFinite(data[data.length - 1]?.t) ? data[data.length - 1].t : 0;
  ctx.fillStyle = 'rgba(148, 163, 184, 0.72)';
  ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`T${firstT >= 0 ? '+' : ''}${firstT.toFixed(0)}s`, padL, h - 4);
  const rightTimeStr = `T${lastT >= 0 ? '+' : ''}${lastT.toFixed(0)}s`;
  ctx.fillText(rightTimeStr, Math.max(padL + 40, w - padR - 42), h - 4);

  if (options.yTag) {
    ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
    ctx.fillText(options.yTag, padL + 3, padT + 9);
  }

  // Series lines + right-edge live cursor badges
  ctx.font = 'bold 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  seriesList.forEach((s, idx) => {
    const min = Number.isFinite(s.min) ? s.min : 0;
    const max = Number.isFinite(s.max) && s.max > min ? s.max : min + 1;

    ctx.save();
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.fill ? 2.0 : 1.65;
    if (s.dashed) ctx.setLineDash([4, 3]);

    ctx.beginPath();
    let lastX = padL;
    let lastY = padT + plotH;
    let lastVal = 0;

    for (let i = 0; i < data.length; i++) {
      const raw = data[i]?.[s.key];
      const val = typeof raw === 'number' && Number.isFinite(raw) ? raw : min;
      lastVal = val;
      const x = padL + (i / (data.length - 1)) * plotW;
      const norm = Math.max(0, Math.min(1, (val - min) / (max - min)));
      const y = padT + (1 - norm) * plotH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      lastX = x;
      lastY = y;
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

    // Live endpoint dot
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(lastX, lastY, 2.7, 0, Math.PI * 2);
    ctx.fill();

    // Right-hand legend readout
    const decimals = typeof s.decimals === 'number' ? s.decimals : 1;
    const formatted = decimals > 0 ? lastVal.toFixed(decimals) : String(Math.round(lastVal));
    const unit = s.unit ? s.unit : '';
    const legendY = padT + 12 + idx * 17;
    ctx.fillStyle = s.color;
    ctx.fillText(`${s.label}`, w - padR + 6, legendY);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(`${formatted}${unit}`, w - padR + 6, legendY + 10);
  });
}
