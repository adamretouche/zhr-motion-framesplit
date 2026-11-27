/* ═══ bento_grid.js — التقسيم الشبكي الكولاجي الفخم (Bento Layout) ═══
   عرض 3 إلى 5 ميزات في كروت متناسقة مستوحاة من واجهات Apple
   يدعم الدخول المتتابع (Staggered Pop-In) مع ارتداد زنبركي مرن */

export function getBentoGridCells() {
  return [
    // الخلية 1: الكبرى (Hero Cell) — مضبوطة ضمن هامش 130px
    { id: 'hero', x: 130, y: 240, w: 820, h: 420, r: 32, delay: 0.00 },
    // الخلية 2: ميزة صغرى يمين (Stat / Icon)
    { id: 'stat', x: 130, y: 690, w: 395, h: 360, r: 28, delay: 0.10 },
    // الخلية 3: ميزة صغرى يسار (3D Badge)
    { id: 'badge', x: 555, y: 690, w: 395, h: 360, r: 28, delay: 0.18 },
    // الخلية 4: السفلية العريضة (Takeaway / Callout)
    { id: 'bottom', x: 130, y: 1080, w: 820, h: 420, r: 32, delay: 0.26 }
  ];
}

export function drawBentoGrid(ctx, t, options = {}) {
  const {
    startTime = 0,
    cellsData = [], // مصفوفة محتويات كل خلية { draw(ctx, cell) }
    bgColor = '#F9F8F5',
    cardBg = '#FFFFFF',
    borderColor = 'rgba(0, 0, 0, 0.06)'
  } = options;

  const X = ctx.getContext ? ctx.getContext('2d') : ctx;
  const cells = getBentoGridCells();

  cells.forEach((cell, idx) => {
    const elapsed = Math.max(0, t - startTime - cell.delay);
    if (elapsed <= 0) return;

    // حركة ارتداد زنبركي
    const p = Math.min(1, elapsed / 0.35);
    const scale = spring(p);
    const alpha = Math.min(1, elapsed / 0.18);

    const cx = cell.x + cell.w / 2;
    const cy = cell.y + cell.h / 2;

    X.save();
    X.translate(cx, cy);
    X.scale(scale, scale);
    X.translate(-cx, -cy);
    X.globalAlpha = alpha;

    // رسم ظل الكرت
    X.shadowColor = 'rgba(0, 0, 0, 0.08)';
    X.shadowBlur = 24;
    X.shadowOffsetY = 10;

    // رسم خلفية الكرت
    X.fillStyle = cardBg;
    X.beginPath();
    X.roundRect(cell.x, cell.y, cell.w, cell.h, cell.r);
    X.fill();
    X.shadowColor = 'transparent';

    // الإطار الخارجي
    X.strokeStyle = borderColor;
    X.lineWidth = 2;
    X.stroke();

    // استدعاء دالة رسم المحتوى الخاص بالخلية إن وجدت
    if (cellsData[idx] && typeof cellsData[idx].draw === 'function') {
      X.save();
      X.beginPath();
      X.roundRect(cell.x, cell.y, cell.w, cell.h, cell.r);
      X.clip();
      cellsData[idx].draw(X, cell);
      X.restore();
    }

    X.restore();
  });
}

function spring(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const c4 = (2 * Math.PI) / 3;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
}
