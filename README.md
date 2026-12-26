> **V105 إصلاح تجميد/بطء الهاتف (غير منشورة):** السبب الجذري حساب 16 اختبارًا خلفيًا متزامنًا عند أول رسم ومسح ذاكرة الحساب في كل رسم. الآن الشهر المختار فقط أولًا وباقي الأشهر كسولة، الذاكرة محفوظة، اللوحة الحية و«توقع مقابل فعلي» عند الخمول، خطوط خارجية حاجبة أزيلت، عامل الخدمة مؤجل وذاكرته مصغرة. الأرقام وصفر معتمد كما هي. `V105-CHANGELOG-AR.md`.

> **V104 المعاينة البصرية منفذة (غير منشورة):** كلام أقل وأيقونات SVG وأرقام كبيرة في الرئيسية الحية — «أين تتجه الأسعار؟»، أربع بطاقات بأيقونة ورقم كبير وشريط احتمال صعود وآخر سعر وشارة تغير، رسم رئيسي بجانب بطاقة أثر مصر كحلية برقم كبير وتنبيه مبكر، وأربعة أزرار (التقرير/أثر مصر/لماذا؟/ارفع بيانات)؛ كل الشرح مطوي في التفاصيل بلا حذف. بنود V103 السبعة وأرقام الأساس وصفر معتمد كما هي. `V104-CHANGELOG-AR.md` والاختبار `tests/v104-regression.js`.
>
> **V103 المنصة الحية (غير منشورة):** سبعة بنود بالترتيب — فحص بيانات يومية مرخصة (مسار EIA لبرنت مُعدّ غير مفعّل بيد المالك؛ JKM/LBMA مدفوعان؛ دولار CBE اليومي محجوب؛ FRED مرفوض بشروطه) بلا قيم مختلقة، احتمالات q10/q50/q90 وصفية غير معايرة، أثر مصر حي بصدمات من توقع الشهر المختار وأسهم ▲▼ تغيّر الرقم فورًا مقابل أساس ثابت، توقع مقابل فعلي بسجل صادر ثابت وفعلي من رفع موثق فقط، إنذار مبكر بعتبات معلنة، ورفع CSV/JSON موثق المصدر/الترخيص يغيّر البطاقات والاحتمالات والأثر والإنذار والتقارير تلقائيًا مع مسح يرجع للأساس. أرقام الأساس وصفر معتمد كما هي. `V103-CHANGELOG-AR.md` والاختبار `tests/v103-regression.js`.

> **V102 حداثة/تحديث/دقة (غير منشورة):** فحص رسمي 26 ديسمبر 2026: لا بيانات أحدث مرخصة (Pink Sheet آخره نوفمبر، دولار IMF آخره أغسطس 50.3017) فبقي الإصدار والأرقام؛ سجل حداثة وبوابة فحص وبروتوكول دقة وسجل توقعات بسلسلة بصمات؛ التحديث المجدول مُعدّ غير مفعّل بيد المالك؛ صفر معتمد. `V102-CHANGELOG-AR.md`.

# بوصلة الاقتصاد | Economic Compass

> **V101 إصلاحات تجربة الاستخدام (غير منشورة):** شعار أبيض على كحلي بكلمات ذهبية وتباين محسوب (17.56/11.45) وبطل أقصر، رجوع المتصفح لرابط بلا `#` يرسم الرئيسية ويحفظ الشهر المختار، الأسعار الأربعة ومحدد يناير–مارس 2027 في أول شاشة، قائمة جانبية مخفية افتراضيًا للمواطن/صانع القرار وظاهرة للباحث مع شريط علوي واحد بستة أقسام، ختم بناء 101 موحد في كل الطبقات، وبلا أزرار إخفاء ✕ متكررة خارج وضع الباحث. بلا حذف وبلا تغيير أرقام/شهر/تقارير، صفر توقعات معتمدة. التفاصيل `V101-CHANGELOG-AR.md` والاختبار `tests/v101-regression.js`.
>
> **V99–V100 (غير منشورة في هذه الحزمة كإصدار مستقل):** V99 طبقة بصرية ببوصلة حية وشريط أسعار فوق V98، وV100 نظام تصميم مستقل في `prototype/` بمعاينات مولّدة محليًا؛ ختم البناء ظل 99 حتى وحّده V101 إلى 101.
>
> **V93–V98 إعادة تصميم الواجهة (غير منشورة):** ست نقاط فحص متتابعة فوق V92 — هوية كحلي `#0B1930`/ذهبي `#C6A15B` وتنقّل 6 أقسام (V93)، بطاقات ذكية بخطوط مصغرة 24 شهرًا (V94)، رسم رئيسي تفاعلي Canvas بلا CDN وبوصلة اقتصادية بأربعة اتجاهات ومركز مخاطر موسوم (V95)، محاكي أثر مصر بمنزلقات وآلة زمن و«لماذا تغيّرت؟» ومساعد مقيد يرفض نصيحة الشراء/ضمان الربح و3 مستويات مستخدم (V96)، شريط سفلي موبايل وحركة مخفضة وتقارير ببطاقة تطابق قبل التنزيل (V97)، محاكاة مكتبية 10 مهام بصفر مستخدمين حقيقيين معلن (V98). بلا حذف أي شاشة/أداة، أرقام يناير–مارس 2027 وتقارير الشهر المختار كما هي، صفر توقعات معتمدة. التفاصيل `V93-CHANGELOG-AR.md` … `V98-CHANGELOG-AR.md` والاختبارات `tests/v93-regression.js` … `tests/v98-regression.js`.

