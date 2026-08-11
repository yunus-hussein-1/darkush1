# Here are your Instructions

# دركوش السورية — موقع حجز مطاعم
# ==================================
# البنية:
#   backend/          FastAPI + MongoDB (حجوزات + لوحات المطاعم)
#   frontend/         React (HTML/JSX + CSS مقسّم + JS مع شرح عربي)
#
# ملفات CSS المقسّمة:
#   frontend/src/styles/colors.css      → الألوان فقط
#   frontend/src/styles/base.css        → التنسيق الأساسي
#   frontend/src/styles/responsive.css  → الجوال / التابلت / اللابتوب
#
# ملفات JS المهمة (مع تعليقات عربية):
#   frontend/src/lib/api.js             → طلبات السيرفر
#   frontend/src/lib/sound.js           → صوت تنبيه الحجز عند المطعم
#   frontend/src/pages/RestaurantPage.jsx → صفحة المطعم + فورم الحجز
#   frontend/src/pages/DashboardPage.jsx  → لوحة المطعم (صوت + حجوزات حية)
#   frontend/src/pages/LinksPage.jsx      → روابط اللوحات (محمية بمفتاح المالك)
#
# تشغيل محلي:
#   1) MongoDB شغّال على 27017
#   2) backend/.env فيه MONGO_URL و DB_NAME و OWNER_KEY
#   3) frontend/.env فيه REACT_APP_BACKEND_URL
#   4) uvicorn server:app --reload  (من backend/)
#   5) npm start                     (من frontend/)
#
# صاحب الموقع: افتح /links وأدخل OWNER_KEY لأخذ روابط لوحات المطاعم.
# كل مطعم يفتح رابطه ويفعل زر "تفعيل صوت التنبيه".
