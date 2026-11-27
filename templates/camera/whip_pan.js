/* ═══ whip_pan.js — التمرير السريع والمسح الحركي (Whip Pan / Swish Transition) ═══
   إزاحة أفقية سريعة مع ضبابية حركة (Motion Blur) مصحوبة بصوت Swish */

export function drawWhipPan(ctx, t, options = {}) {
  const {
    startTime = 0,
    duration = 0.22,
    direction = 'left', // 'left' أو 'right' أو 'up'
    drawCurrentScene = (c) => {},
    drawNextScene = (c) => {}
  } = options;

  const X = ctx.getContext ? ctx.getContext('2d') : ctx;
  const W = 1080, H = 1920;
  const elapsed = Math.max(0, t - startTime);
  const p = Math.min(1, elapsed / duration);

  // منحنى تسارع وتباطؤ قوي (Expo In-Out)
  const easeInOutExpo = (x) => {
    return x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
  };

  const k = easeInOutExpo(p);
  const sign = direction === 'left' ? -1 : 1;
  const shiftX = sign * k * W;

  // مقدار ضبابية الحركة اللحظية
  const blurAmount = Math.sin(p * Math.PI) * 28;

  X.save();
  if (blurAmount > 1) {
    X.filter = `blur(${blurAmount}px)`;
  }

  // المشهد الحالي يخرج
  X.save();
  X.translate(shiftX, 0);
  drawCurrentScene(X);
  X.restore();

  // المشهد الجديد يدخل
  X.save();
  X.translate(shiftX - sign * W, 0);
  drawNextScene(X);
  X.restore();

  X.restore();
}