> **V92 تطوير الواجهة الرسومية (غير منشورة):** طبقة بصرية فقط على V91 — بطاقات أنظف، رسم رئيسي واحد، كحلي/ذهبي، موبايل أولًا، تفاصيل متقدمة مطوية، بلا حذف وبلا تغيير أرقام/شهر/تقارير. التفاصيل `V92-CHANGELOG-AR.md`. صفر توقعات معتمدة.

> **V91 إصلاح مراجعة V90.1 (غير منشورة):** الشهر المختار (يناير/فبراير/مارس 2027) يصل إلى حزمة التقارير والتقرير التنفيذي والمذكرة وكل صيغ التنزيل ببوابة تطابق تشمل الشهر/النموذج/تاريخ الإصدار، توحيد التواريخ (إصدار 2026-12-21؛ تجميع ملف البيانات 2026-12-23 إعداد فقط)، بطاقات مبسطة بتفاصيل متقدمة مطوية، وتقييم متعدد المتغيرات صادق بلا مرشح. التفاصيل `V91-CHANGELOG-AR.md`. صفر توقعات معتمدة.

> **V90.1 إصلاح عيوب تدقيق V90 (غير منشورة):** أزرار حزمة التقرير السبعة تعمل ببوابة تطابق على السيناريو الحالي وCSV يحمل الفجوة/المتبقي وعبث 9.999 مرفوض، لا تسرب إتاحة مستقبلية (999@2030 لا يغيّر شيئًا)، عوامل النطاق من نطاق يناير المعروض (برنت 11.962٪)، أسماء نماذج عربية، شريط لقطة بتوقيت القاهرة في شاشات إضافية، امتناع بلا انهيار، فصل اختبار PR عن نشر Pages، تحصين أداة التحديث ضد الحذف الجماعي والروابط الرمزية والحمولات المشوهة. التفاصيل `V90.1-CHANGELOG-AR.md`. صفر توقعات معتمدة.
>
> **V90 تنفيذ الباقي المشروع من V89 (غير منشورة):** فحص تراخيص دولار يومي/جرام محلي وبقاؤهما محجوبين بلا إذن موثق مع مسودات طلب، إصلاح عيوب تجربة (اسم نموذج عربي/أساس النسبة/شريط قدم اللقطة/ملاحظة ذهب/امتناع لا ينهار)، preflight وخطوات تفعيل نقر بنقر، تحصين أداة التحديث. التفاصيل `V90-CHANGELOG-AR.md`. صفر توقعات معتمدة.
>
> **V89 إصلاح مراجعة V88.1 (غير منشورة في هذه الحزمة):** أهداف مستقبلية تقويمية يناير/فبراير/مارس 2027 من إصدار 2026-12-21 وديسمبر شهر جارٍ آني موسوم وسبتمبر الماضي لا يُعرض قادمًا، مصدر موحد لكل الشاشات/التقارير/السجل، اسم النموذج الفعلي والمرفوض منفصل، رئيسية 4 بطاقات+رسم+3 أزرار بلا حذف، تقييم مستقل لكل سوق/هدف، تحذير قدم الدولار 82 يومًا، سجل مركزي 12 إدخالًا. التفاصيل `V89-CHANGELOG-AR.md`. صفر توقعات معتمدة والاعتماد مجمد.

> **V88.1 إصلاحات المراجعة الأشد على V88 (غير منشورة في هذه الحزمة):** أربعة مسارات على V87.2 —
> A بيانات: دولار/جنيه شهري IMF ‏50.3017 عند 2026-08 بشروط IMF وسنوي
> WDI ‏CC BY بديل موسوم، جرام ذهب نظري 24/21/18 بعلاوة محجوبة، نقدي
> مصري IMF (تضخم 12.704%، احتياطي بلا ذهب، سياسة/أذون قديمان موسومان).
> B نماذج: SARIMA/SARIMAX/VAR/ARDL/XGBoost/LightGBM/CatBoost/
> RandomForest/كمّيات/GARCH بالمكتبات الحقيقية خارج المتصفح
> (`TRACKB-MODEL-COMPETITION-AR.md`) وتقريبات موسومة مكافئة بتًا داخل
> المتصفح/Python؛ LSTM/GRU لم تركض؛ لا نموذج هزم M0 بكل الآفاق.
> C تجربة: إصلاح انهيار شاشات markets82/forecast84/hybrid85/
> update86/accept87، رسم رئيسية متقطع/نطاق، عوامل/ماذا تغير/أثر مصر/
> آلة زمن/لماذا تغيرت/مخاطر 49.223 بتغطية 100٪/إنذار/مساعد مربوط/
> حزمة تقرير — الأسواق خمسة بقيم الدولار الشهري والجرام النظري
> ومصدر/ترخيص/قدم. D تحديث/أمن/تدقيق: أداة تحديث مختبرة، تجهيز
> Pages بقائمة سماح، Docker محلي، CSP/ترويسات، وثائق P0/تفعيل.
> التفاصيل `V88.1-CHANGELOG-AR.md` و`V88-CHANGELOG-AR.md`. صفر توقعات معتمدة والاعتماد مجمد.

**نقرأ المؤشرات، ونستشرف المستقبل** — فريق بوصلة القرار

