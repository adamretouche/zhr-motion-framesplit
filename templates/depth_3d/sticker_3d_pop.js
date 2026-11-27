/* ═══ sticker_3d_pop.js — الأيقونات الملونة ثلاثية الأبعاد والملصقات ═══
   إطار الستيكر الأبيض (Die-Cut White Stroke) + طفو فيزيائي + ارتداد زنبركي */

export function draw3DSticker(ctx, t, image, options = {}) {
  const {
    x = 540,
    y = 960,
    size = 180,
    startTime = 0,
    hasDieCutBorder = true,     // إطار الملصق الأبيض الكرتوني
    borderWidth = 8,
    floatSpeed = 3.2,           // سرعة الطفو التموجي
    floatAmp = 12,              // سعة الطفو بالبكسل
    rotationAmp = 0.06          // زاوية الميلان المتذبذبة
  } = options;

  const X = ctx.getContext ? ctx.getContext('2d') : ctx;
  const elapsed = Math.max(0, t - startTime);
  if (elapsed <= 0) return;

  // حساب الدخول الزنبركي
  const p = Math.min(1, elapsed / 0.32);
  const scale = spring(p);
  const floatY = Math.sin(t * floatSpeed) * floatAmp;
  const rot = Math.sin(t * (floatSpeed * 0.7)) * rotationAmp;

  X.save();
  X.translate(x, y + floatY);
  X.rotate(rot);
  X.scale(scale, scale);

  // 1) رسم الظل المسقط الناعم
  X.save();
  X.shadowColor = 'rgba(0, 0, 0, 0.28)';
  X.shadowBlur = 28;
  X.shadowOffsetY = 16;

  // 2) إطار الستيكر الأبيض العريض إن طُلب
  if (hasDieCutBorder) {
    X.save();
    X.filter = `drop-shadow(0 0 ${borderWidth}px #FFFFFF) drop-shadow(0 0 2px #FFFFFF)`;
    X.drawImage(image, -size / 2, -size / 2, size, size);
    X.restore();
  } else {
    X.drawImage(image, -size / 2, -size / 2, size, size);
  }

  X.restore();
  X.restore();
}

function spring(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const c4 = (2 * Math.PI) / 3;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
}
