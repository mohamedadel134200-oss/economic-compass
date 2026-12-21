# بوصلة الاقتصاد | Economic Compass
**نقرأ المؤشرات، ونستشرف المستقبل** — فريق بوصلة القرار

نسخة GitHub تفاعلية ثابتة V19 (تجربة مستخدم مبسطة: سؤال واحد وسبعة اختيارات، ثلاثة أوضاع، ربط مؤشرات صريح) — (بلا خادم أو مفاتيح) من منصة بوصلة الاقتصاد البحثية V18.2.1.
بيانات مرخصة قابلة لإعادة التوزيع بإسنادها + أمثلة افتراضية موسومة فقط.
**صفر توقعات معتمدة. لا اعتماد تشغيلي/حكومي. الأرقام الافتراضية ليست أرقامًا حكومية فعلية.**

## ما يعمل
الأقسام الأصلية الـ12، **لكل قسم رسم توضيحي بجانب نصه** (خطوط مطبّعة/مقارنة وحدة
موحدة/لوحات منفصلة/مكدّس طاقة/أعمدة MAE وشلال سيناريو افتراضي ومعايرة وحداثة/جودة —
كل رسم بوحدته ونافذته ومصدره وجدول بيانات بديل)، الإضافات الـ58 بحالاتها الصادقة
(**12 مثالًا محسوبًا فعليًا، 7 امتناعات مبرمجة، 39 شرح/حالة فقط** — ليست كلها أمثلة
مشغّلة)، غرفة عمليات، مستكشف بيانات (33 سلسلة مرخصة)، طاقة وسيولة دولارية، مختبر
توقع بامتناع مبرر، «ماذا لو — أزمة طاقة» بلا ازدواج (الإضافة نسبية لفاتورة الطاقة
المرجعية 3.144 مليار $ داخل الاستخدامات أصلًا؛ عند الصدمات المرجعية الفجوة 2.744)،
سلسلة أثر، دعم قرار بلا حسم أبجدي، إنذار مبكر محلي، تقويم بإضافة/تأكيد أحداث
وCSV/ICS (المؤكد فقط)، آلة زمن بالنسخ التاريخية، مساعد محلي، مركز ثقة وتراخيص،
استيراد CSV/JSON محلي بنفس التحقق مع تراجع، مختبر تعلم آلي شغال بالمتصفح
(مشي-للأمام واعٍ بتاريخ الإتاحة على سلسلة مرخصة: M0/Drift/MA3/Holt/Ridge، وصفي
بلا اعتماد)، تكبير/تصغير خط، إخفاء/إظهار قائمة (المخفي لا يُفتح إلا بزر إظهار)
وأقسام ولوحات مع استرجاع، تجاوب تليفون/كمبيوتر مع تنقل سفلي، وضع ليلي، حزمة
Python مكافئة قابلة للتنزيل والتشغيل محليًا (`python/`)، تقارير وتنزيلات
(HTML/MD/CSV/JSON/SVG/PNG/TXT/طباعة PDF) ببوابة تطابق عددية وعناصر المستخدم
والتمويل الفعلي في كل صيغة، رسوم متباينة في الوضع الليلي وبمحور تاريخي حقيقي،
تقويم ICS مطوي الأسطر (RFC 5545) للمؤكد فقط، عربي/EN، جولة موجهة.
**هوية بصرية مصرية** طوال المنصة: شعار اللوتس/البوصلة المعتمد بارز في الترويسة
والبطل، لوحة كحلي/لازوردي/فيروزي/ذهبي/عاجي، وزخارف هادئة (لوتس على بطاقات
الأقسام والتذييل، نمط هندسي/بردي خفيف في الترويسة والبطل، موجة نيل أسفل البطل)
بـCSS/SVG بلا إفراط، مع تباين محفوظ في الليلي والطباعة والجوال.
**إفصاح الذروة** أينما ظهرت: 7.014 بتوقيت مسطح عند المرجع مقابل 7.177 بتقويم
المحرك المجمد والفرق 0.163 (ماذا لو/المذكرة/كل صيغ التقارير/Python).
خط أساس «ماذا لو» الافتراضي (نفط +20%) ليس المرجع (+26.667%) فمتبقيه 0.594 لا
0.744، ومشروح في الشاشة. اختبار ML واعٍ بالإتاحة fail-closed: أصل التوقع بداية
فترة الهدف، تدريب فقط على `available_date < period_start`، نسخ الفترة كما كان
معروفًا عند الأصل، وإبطاءات تقويمية متتالية أو تُستبعد الخطوة — بنفس القواعد في
Python واختبارات ذهبية مشتركة (`tests/golden.json`). الاستيراد صارم: تاريخ
تقويمي `YYYY-MM-DD` فقط وقيمة عشرية فقط (hex مرفوض؛ أرقام عربية وفاصلة ٫
مقبولة). تنزيل CSV السلسلة يحمل المعرّف/الاسم/القسم وتحذير اقتطاع إن كانت
النافذة أقصر من التاريخ الكامل في `data/licensed-history-embedded.csv`.
مساحة العمل تُصدَّر/تُستورد ذهابًا وعودة شاملة اللغة وحجم الخط والوضع الليلي،
وفشل الحفظ المحلي (حصة) يُعرض للمستخدم. فحص اللقطة يعيد قراءة نفس الملف
المنشور فقط ولا يثبت أنها الأحدث مطلقًا. إتاحة: رابط تخطٍّ، aria-live،
combobox بحث بـEscape، جولة aria-modal بتركيز محصور، أهداف لمس ≥44px،
طباعة فاتحة بلا أزرار/مدخلات وجداول غير مقصوصة، وتبديل اللغة يحفظ حالة الشاشة.