نسخة GitHub تفاعلية ثابتة V88 مدمجة من أربعة مسارات على V87.2 (يومي CBE وتكلفة غاز مصر وعلاوة الصاغة وتفصيل 264 محجوبة معلنة؛ صفر توقعات معتمدة). V87.2 دمج إصلاحي المسارين A+B — 12 عيبًا: توحيد شاشات الوضع المبسّط/التنفيذي الأساسية 16 شاشة بعدّاد حي، تنقل سفلي وبحث مقصوران على الأساسية خارج المتقدم، إزالة نص فجوة ذهب قديم فالمحجوب جرام الذهب المحلي 24/21/18 والدولار/جنيه فقط، أسئلة لجنة إنجليزية وتسميات أسواق مترجمة، كاش محرك ببصمة محتوى، نطاق نقطة برنت المرجعية من أخطاء M0 ‏87.50–103.10 مع إفصاح رفض Ridge ‏77.71، تسمية MAE/M0 (relMae)، جدول نتائج هجين V85، سجل V86 بلا تكرار/نسخ مجمدة/persisted:false، تقييم asOf بلا تسرب مراجعات مستقبلية، مرآة Python لمحركات V84–V86 مطابقة JS، عدّادات README من الاختبارات الفعلية؛ صفر توقعات معتمدة. V82–V87 إعادة توجيه استراتيجي: ستة أقسام وبطاقات الأسواق الأربعة أولًا، برنت/ذهب عالمي/غاز مسال ببيانات مرخصة CC BY ومحركات آفاق 1/3/6/12 بحالات بحثية/مرجعية معلنة، دولار/جنيه محجوب الترخيص يمتنع بلا قيمة مخترعة، هجين اعتماد مجمد، سجل توقعات لا يُعدّل، قبول VERIFIED WITH LIMITATIONS؛ صفر توقعات معتمدة. V81.8 V81.8 جدول المستكشف بقواعد حاوية في نهاية CSS وCSS حرج مضمّن في index فلا يعود الضغط مع كاش مختلط أو زوم؛ V81.6 V81.6 نقطة تحول بطاقات جدول المستكشف مشتقة من التخطيط الفعلي 1148px بدل 760px، فلا يمرّر الجدول أفقيًا ولا يختفي زر الفتح على اللابتوب والتابلت؛ صفر توقعات معتمدة. V81.5 إصلاح جذري لضغط جدول المستكشف حيًا: توزيع أعمدة ثابت بحصص صريحة فلا يأكل المصدر/الترخيص عرض اسم السلسلة، زر فتح لا يلتف عموديًا، وبطاقة موسومة لكل سلسلة على الشاشات الضيقة بلا تمرير أفقي؛ V81.4 إصلاح تباين البحث وجدول المستكشف: نتائج البحث الشامل كانت ترث لون الترويسة العاجي على بطاقة بيضاء نهارًا فتختفي ونص البحث التوضيحي فاتح ليلًا على أبيض (1.73:1)، والآن نص داكن على البطاقة في الوضعين؛ جدول المستكشف يمرّر داخل غلافه بحد أدنى 680px بدل سحق الأعمدة على الجوال مع thead وscope وزر فتح ظاهر ليلًا بدل الاندماج في البطاقة؛ صفر توقعات معتمدة. V81.3 إصلاح عيوب التجربة الحية بلا مميزات جديدة: سؤال غرفة القرار محفوظ ببصمة سيناريوه فلا يعود سؤال قديم فوق حسابات جديدة في الشاشة والمذكرة والتقرير، تعريب رسائل الاستخراج والفجوات وتسميات الوحدات/المصادر/الحالات في الواجهة، أرقام الإصدارات الداخلية للوضع المتقدم فقط، جدول تقديرات بحثية موحد داخل شاشة التوقع (دبي 92.15 وغاز اليابان 16.83 لديسمبر 2026 بنموذج ودقة ونطاق وتاريخ إصدار وسبب عدم اعتماد، وذهب مباشر ودولار/جنيه امتناع بلا قيم)، أصل اختبار خلفي بتاريخ الإتاحة مطابق Python، مرشحا ذهب عالمي ودولار/جنيه سنوي مرخصان مسجلان بلا إدخال ولا قيم، مشغّل workflow_run ليعيد نشر main بعد التحديث المجدول مع تحقق مغلق من الهوية/القيم — التحديث المجدول مُعدّ وغير مفعّل ومحجوب بصلاحية workflows وتبسيط المواطن غير منفذ؛ V81.1 إصلاح إلزامي لمراجعة V81: مذكرة غرفة قرار لا تنهار، سيناريو موحد غرفة قرار/تقرير تنفيذي 3.044/1.044/7.164/5.164/2.000، منع تسرب مراجعات الهجين المستقبلية 107/999@2030، Excel 7 أوراق وPowerPoint 6 شرائح فعليًا، استخراج سؤال عربي للتأكيد، أبواب سبعة تنقلًا أساسيًا، تحديث مجدول محجوب بصلاحية workflows؛ V81 مراجعة شاملة بيانات/أكواد وإصلاح عيوب: عدّادات صادقة 12,136+3 محجوبة وGDELT 6,086/5,932 صفرًا، رفض تحديث فارغ/حذف جماعي واعتماد مرحلتين، تقرير V79 بلا ادعاء 7/6، مذكرة غرفة قرار من مصدر واحد، قبول بلا علامات يدوية، امتناع عند تأخير غير صالح، تكافؤ Python، رسوم بنقطة حقيقية وخط قائد، nginx 404 حقيقي — تبسيط المواطن غير منفذ/غير منشور؛ V80 V75 تحديث موثق بعزل وفرق واعتماد بشري وتراجع، التفعيل المجدول محجوب بصلاحية المالك؛ V76 سجل 264 والتراخيص بلا قيم مصرية مخترعة؛ V77 أقسام/إضافات بصدق 9 جزئية و12/7/39؛ V78 سبعة أبواب ومصطلحات مبسطة؛ V79 تقرير تنفيذي كل الصيغ؛ V80 غرفة قرار وقبول مستقل VERIFIED WITH LIMITATIONS؛ صفر توقعات معتمدة؛ V74 مختبر هجين: تجميع/أوزان عكس MAE وديناميكية/تكديس Ridge/بقايا GBT على تنبؤات OOS بماضٍ مؤهل فقط بلا تسرب، معايرة امتثالية متوسعة، وحكم اعتماد بمعايير معلنة مسبقًا — النتيجة الصادقة أن التفوق العام على M0 غير مثبت (دبي أفق 1 فقط وبلا دلالة، تكرار ≤2/12 سلسلة) فالاعتماد يبقى مجمدًا وصفر توقعات معتمدة؛ V73 منافسة 11 نموذجًا مشغّلًا فعليًا (ETS/Theta/ساذج موسمي/AR2/تقريب ARMA موسوم ليس SARIMA/جذوع GBT ليست XGBoost) لكل أفق 1/3/6/12 بنفس الحالات وبطاقات نماذج وسجل تجارب وفجوة برنت معلنة؛ V72 منهجية أفق التوقع والبيانات الشخصية: تقييم لكل أفق 1/3/6/12 فترة بتنبؤ ممتد عبر الأفق الحقيقي كله (تكراري MA3/Ridge، مغلق Drift/Holt)، نفس تواريخ الاختبار لكل النماذج وترتيب معاد حسابه لكل أفق، مسار موحد واحد للسلسلة الشخصية من القائمة وزر التشغيل، وحالة Ridge صريحة مدرَّب/احتياطي آخر قيمة عند نقص التدريب؛ V71.9 نقل نتيجة التمويل للتقارير: ذروة قبل/بعد القرار والتحسن وشهرا الذروة وتكلفة التدخل (مجهولة بلا معدل مُدخل، ليست صفرًا) وتكلفة عدم التدخل وأثر تأخير 1/3/6 أشهر والفجوة النهائية في كل صيغ المذكرة، بلا تكرار إفصاح الذروة وشهر التمويل بوحدة شهر لا مليار دولار؛ V71.8 إصلاح تداخل تسميات الرسوم على الجوال: تخطيط متجاوب وارتفاع أكبر للشاشات الضيقة وتسميات متبادلة الصفوف وقصّ آمن للعناوين؛ V71.7 رسوم الشاشة بـ Canvas مرسومة برمجيًا بألوان صريحة وحركة كشف آمنة وإطار نهائي مضمون أولًا، بلا اعتماد على تحليل SVG أو قواعد CSS للإخفاء، مع إصلاح تداخلات البطاقات والشارات وأزرار التنزيل وقبول xlsx في منتقي الاستيراد؛ V71.6 بصمة بناء تطابق index وتمسح الخلط مرة واحدة؛ V71.5 تشديد الكاش: تسجيل Service Worker بـupdateViaCache none وفحص تحديث دوري/عند العودة للتبويب وإعادة تحميل محروسة عند تبدل المتحكم، إعادة تحقق شبكية للهيكل والبيانات بدل كاش HTTP، تثبيت ذاكرة بعناصر منفصلة reload بلا فشل ذري، كل الأصول مُصدّرة ?v=80 شاملة الشعار والأيقونات والمانيفست، وnginx: sw.js no-store وhtml/data no-cache وأصول immutable؛ V71.4 إصلاح جذري لاختفاء الرسوم: حذف كل حركات الإخفاء clip/scale/opacity-zero، حركة تلاشٍ آمنة .25→1 فقط، ألوان سلاسل سداسية صريحة داخل SVG تعمل حتى مع كاش قديم، direction=ltr على عنصر الرسم، كسر كاش ?v=71.4 وذاكرة PWA v71.4؛ V71.3 محاولة إصلاح خط الرسم المنقط القطري بحركة كشف لم تكفِ حيًا؛ V71.2 رسوم متحركة ظاهرة بلا نقاط باهتة وتداخلات وأزرار مرتبة؛ V71.1 مراجعة شاملة وتجربة يدوية لكل الشاشات الـ73 خانة خانة وزر زر مع إصلاح العيوب؛ V71 تطوير مبني على فجوات مثبتة: استيراد XLSX كل الأوراق، إصلاح تسرب مراجعات Nowcast في Python، تكافؤ whatif JS/Python بشبكة ذهبية، شاشة سجل فجوات 3/10 مغلقة والباقي محجوب معلن؛ V19 تجربة مستخدم مبسطة؛ V70.3 محاكاة مستخدم لأول مرة؛ V70.4 إصلاح احتكاكها: 3 اختيارات أساسية بالوضع المبسّط و4 مطوية، نتيجة الصدمة أولًا مع سيناريوهات جاهزة بنقرة، قائمة مبسطة 8 شاشات؛ V20–V70 مختبرات بحثية) — (بلا خادم أو مفاتيح) من منصة بوصلة الاقتصاد البحثية V18.2.1.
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
(مشي-للأمام واعٍ بتاريخ الإتاحة على سلسلة مرخصة: 11 نموذجًا M0/Drift/MA3/Holt/ETS/Theta/موسمي/Ridge/AR2/تقريب ARMA/GBT جذوع + مختبر هجين V74، وصفي بلا اعتماد؛ SARIMA/XGBoost وغيرهما ركضت بالمكتبات الحقيقية خارج المتصفح في منافسة V88 وتقريباتها الموسومة بالمتصفح؛ LSTM/GRU لم تركض ولا ادعاء لها)، تكبير/تصغير خط، إخفاء/إظهار قائمة (المخفي لا يُفتح إلا بزر إظهار)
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

