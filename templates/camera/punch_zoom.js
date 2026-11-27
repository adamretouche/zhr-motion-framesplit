/* ═══ punch_zoom.js — التكبير المفاجئ والصدمة البصرية (Crash Zoom / Punch In) ═══
   المعادلة: 1.00x إلى 1.28x متمركزة على الوجه أو الكلمة الذهبية في 0.18 ثانية */

export function getPunchZoomTransform(t, startTime, duration = 0.18, targetScale = 1.26, center = [540, 760]) {
  if (t < startTime) return { scale: 1.0, cx: center[0], cy: center[1] };
  const elapsed = t - startTime;
  const p = Math.min(1, elapsed / duration);
  // منحنى BackOut للتكبير المرن الخاطف
  const easeBackOut = (k) => {
    const s = 1.70158;
    return (k = k - 1) * k * ((s + 1) * k + s) + 1;
  };

  const scale = 1.0 + (targetScale - 1.0) * easeBackOut(p);
  return { scale, cx: center[0], cy: center[1] };
}

export function applyPunchZoom(ctx, transform) {
  const { scale, cx, cy } = transform;
  if (scale === 1.0) return;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);
}
