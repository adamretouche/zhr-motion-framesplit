#!/usr/bin/env bash
# ==============================================================================
# ZHR Motion-FrameSplit — Google Drive Backup & Multi-Version Sync System
# نظام المزامنة والنسخ الاحتياطي متعدد الإصدارات لقوقل درايف
# ==============================================================================

set -e

PLUGIN_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GDRIVE_ROOT="/Users/zhr/Library/CloudStorage/GoogleDrive-photography.studioss@gmail.com/My Drive"
DEST_ROOT="$GDRIVE_ROOT/ZHR-Motion-FrameSplit"

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
HUMAN_DATE=$(date +"%Y-%m-%d %H:%M:%S")

echo "=================================================================="
echo " 🚀 جاري مزامنة ونسخ ZHR Motion-FrameSplit إلى Google Drive..."
echo "=================================================================="

if [ ! -d "$GDRIVE_ROOT" ]; then
    echo "❌ خطأ: لم يتم العثور على مسار Google Drive المثبت محلياً:"
    echo "   $GDRIVE_ROOT"
    exit 1
fi

# 1. إنشاء الهيكل المنظم في قوقل درايف
mkdir -p "$DEST_ROOT/Source"
mkdir -p "$DEST_ROOT/Backups"
mkdir -p "$DEST_ROOT/Versions"
mkdir -p "$DEST_ROOT/Documentation"
mkdir -p "$DEST_ROOT/Examples"

# 2. مزامنة السورس كود الحي (Source)
echo "▶ جاري مزامنة ملفات البلاجن المباشرة..."
rsync -av --delete \
    --exclude=".git" \
    --exclude=".DS_Store" \
    --exclude="node_modules" \
    "$PLUGIN_DIR/" "$DEST_ROOT/Source/" > /dev/null
echo "✔ تم تحديث مجلد السورس كود Source بنجاح."

# 3. حفظ نسخة الإصدار المستقل (Versions/v1.0.0)
VER="v1.0.0"
TARGET_VER_DIR="$DEST_ROOT/Versions/$VER"
mkdir -p "$TARGET_VER_DIR"
rsync -av --delete \
    --exclude=".git" \
    --exclude=".DS_Store" \
    "$PLUGIN_DIR/" "$TARGET_VER_DIR/" > /dev/null
echo "✔ تم حفظ وتجميد الإصدار $VER في Versions/$VER بنجاح."

# 4. نسخ وثائق الاعتماد والأدلة
if [ -f "$PLUGIN_DIR/rules/AGENTS.md" ]; then
    cp "$PLUGIN_DIR/rules/AGENTS.md" "$DEST_ROOT/Documentation/MOTION_FRAMESPLIT_RULES.md"
fi
if [ -f "$PLUGIN_DIR/skills/motion-framesplit/SKILL.md" ]; then
    cp "$PLUGIN_DIR/skills/motion-framesplit/SKILL.md" "$DEST_ROOT/Documentation/SKILL_SPECIFICATION.md"
fi

# 5. حساب رقم التسلسل للأرشيف
SEQ_FILE="$DEST_ROOT/Backups/.sequence"
if [ ! -f "$SEQ_FILE" ]; then
    SEQ=1
else
    PREV_SEQ=$(cat "$SEQ_FILE")
    SEQ=$((PREV_SEQ + 1))
fi
echo "$SEQ" > "$SEQ_FILE"

SEQ_PADDED=$(printf "%03d" "$SEQ")
ZIP_NAME="zhr-framesplit-backup-${SEQ_PADDED}-${VER}-${TIMESTAMP}.zip"
ZIP_PATH="$DEST_ROOT/Backups/$ZIP_NAME"

# 6. ضغط المشروع بالكامل كنسخة احتياطية
echo "▶ جاري إنشاء الأرشيف المضغوط للنسخة ($SEQ_PADDED)..."
(
    cd "$PLUGIN_DIR"
    zip -q -r "$ZIP_PATH" . \
        -x ".git/*" \
        -x "*.DS_Store"
)

ZIP_SIZE=$(ls -lh "$ZIP_PATH" | awk '{print $5}')
echo "✔ تم إنشاء الأرشيف: $ZIP_NAME بحجم ($ZIP_SIZE)."

# 7. تحديث فهرس النسخ الاحتياطية (MANIFEST)
MANIFEST="$DEST_ROOT/BACKUP_MANIFEST.md"
if [ ! -f "$MANIFEST" ]; then
    cat << 'EOF' > "$MANIFEST"
# 📦 فهرس النسخ الاحتياطية — ZHR Motion-FrameSplit PlugIn
يوثق هذا السجل كافة النسخ المرفوعة والمزامنة إلى Google Drive بتسلسل زمني دقيق.

| التسلسل | التاريخ والوقت | اسم ملف الأرشيف | الحجم | الحالة |
| :---: | :--- | :--- | :---: | :---: |
EOF
fi

echo "| **#$SEQ_PADDED** ($VER) | $HUMAN_DATE | \`$ZIP_NAME\` | $ZIP_SIZE | مكتمل وموثق ✓ (تحديث مناطق الأمان الصارمة 130px وحظر تغطية الوجه) |" >> "$MANIFEST"

# 8. ملف الدليل الإرشادي في قوقل درايف
cat << EOF > "$DEST_ROOT/README.md"
# 🎬 ZHR Motion-FrameSplit — Google Drive Cloud Repository
تم إنشاء هذا المجلد التلقائي لمزامنة وحفظ بلاجن تقسيم وتأطير الشاشة السينمائي (ZHR Motion-FrameSplit).

### الهيكل المنظم للإصدارات المستقلة:
* **\`Versions/\`**: أرشيف النسخ المعزولة والمجمدة بالكامل:
  * **\`Versions/v1.0.0/\`**: الإصدار التأسيسي المعتمد مع هوامش أمان 130px وبروتوكول حظر تغطية الوجه.
* **\`Source/\`**: أحدث نسخة حية ومباشرة من ملفات البلاجن والقوالب.
* **\`Backups/\`**: أرشيفات مضغوطة مرقمة زمنياً لكل إصدار وتحديث لحمايتها من الفقدان.
* **\`Documentation/\`**: دستور القواعد ومواصفات السكل الهندسية.
* **\`Examples/\`**: أمثلة تطبيقية للمشاريع المنفذة بالقالب المعتمد.
* **\`BACKUP_MANIFEST.md\`**: سجل التتبع الزمني لكافة النسخ المرفوعة.

آخر تحديث تمت مزامنته: $HUMAN_DATE (النسخة #$SEQ_PADDED — $VER).
EOF

echo "=================================================================="
echo " 🎉 اكتملت المزامنة والرفع إلى Google Drive بنجاح تام 100%!"
echo " 📁 المسار في قوقل درايف: My Drive/ZHR-Motion-FrameSplit"
echo " 📦 رقم النسخة التسلسلي: #$SEQ_PADDED (الإصدار $VER)"
echo "=================================================================="