**مختبرات V20–V29 البحثية** (تفاصيلها في `V20-V29-CHANGELOG-AR.md`، ومرآة
Python لكل محرك): تقدير آني واعٍ بالإتاحة fail-closed بامتناع تحت 13 نقطة
ونطاق غير معاير (V20)، إنذار مبكر بعتبات معلنة بلا مؤشر مركب مختلق (V21)،
شبكة ضغط بلا ازدواج (V22)، توأم رقمي برافعات معلنة (V23)، محاكاة سياسات
بلا حسم أبجدي (V24)، حل عكسي بعدم جدوى معلنة بعد شهر الذروة (V25)، مساعد
محلي بمصادر وفترة ولقطة أو امتناع (V26)، استكشاف تلقائي وصفي (V27)، كشف
شذوذ بوسيط/MAD نافذة سابقة (V28)، وتفكيك أثر محاسبي دقيق المجموع لا
سببي (V29). كل مختبر ينزّل JSON ويضيف ملخصًا للتقرير.

**مختبرات V30–V39 البحثية** (تفاصيلها في `V30-V39-CHANGELOG-AR.md`، ومرآة
Python لكل محرك): ذكاء أخبار محلي موثق من حجم GDELT بلا عناوين/مشاعر
مختلقة (V30)، تفسير ريدج خطي دقيق ليس SHAP (V31)، مراقبة نموذج بعتبات
معلنة بلا تبديل تلقائي (V32)، بحث آلي موثق من اللقطة فقط (V33)، مقارنة
أقران بوحدة/فترة معلنة ومصر غائبة عن التضخم معلنة (V34)، خريطة محافظات
بلاطات تخطيطية **بلا حدود مرخصة** وبلا قيم رسمية في اللقطة (V35)، قطاعات
بتغطية/اتجاه بلا مؤشر مركب (V36)، تعرض واردات وقود بافتراضات معلنة
(V37)، غذاء WFP وطاقة Ember و**مياه فجوة معلنة بلا قيمة مختلقة** (V38)،
وتشغيل ILOSTAT مع **أجور مدخلة موسومة أو فجوة** (V39).

