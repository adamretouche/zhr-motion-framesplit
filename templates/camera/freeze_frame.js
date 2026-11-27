/* ═══ freeze_frame.js — تجميد الإطار مع عزل الكائن والبطاقات التوضيحية ═══
   تثبيت الفيديو فجأة وعزل الشخصية وإظهار بطاقات بحدود وظلال صلبة */

export function drawFreezeFrameCallout(ctx, t, options = {}) {
  const {
    startTime = 0,
    frozenFrame = null,         // صورة الفريم المجمد
    isolatedSubject = null,     // قناع الشخص أو المنتج المفرغ
    title = '',
    subtitle = '',
    calloutBox = { x: 130, y: 320, w: 800, h: 260 },
    cardBg = '#FFFFFF',
    accentColor = '#FFB800'
  } = options;

  const X = ctx.getContext ? ctx.getContext('2d') : ctx;
  const W = 1080, H = 1920;
  const elapsed = Math.max(0, t - startTime);
  const p = Math.min(1, elapsed / 0.25);

  X.save();

  // 1) رسم الفريم المجمد مع تعتيم الخلفية
  if (frozenFrame) {
    X.drawImage(frozenFrame, 0, 0, W, H);
  }
  X.fillStyle = `rgba(0, 0, 0, ${0.45 * p})`;
  X.fillRect(0, 0, W, H);

  // 2) إعادة رسم الكائن المفرغ ناصعاً فوق التعتيم
  if (isolatedSubject) {
    X.save();
    X.shadowColor = 'rgba(0,0,0,0.5)';
    X.shadowBlur = 30;
    X.drawImage(isolatedSubject, 0, 0, W, H);
    X.restore();
  }

  // 3) بطاقة الشرح والتوضيح العائمة (Neo-Brutalist Card)
  if (p > 0.1) {
    const k = p;
    X.save();
    X.translate(0, (1 - k) * -30);
    X.globalAlpha = k;

    const b = calloutBox;
    // ظل صلب مسقط (Solid Black Drop Shadow)
    X.fillStyle = '#000000';
    roundRect(X, b.x + 12, b.y + 12, b.w, b.h, 24);
    X.fill();

    // جسم الكرت الأبيض
    X.fillStyle = cardBg;
    roundRect(X, b.x, b.y, b.w, b.h, 24);
    X.fill();

    // إطار كرتوني أسود سميك
    X.strokeStyle = '#000000';
    X.lineWidth = 4;
    roundRect(X, b.x, b.y, b.w, b.h, 24);
    X.stroke();

    // النصوص
    X.direction = 'rtl';
    X.textAlign = 'center';
    X.textBaseline = 'middle';
    if (title) {
      X.fillStyle = '#000000';
      X.font = '900 48px Cairo, sans-serif';
      X.fillText(title, b.x + b.w / 2, b.y + b.h * 0.38);
    }
    if (subtitle) {
      X.fillStyle = accentColor;
      X.font = '700 32px Cairo, sans-serif';
      X.fillText(subtitle, b.x + b.w / 2, b.y + b.h * 0.72);
    }
    X.restore();
  }

  X.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
}
