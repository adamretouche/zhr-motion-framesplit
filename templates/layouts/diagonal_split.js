/* ═══ diagonal_split.js — التقسيم المائل الديناميكي ═══
   تقسيم الشاشة بزاوية ميلان قطري 8°–12° لإعطاء طاقة حركية عالية */

export function drawDiagonalSplit(ctx, t, options = {}) {
  const {
    angle = 10,                 // زاوية الميلان بالدرجات
    seamProgress = 1.0,         // نسبة حركة خط القطع
    seamColor = '#FF3B30',      // لون الخط الفاصل
    seamWidth = 8,
    drawLeft = (c) => {},
    drawRight = (c) => {}
  } = options;

  const X = ctx.getContext ? ctx.getContext('2d') : ctx;
  const W = 1080, H = 1920;
  const rad = (angle * Math.PI) / 180;
  const offset = Math.tan(rad) * (H / 2);

  // نقطة المركز الحركية
  const midX = 540 + (1 - seamProgress) * 400;

  // 1) المشهد الأيمن
  X.save();
  X.beginPath();
  X.moveTo(midX + offset, 0);
  X.lineTo(W, 0);
  X.lineTo(W, H);
  X.lineTo(midX - offset, H);
  X.closePath();
  X.clip();
  drawRight(X);
  X.restore();

  // 2) المشهد الأيسر
  X.save();
  X.beginPath();
  X.moveTo(0, 0);
  X.lineTo(midX + offset, 0);
  X.lineTo(midX - offset, H);
  X.lineTo(0, H);
  X.closePath();
  X.clip();
  drawLeft(X);
  X.restore();

  // 3) الخط الفاصل المشع
  X.save();
  X.strokeStyle = seamColor;
  X.lineWidth = seamWidth;
  X.shadowColor = seamColor;
  X.shadowBlur = 18;
  X.beginPath();
  X.moveTo(midX + offset, 0);
  X.lineTo(midX - offset, H);
  X.stroke();
  X.restore();
}