**حدود الترجمة EN بصدق:** واجهة الشاشات والجولة والمساعد والرسوم وأسماء السلاسل
والأقسام ومذكرة القرار (تتبع لغة الواجهة) مترجمة؛ نصوص الفجوات ووصف السلاسل التحذيري لها مقابل إنجليزي؛ حالات/مبررات الإضافات الـ58 ما زالت عربية المصدر جزئيًا (حالة إنجليزية عامة لبعضها) وتُوسم «Arabic source»
في الوضع الإنجليزي بدل ادعاء ترجمة كاملة.

## تشغيل محلي
```bash
python3 -m http.server 8000
# افتح http://localhost:8000
node tests/run-tests.js
node tests/dom-smoke.js
node tests/run-quality-audit.js
node tests/trackC-v88.js
node tests/run-trackd-audit.js
node tests/v901-regression.js
node tests/v91-regression.js
python3 python/economic_compass.py
python3 python/test_economic_compass.py
python3 tests/test_update_cycle.py
```
## نشر GitHub Pages
ادفع المستودع ثم فعّل Pages من GitHub Actions (الملف `.github/workflows/pages.yml` جاهز).
المسارات نسبية فتعمل تحت مسار فرعي باسم المستودع، و404 يحافظ على hash الشاشة.

**مختبرات V40–V49** (تفاصيلها في `V40-V49-CHANGELOG-AR.md`، ومرآة
Python لكل محرك): استدامة دين بمؤشرات موثقة ومسار افتراضي معلن ليس
DSA رسميًا (V40)، استثمار أجنبي موثق بلا تفصيل مختلق (V41)، مخاطر
جيوسياسية ومناخية بإشارات منفصلة ومناخ مدخل أو فجوة (V42)، منشئ
تقارير بالسحب والإفلات (V43)، تقرير تفاعلي دون اتصال بملف واحد صفر
مراجع خارجية (V44)، رسم PowerPoint أصلي قابل للتحرير (V45)، Excel
بصيغ حية وتعليمات Power Query (V46)، حزمة Power BI استيراد وتعليمات
بلا موصّل حي مدّعى (V47)، تصدير Parquet/SDMX/JSON بالمتصفح بحدود
معلنة (V48)، وتقرير ثنائي اللغة بأرقام متطابقة مفحوصة آليًا (V49).