**حدود الترجمة EN بصدق:** واجهة الشاشات والجولة والمساعد والرسوم وأسماء السلاسل
والأقسام ومذكرة القرار (تتبع لغة الواجهة) مترجمة؛ نصوص الفجوات وحالات/أسماء/
مبررات الإضافات الـ58 ووصف السلاسل التحذيري مصدرها عربي وتُوسم «Arabic source»
في الوضع الإنجليزي بدل ادعاء ترجمة كاملة.

## تشغيل محلي
```bash
python3 -m http.server 8000
# افتح http://localhost:8000
node tests/run-tests.js
node tests/dom-smoke.js
python3 python/economic_compass.py
python3 python/test_economic_compass.py
```
## نشر GitHub Pages
ادفع المستودع ثم فعّل Pages من GitHub Actions (الملف `.github/workflows/pages.yml` جاهز).
المسارات نسبية فتعمل تحت مسار فرعي باسم المستودع، و404 يحافظ على hash الشاشة.

## حدود صريحة
الوضع المتصل (FastAPI/أدوار خادمية/نشر مؤسسي) غير مفعّل هنا؛ GitHub Pages ثابت
فلا يُشغّل Python على الخادم — حزمة Python تُنزّل وتُشغّل محليًا. DOCX/PPTX/XLSX/Parquet/SDMX
تحتاج الوضع المتصل. 8 تعريفات P0 محجوبة بلا مالكين. مدخلات الزائر محلية بالمتصفح فقط
وتُطهَّر عند البدء؛ لا تُرفع للخارج.

## English
Static interactive research demo of Economic Compass (Decision Compass Team):
12 sections, each with a chart beside its text (licensed series for S01–S07,
documented derived charts for S08–S12), 58 additions (12 computed examples,
7 programmed abstentions, 39 explanation/status only), 33 licensed series,
hypothetical labelled scenarios, zero approved forecasts, no
operational/government approval. Egyptian visual identity throughout:
prominent approved lotus/compass logo, navy/lapis/turquoise/gold/ivory
palette, subtle lotus/papyrus-geometric/Nile-wave CSS/SVG motifs in
header/hero/section cards/footer, contrast preserved in dark/print/mobile.
Peak disclosure wherever shown: flat-timing 7.014 at the reference vs
frozen-calendar 7.177, difference 0.163. What-if default baseline (oil
+20%) is not the reference (+26.667%), so its residual is 0.594, not 0.744.
Availability-aware ML is fail-closed (origin = target period_start, train
only on available_date < period_start, as-known vintages, calendar-
consecutive lags or the step is excluded), identical in Python with shared
golden tests. Strict import (calendar date, decimal only, hex rejected,
Arabic digits/٫ accepted). Series CSV carries id/name/section plus a
truncation warning. Workspace export/import round-trips language/font/dark;
local-save quota failure is surfaced. Snapshot check re-reads the same
published file and cannot prove it is the newest overall. UI/series/section
names and the decision memo (follows UI language) are translated; gap texts
and the 58 addition names/statuses/rationales remain Arabic-source and are
labelled as such in English mode. Run: `python3 -m http.server 8000` then
open http://localhost:8000 — tests: `node tests/run-tests.js`,
`node tests/dom-smoke.js`, `python3 python/test_economic_compass.py`.
