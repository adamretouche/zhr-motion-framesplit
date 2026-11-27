/* ═══ parallax_engine.js — محرك العمق والبارالاكس ثلاثي الأبعاد (2.5D Parallax) ═══
   تقسيم الحركة إلى 3 طبقات:
   1) خلفية (0.4x)
   2) الكروت والفيديو الأساسي (1.0x)
   3) الأيقونات والنصوص العائمة مع دوران مائل (1.35x + 3D Tilt) */

export class ParallaxStage {
  constructor(ctx) {
    this.ctx = ctx.getContext ? ctx.getContext('2d') : ctx;
  }

  // رسم طبقة الخلفية البطيئة
  drawBackground(camX, camY, renderFn) {
    this.ctx.save();
    this.ctx.translate(camX * 0.4, camY * 0.4);
    renderFn(this.ctx);
    this.ctx.restore();
  }

  // رسم طبقة المنتصف (الكروت ومسرح التقسيم الأساسي)
  drawMidground(camX, camY, renderFn) {
    this.ctx.save();
    this.ctx.translate(camX * 1.0, camY * 1.0);
    renderFn(this.ctx);
    this.ctx.restore();
  }

  // رسم الطبقة الأمامية البارزة (الأيقونات الملونة 3D والنصوص)
  drawForeground(camX, camY, tiltAngle = 0.05, renderFn) {
    this.ctx.save();
    this.ctx.translate(camX * 1.35, camY * 1.35);
    // محاكاة الميلان ثلاثي الأبعاد
    this.ctx.transform(1, 0, Math.tan(tiltAngle), 1, 0, 0);
    renderFn(this.ctx);
    this.ctx.restore();
  }
}