**مختبرات V50–V59 المؤسسية المحلية** (تفاصيلها في
`V50-V59-CHANGELOG-AR.md`، ومرآة Python لكل محرك): QR يولّد محليًا
ببصمة SHA-256 هي **سلامة لا سلطة توقيع** (V50)، تقارير دورية بجدول
محلي **يُفحص عند فتح الصفحة فقط** (V51)، أرشيف تقارير بحث ومقارنة
(V52)، OpenAPI 3.1 ثابت **بلا خادم API حي** (V53)، مساحات عمل
(V54) وتعليقات مراجعة (V55) وسير اعتماد بسجل بصمات (V56) — كلها
محلية بهوية غير موثقة و«الاعتماد المحلي» ليس رسميًا — صحة محلية
بفحوص منفصلة بلا درجة مركبة (V57)، استرداد بتراجع أسي ونسخة
احتياطية محلية أو امتناع معلن (V58)، ومصادر بديلة بسلسلة معلنة
وامتناع عند المجهول/التعذر بلا استبدال صامت (V59).

**مختبرات V60–V64 التشغيل المحلي الصادق** (تفاصيلها في
`V60-V64-CHANGELOG-AR.md`، ومرآة Python لكل محرك): محاكاة حمل/ضغط
حسابية محلية بافتراضات معلنة **بلا خادم وصفر مستخدمين حقيقيين
مختبرين** (V60)، خطة تعافٍ من الكوارث بفحوص RPO/RTO منفصلة وحزمة
نسخ احتياطي محلية ببصمة SHA-256 **بلا تخزين خارجي مقدّم** (V61)،
PWA قابلة للتثبيت بعامل خدمة شبكة-أولًا وإشعارات محلية من صفحة
مفتوحة **بلا تطبيق أصلي ولا خادم دفع** (V62)، حزمة نشر داخلي
Docker/nginx في `deploy/` **ملفات مولدة لم تُنشر هنا** وTLS/المصادقة
مسؤولية المشغّل (V63)، وتدقيق جودة/أمن/خصوصية بأدلة معلنة وحزمة
اختبار مستقلة `tests/run-quality-audit.js` **بلا اختبار اختراق أو
شهادة** (V64).

**مختبرات V65–V70 القرارية الافتراضية** (تفاصيلها في
`V65-V70-CHANGELOG-AR.md`، ومرآة Python لكل محرك): مؤشر مركب /100
بأوزان معلنة و**امتناع تحت حد تغطية معلن** وحساسية خطوة واحدة
وحذف-مكوّن (V65)، تكلفة عدم تحرك 1/3/6 أشهر بتصعيد معلن ونطاق عدم
يقين **ليس فترة ثقة** (V66)، خريطة تعارض سياسات افتراضية **بلا فائز
أو توصية** (V67)، تقييم قرار مقابل أهداف بحالات
تجاوز/تحقق/إخفاق/مفقود منفصلة **بلا درجة مركبة** (V68)، ذاكرة
اقتصادية من الموجود المرخص والافتراضي الموسوم فقط **بلا تاريخ
مختلق** (V69)، وغرفة عمليات تجمع لوحات V65–V69 بفحوص منفصلة
للنقاش البشري **بلا توصية آلية أو بث حي** (V70).

## حدود صريحة
الوضع المتصل (FastAPI/أدوار خادمية/نشر مؤسسي) غير مفعّل هنا؛ GitHub Pages ثابت
فلا يُشغّل Python على الخادم — حزمة Python تُنزّل وتُشغّل محليًا.
محاكاة الحمل V60 حسابية محلية لا اختبار خادم، وPWA V62 ليست تطبيقًا أصليًا ولا دفعًا خلفيًا، وحزمة النشر الداخلي V63 ملفات لم تُنشر أو تُختبر على بنية مشغّل هنا، وتدقيق V64 أدلة معلنة لا شهادة. مؤشر V65 أوزانه ودرجاته معلنة/افتراضية ويمتنع تحت حد التغطية، وتكلفة التأجيل V66 افتراض تصعيد لا توقع، وتعادل/تعارض V67 بلا فائز، وذاكرة V69 موجود/موسوم فقط، وغرفة عمليات V70 لوحات نقاش بلا توصية آلية. DOCX/PPTX/XLSX تولّد محليًا (V45 رسم PPTX أصلي قابل للتحرير، V46 صيغ Excel
حية + Power Query)، وParquet بمجموعة فرعية دنيا معلنة قُرئت بـpyarrow أثناء
التطوير وSDMX-JSON بأسلوب SDMX غير موثق بسجل رسمي (V48)، وحزمة Power BI
ملفات استيراد وتعليمات فقط — ليست PBIX ولا موصّلًا حيًا (V47). 8 تعريفات P0 محجوبة بلا مالكين (مقترحات جاهزة للقرار موسومة UNAPPROVED في `P0-DEFINITIONS-UNAPPROVED-AR.md`). دورة التحديث في `tools/update_world_bank.py` قابلة للتشغيل الجاف على حمولات مسجلة، والتفعيل المجدول بيد مالك المستودع (`UPDATE-ACTIVATION-OWNER-AR.md`) — لا تحديث حي مدّعى. مدخلات الزائر محلية بالمتصفح فقط
وتُطهَّر عند البدء؛ لا تُرفع للخارج.

الاختبارات: محركات JS ‏843، شاشات DOM ‏289، تدقيق جودة مستقل 108،
دوال اختبار Python ‏35، مسار C ‏78، دورة تحديث مسجلة 4،
تدقيق مسار D ‏56، انحدار V90.1 ‏34، انحدار V91 ‏415، انحدار V101 ‏45 — كلها ناجحة على الشجرة ومن استخراج نظيف.

