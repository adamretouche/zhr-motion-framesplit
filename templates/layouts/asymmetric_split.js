/* ═══ asymmetric_split.js — التقسيم غير المتناظر (ثلث وثلثين) ═══
   كرت الشرح العلوي (65%) + كرت المتحدث السفلي (35% - R_DOWN)
   متوافق مع نمط compose.html وريلز البودكاست والشروحات */

export function getAsymmetricLayout(safeTop = 220, captionHeight = 110) {
  return {
    // كرت الشرح العلوي المخصص للرسوم والبيانات (عرض 820px متمركز ضمن هامش 130px)
    contentCard: {
      x: 130,
      y: safeTop,
      w: 820,
      h: 820,
      r: 34
    },
    // كرت المتحدث السفلي المحمي بزوايا دائرية
    speakerCard: {
      x: 214,
      y: safeTop + 820 + 40, // 1080px تقريباً
      w: 652,
      h: 740,
      r: 36
    },
    // موضع الكابشن التلقائي: يستقر مباشرة فوق كرت المتحدث
    captionY: safeTop + 820 + 40 - captionHeight - 20
  };
}

export function drawAsymmetricSplit(ctx, t, options = {}) {
  const {
    progress = 1.0,
    accentColor = '#FFB800',
    drawTopContent = (c) => {},
    drawSpeakerVideo = (c, rect) => {}
  } = options;

  const X = ctx.getContext ? ctx.getContext('2d') : ctx;
  const layout = getAsymmetricLayout();
  const ease = (k) => 1 - Math.pow(1 - k, 3);
  const p = ease(Math.min(1, Math.max(0, progress)));

  X.save();

  // 1) رسم كرت المحتوى العلوي
  X.save();
  X.globalAlpha = p;
  X.translate(0, (1 - p) * -40);
  // خلفية الكرت
  X.shadowColor = 'rgba(0, 0, 0, 0.24)';
  X.shadowBlur = 32;
  X.shadowOffsetY = 14;
  X.fillStyle = '#FFFFFF';
  roundRect(X, layout.contentCard.x, layout.contentCard.y, layout.contentCard.w, layout.contentCard.h, layout.contentCard.r);
  X.fill();
  X.shadowColor = 'transparent';

  // محتوى الكرت
  drawTopContent(X);
  X.restore();

  // 2) رسم كرت المتحدث السفلي
  X.save();
  X.globalAlpha = p;
  X.translate(0, (1 - p) * 60);
  const sp = layout.speakerCard;
  X.shadowColor = 'rgba(0, 0, 0, 0.35)';
  X.shadowBlur = 40;
  X.shadowOffsetY = 18;

  // إطار الكرت
  roundRect(X, sp.x, sp.y, sp.w, sp.h, sp.r);
  X.fillStyle = '#000000';
  X.fill();
  X.shadowColor = 'transparent';

  // قص وتطبيق الفيديو بداخل الكرت
  X.save();
  roundRect(X, sp.x, sp.y, sp.w, sp.h, sp.r);
  X.clip();
  drawSpeakerVideo(X, sp);
  X.restore();

  // حد خارجي ناعم
  X.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  X.lineWidth = 3;
  roundRect(X, sp.x, sp.y, sp.w, sp.h, sp.r);
  X.stroke();

  X.restore();

  X.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
}
