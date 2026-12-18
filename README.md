# Jo Poly

لعبة Jo Poly نسخة تعمل من GitHub Pages، واللعب أونلاين فيها عن طريق Supabase (مجاني).

## 1) مشروع Supabase
1. أنشئ حساباً مجانياً على supabase.com ثم مشروعاً جديداً.
2. من Project Settings ثم API (أو Data API) انسخ:
   - Project URL
   - المفتاح العام anon public (أو publishable key). لا تستعمل مفتاح service_role أبداً.
3. افتح الملف config.js وضع القيمتين بين علامات التنصيص.
4. في Realtime Settings تأكد أن خيار "Private channels only" مطفأ.

## 2) GitHub Pages
1. أنشئ مستودعاً عاماً جديداً على GitHub (مثلاً jopoly).
2. Add file ثم Upload files، واسحب كل محتوى هذا المجلد (index.html و config.js و .nojekyll والمجلدات assets و characters و models) ثم Commit.
3. Settings ثم Pages: اختر Deploy from a branch، الفرع main والمجلد / (root)، ثم Save.
4. بعد دقيقة أو اثنتين يظهر الرابط: https://اسمك.github.io/jopoly/

## اللعب
افتح الرابط، اختر "أونلاين"، أنشئ غرفة، واضغط زر مشاركة الرابط وأرسله لأصدقائك.