## English
Static interactive research demo of Economic Compass (Decision Compass Team):
12 sections, each with a chart beside its text (licensed series for S01–S07,
documented derived charts for S08–S12), 58 additions (12 computed examples,
7 programmed abstentions, 39 explanation/status only), 33 licensed series,
hypothetical labelled scenarios, zero approved forecasts, no
operational/government approval. V20–V29 research labs (see
`V20-V29-CHANGELOG-AR.md`, Python mirror per engine): availability-aware
nowcasting with abstention, declared-threshold early warning, stress
grid, digital twin, policy simulator, reverse solve, sourced local
assistant, auto EDA, trailing-MAD anomalies, exact-sum root-cause
decomposition — all research/hypothetical, zero approved forecasts.
V30–V39 research labs (see `V30-V39-CHANGELOG-AR.md`, Python mirror per
engine): local sourced GDELT news-volume intelligence with no invented
headlines/sentiment, exact linear ridge explanation (not SHAP), declared-
threshold model monitoring, snapshot-only sourced auto-research, peer
comparison with unit/period declared (Egypt absent from inflation, declared),
schematic governorate tile map with **no licensed boundaries** and no
official values in the snapshot, sector coverage/direction with no
composite score, declared-assumption fuel-import exposure, WFP food +
Ember energy with **water a declared gap**, and ILOSTAT employment with
**user-entered labelled wages or a declared gap**. V40–V49 labs (see `V40-V49-CHANGELOG-AR.md`, Python mirror per engine):
debt sustainability with sourced indicators and a declared hypothetical
path (not an official DSA), sourced FDI with no invented breakdown,
separate geopolitics/climate signals (climate user-entered or a declared
gap), drag-drop report builder, single-file offline interactive report
with zero external references, native editable PowerPoint chart, Excel
live formulas plus Power Query instructions, a Power BI import pack
(CSV/M/DAX/theme/instructions — **not PBIX, no live connector**),
browser Parquet (declared minimal subset, read back with pyarrow during
development)/SDMX-JSON (style only, not registry-validated)/JSON export,
and a bilingual report with machine-checked numeric parity.
V50–V59 local institutional labs (see `V50-V59-CHANGELOG-AR.md`, Python
mirror per engine): locally generated QR with a SHA-256 **integrity
fingerprint, not signature authority** (V50), periodic reports on a
local schedule **checked only when the page is open** (V51), searchable
comparable report archive (V52), static OpenAPI 3.1 with **no live API
server** (V53), local workspaces (V54), review comments (V55) and a
hash-chained approval workflow (V56) — all local with unverified
identity, local approval is not official — separate local health checks
with no composite score (V57), exponential-backoff recovery with local
backup or declared abstention (V58), and declared fallback source
chains abstaining on unknown/unavailable with no silent substitution
(V59).
V60-V64 honest local-operations labs (see `V60-V64-CHANGELOG-AR.md`,
Python mirror per engine): local arithmetic load/stress simulation
with declared assumptions, **no server and zero real users tested**
(V60); disaster-recovery plan with separate RPO/RTO checks and a
SHA-256-fingerprinted local backup bundle, **no offsite storage
provided** (V61); installable PWA with a network-first service worker
and local notifications from an open page, **no native app and no
push server** (V62); Docker/nginx on-premise package in `deploy/`,
**generated files not deployed here**, TLS/authentication the
operator's responsibility (V63); and a declared-evidence
quality/security/privacy audit with an independent suite
(`tests/run-quality-audit.js`), **no penetration test or
certification** (V64).
V65-V70 hypothetical decision labs (see `V65-V70-CHANGELOG-AR.md`,
Python mirror per engine): composite index /100 with declared weights,
**abstention below a declared coverage minimum**, one-step and
leave-one-out sensitivity (V65); cost of inaction over 1/3/6 months
with declared escalation and an uncertainty band that is **not a
confidence interval** (V66); hypothetical policy-conflict map with
**no winner or recommendation** (V67); decision evaluation vs targets
with separate exceeded/met/missed/missing statuses and **no composite
score** (V68); economic memory from existing licensed and labelled
hypothetical entries only, **no invented history** (V69); and an
operations room aggregating V65-V69 panels with separate checks for
human discussion, **no automated recommendation or live feed** (V70).
Egyptian visual identity throughout:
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
labelled as such in English mode. Run locally: `python3 -m http.server 8000`
then open http://localhost:8000. Tests: `node tests/run-tests.js`,
`node tests/dom-smoke.js`, `node tests/run-quality-audit.js`,
`node tests/trackC-v88.js`, `node tests/run-trackd-audit.js`,
`node tests/v901-regression.js`, `node tests/v91-regression.js`, `python3 python/test_economic_compass.py`,
`python3 tests/test_update_cycle.py`.
V89 (unpublished in this package): calendar future targets Jan/Feb/Mar 2027
from the 2026-12-21 issue date, December a labelled current-month nowcast,
past September never shown as next, one unified source for screens/reports/
registry, actual point-model name with rejected model separate, compact
4-card homepage with nothing deleted, per-market/target evaluation, USD
82-day staleness warning, 12-entry central registry. V90: daily-USD/local-
gram licence checks staying blocked without documented permission (draft
requests ready, unsent), UX fixes (Arabic model name, percentage basis,
stale-snapshot strip, gold note, non-crashing abstention), activation
preflight and click-by-click owner steps, update-tool hardening.
V91: selected target month reaches the report pack, executive report, memo and every download format behind a parity gate covering target/model/issue date; unified dates (issue 2026-12-21, data-file assembly 2026-12-23 explained as preparation only); simplified cards with folded advanced details; honest multivariate evaluation with no candidate. Zero approved forecasts.
V90.1: report-pack 7 download buttons fixed with a testable parity gate,
pack CSV carries gap/residual and 9.999 tamper is refused, no
future-availability leakage (999@2030 changes nothing), band factors from
the displayed January range (Brent 11.962%), Arabic model names, Cairo-date
snapshot banner on more screens, abstention without crashes, PR tests split
read-only from Pages deploy, update tool refuses mass deletion/symlinks/
malformed payloads. Zero approved forecasts throughout.
V87.2 merged Track A+B review fixes — 12 defects: unified 16 core screens in simple/executive with live count, bottom nav and search core-only outside pro mode, stale gold-gap text removed (only local gold gram 24/21/18 and USD/EGP blocked), English jury answers and translated market labels, engine cache content fingerprint, Brent reference band 87.50-103.10 from M0 errors with rejected Ridge 77.71 disclosed, MAE/M0 (relMae) label, V85 hybrid results table, V86 registry dedupe/frozen copies/persisted:false, asOf scoring without future-revision leakage, Python V84-V86 engine parity with JS, README counters from actual tests; zero approved forecasts. V87 strategic refocus V82-V87: six sections, four-market cards first, licensed Brent/gold/LNG engines horizons 1/3/6/12 with labelled research/reference states, USD/EGP licence-blocked abstention, frozen hybrid adoption, immutable forecast registry, VERIFIED WITH LIMITATIONS, zero approved forecasts. V81.8 explorer table container-query + inline critical CSS (cascade-proof vs stale stylesheet/zoom); V81.6 explorer-card breakpoint derived from the real layout (820 table + 264 sidebar + 64 padding = 1148px, was 760px), so the table never scrolls sideways or hides the Open column on laptops/tablets. Zero approved forecasts. V81.5 explorer-table root fix: fixed column shares so source/licence cannot starve the series name, Open button never wraps vertically, labelled card per series on narrow screens with no horizontal crush. V81.4 search-contrast/explorer-table fixes: global-search results no longer inherit ivory header colour on a white card in light mode, search placeholder is dark on white in both themes (was 1.73:1 in dark), explorer table scrolls inside its wrap at 680px min-width with thead/scope and a visible dark-mode Open button. Zero approved forecasts. V81.3 live-trial defect fixes, no new features: decision-room question saved with its scenario fingerprint (no stale question over new calculations in screen/memo/report), Arabized extraction/gap messages and UI unit/source/status labels, internal version tags pro-mode only, unified research-estimate board inside the forecast screen (Dubai 92.15, Japan LNG 16.83 for Dec 2026 with model/accuracy/interval/issue date/non-approval reason; direct gold and USD/EGP abstain), availability-dated nowcast backtest origin matching Python, licensed gold/USD-EGP candidates registered without ingestion or values, workflow_run redeploy of main after scheduled update with fail-closed identity/value validation — scheduled update prepared, not active, blocked by workflows permission; citizen simplification not implemented. V81.1 mandatory review fixes: decision-room memo no longer crashes, one unified scenario (3.044/1.044/7.164/5.164/2.000), hybrid future-revision leakage closed (107 vs 999@2030), real 7-sheet Excel and 6-slide PowerPoint, Arabic question extraction with confirmation, seven doors as primary navigation, scheduled update blocked by workflows permission. V75-V80 closed review gaps (documented update, 264/licence ledger, honest sections/additions, seven doors, executive report, decision room, independent acceptance). V81 comprehensive data/code audit fixes: honest counters (12,136 ok + 3 quarantined; GDELT 6,086 rows / 5,932 zeros), empty/mass-deletion update refusal with two-stage approval, no false 7-sheet/6-slide claim, single-source decision-room memo, no hardcoded acceptance passes, invalid-delay abstention, JS/Python parity, true chart endpoints with leader lines, real nginx 404. Citizen simplification is NOT implemented/published in V81. Zero approved forecasts; VERIFIED WITH LIMITATIONS.

