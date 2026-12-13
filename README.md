# Selfie Challenge — نسخة قابلة للنشر

## شنو كيدير؟
- كيطلب إذن الكاميرا من Chrome.
- الزائر كيلتقط الصورة بنفسه.
- خاصو يعلّم على الموافقة الصريحة قبل الإرسال.
- الصورة كتترسل كمرفق إلى `mohamadelmahdi35@gmail.com`.
- ما كاين لا تصوير خفي لا إرسال بلا موافقة.

## النشر باستعمال Vercel + Resend
1. رفع هاد المجلد إلى GitHub.
2. إنشاء حساب فـ Resend والتحقق من دومين ديالك لإرسال البريد.
3. فـ Vercel، استورد المشروع من GitHub.
4. زِد Environment Variables:
   - `RESEND_API_KEY` = API key ديالك من Resend
   - `FROM_EMAIL` = عنوان مرسل تابع للدومين اللي تحقق منو فـ Resend، مثال `Selfie Challenge <photos@yourdomain.com>`
5. Deploy. Vercel غادي يخدم `index.html` و `api/send-photo.js`.
6. جرّب الرابط من Chrome باستعمال HTTPS.

## مهم
- ما تحطش `RESEND_API_KEY` فـ HTML أو GitHub؛ خليه غير فـ Environment Variables ديال Vercel.
- ما تشاركش كلمة السر أو API key مع أي شخص.
- عنوان الاستقبال محدد فـ `api/send-photo.js`.
- هاد المشروع ما كيضمنش وصول البريد إذا إعدادات الدومين/Resend ما تكملوش.
