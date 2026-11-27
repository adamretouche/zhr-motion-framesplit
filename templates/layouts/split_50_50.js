/* ═══ split_50_50.js — تقسيم النصفين المتكافئ (Vertical & Horizontal 50/50) ═══
   المقاس: 1080×1920 (9:16)
   استخدام: مقارنة متزامنة (قبل/بعد، منتج/منافس، صح/خطأ) */

export function drawSplit5050(ctx, t, options = {}) {
  const {
    orientation = 'vertical', // 'vertical' (أفقي مقسوم لنصفين أيمن وأيسر) أو 'horizontal' (علوي وسفلي)
    progress = 1.0,           // نسبة اكتمال الدخول 0..1
    gap = 8,                  // الفراغ أو الفاصل بين النصفين
    seamColor = '#FFFFFF',    // لون الخط الفاصل
    seamWidth = 4,
    drawA = (c) => {},        // دالة رسم المشهد أو الكرت أ
    drawB = (c) => {}         // دالة رسم المشهد أو الكرت ب
  } = options;

  const X = ctx.getContext ? ctx.getContext('2d') : ctx;
  const W = 1080, H = 1920;
  const ease = (k) => 1 - Math.pow(1 - k, 3);
  const p = ease(Math.min(1, Math.max(0, progress)));

  X.save();

  if (orientation === 'vertical') {
    // 1) النصف الأيمن (Slide in from Right)
    const rightX = (1 - p) * 200;
    X.save();
    X.beginPath();
    X.rect(540 + gap / 2, 0, 540 - gap / 2, H);
    X.clip();
    X.translate(rightX, 0);
    drawA(X);
    X.restore();

    // 2) النصف الأيسر (Slide in from Left)
    const leftX = (1 - p) * -200;
    X.save();
    X.beginPath();
    X.rect(0, 0, 540 - gap / 2, H);
    X.clip();
    X.translate(leftX, 0);
    drawB(X);
    X.restore();

    // 3) الخط الفاصل الأوسط
    if (seamWidth > 0 && p > 0.3) {
      X.save();
      X.strokeStyle = seamColor;
      X.lineWidth = seamWidth;
      X.shadowColor = 'rgba(0,0,0,0.3)';
      X.shadowBlur = 12;
      X.beginPath();
      X.moveTo(540, 0);
      X.lineTo(540, H);
      X.stroke();
      X.restore();
    }
  } else {
    // التقسيم العرضي: علوي وسفلي
    const topY = 200, botH = 1720;
    const midY = topY + botH / 2;

    // نصف علوي
    X.save();
    X.beginPath();
    X.rect(0, topY, W, midY - topY - gap / 2);
    X.clip();
    drawA(X);
    X.restore();

    // نصف سفلي
    X.save();
    X.beginPath();
    X.rect(0, midY + gap / 2, W, H - midY - gap / 2);
    X.clip();
    drawB(X);
    X.restore();

    if (seamWidth > 0) {
      X.save();
      X.strokeStyle = seamColor;
      X.lineWidth = seamWidth;
      X.beginPath();
      X.moveTo(0, midY);
      X.lineTo(W, midY);
      X.stroke();
      X.restore();
    }
  }

  X.restore();
}