V88 merged (unpublished in
this package): Track A licensed USD/EGP monthly IMF 50.3017@2026-08
(IMF terms; annual WDI CC BY labelled fallback), theoretical gold gram
24/21/18 (premium blocked), Egypt monetary IMF (CPI 12.704%, reserves
ex-gold, stale policy/T-bill labelled); Track B real-library
SARIMA/SARIMAX/VAR/ARDL/XGBoost/LightGBM/CatBoost/RandomForest/
quantile/GARCH offline with labelled bit-parity approximations in
browser/Python, LSTM/GRU not run, no model beat M0 at all horizons;
Track C critical screen-crash fix, homepage dashed forecast+band,
top-3 factors, what-changed, Egypt impact, time machine, why-changed,
risk index 49.223 at 100% component coverage, early warning, bound
assistant, report pack — five markets incl. monthly USD/EGP and
theoretical gram with source/licence/staleness; Track D tested update
tool, Pages allowlist staging, localhost Docker, CSP/headers, P0 and
activation docs. Daily CBE, jeweller premium, Egypt gas cost, 264
detail, scheduled activation, P0 approval/owners, real
device/screen-reader/Office/users, independent security review and
government data/approval remain blocked. Zero approved forecasts,
hybrid adoption frozen. Tests: JS engines 843, DOM screens 289,
independent quality audit 108, Python test functions 35,
Track C 78, recorded update cycle 4, Track D audit 56,
V90.1 regression 34, V91 regression 415, V101 regression 45 — all passing on the tree and from a clean ZIP extract.
