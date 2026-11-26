# سجل التغطية

**التاريخ:** 26 نوفمبر 2026 · **الأداة:** Playwright (متصفح على سطح المكتب بعرض 390×844 و1440×900، وليس هاتفاً حقيقياً)

**الحالات:** تمت = Reviewed · جزئية = Partially reviewed · محجوبة = Blocked · لم تُختبر = Untested

**الخلاصة:** لا يوجد موقع مغطى بالكامل. ظهور رابط في خريطة الموقع لا يعني أنه فُحص.

**البند التالي غير المنجز ◄** مراجعة صور شاشات التصميم المفاهيمي في ملف Orarito.

مسارات الأدلة نسبية إلى `evidence/`.

---

## 1. Vogue
**الجرد:** خريطة الموقع 60 مدخلاً (شهرية وغيرها) `sitemaps/vogue.xml`. القائمة العلوية 1440: Fashion, Runway, Shopping, Beauty, Culture, Living, Vogue Business, Weddings. قسم Beauty: View all, Celebrity Beauty, Hair, Makeup, Nails, Wellness, Skin. التذييل: Shopping, Magazine, Gift Guides، السياسات، Accessibility, Masthead, Site Map، النسخ الدولية.

| الرابط | العرض | ما اختُبر | الدليل | الحالة |
|---|---|---|---|---|
| https://www.vogue.com/beauty | 390, 1440 | قراءة كاملة؛ كاروسيل Beauty Board على 390: الشرائح 1–9 | `shots/vogue-beauty-390-full.jpg`, `-1440-full.jpg`, `vogue-beautyboard-slide1…9.png` | جزئية: روابط قوائم التسوق لم تُفتح |
| https://www.vogue.com/article/what-dysons-first-toothbrush-says-about-oral-cares-beauty-era | 390, 1440 | المقال كاملاً وترتيبه وخطوطه | `shots/vogue-dyson-*`, `text/vogue-dyson-*.json` | تمت (النص والتخطيط)؛ الروابط الخارجية لم تُفتح |
| https://www.vogue.com/article/i-tried-tongue-scraping-for-30-days | 390 | قراءة المقال | `shots/vogue-tongue-30days-390.jpg` | تمت على 390 |
| مقال معجون أسنان (Margaux Anbouba، 11 ديسمبر 2025) | 390 | فتح؛ الرابط الدقيق لم يُسجل | `shots/vogue-toothpaste-390.jpg` | جزئية |
| بحث "toothbrush" (134 قصة) | 390 | النتائج الأولى | `shots/vogue-search-teeth-390.jpg` | جزئية |
| https://www.vogue.com/article/best-sunscreen-for-mature-skin | 390 | فتح (حوّل إلى دليل مشابه) | `shots/vogue-shopping-390.jpg` | جزئية |
| القائمة العلوية | 1440 | قراءة الروابط | `shots/vogue-1440-nav.png` | جزئية |
| قائمة الموبايل | 390 | فتح، وتوسيع Beauty | `shots/vogue-390-menu-open.png`, `vogue-390-submenu.png` | تمت (بقية الأقسام الفرعية لم تُوسّع) |
| بقية الأقسام، الفيديو، الاشتراك، النسخ الدولية | — | — | — | لم تُختبر (خارج نطاق العناية بالفم أو تحتاج حساباً) |

## 2. YesStyle / YesStylist
**الجرد:** خريطة 11 مدخلاً `sitemaps/yesstyle.xml`. المدونة: Beauty, Trending, YesStyle Exclusive, Reviews, Fashion, Shop. تصنيفات: Routines, Ingredient Focus, Beauty Lab, K-Dupes, Editor's Picks, Beauty Awards. المتجر 1440: Beauty, Health, Fashion, Lifestyle, Pets, Sale, Blog.

| الرابط | العرض | ما اختُبر | الدليل | الحالة |
|---|---|---|---|---|
| https://www.yesstyle.com/blog/2026-10-22/how-to-build-your-korean-perfect-skin-care-routine/ | 390, 1440 | كاملاً | `shots/yesstyle-routine-*`, `yes-routine-390-sheet1/2.jpg` | تمت |
| الكاروسيلات العشرة (30 شريحة) | 390 | كل شريحة | `shots/yes-car1…10-slide*.png` | تمت |
| رابط منتج ← إغلاق التبويب | 390 | موضع التمرير بعد العودة | ملاحظة أثناء الجلسة | تمت (منتج واحد) |
| صفحة منتج COSRX | 390, 1440 | السعر، الشحن، المحتوى | `shots/yes-product-390*`, `-1440*` | جزئية |
| قائمة المدونة | 390 | فتح | `shots/yesstylist-390-menu.png` | تمت |
| تنقل المدونة | 1440 | الروابط | `shots/yesstylist-1440-nav.png` | جزئية |
| /blog/category/beauty/routines/ و /trending/ingredient-focus/ | 390 | أول القائمة | `shots/yes-blog-*` | جزئية |
| https://www.yesstyle.com/ | 390 | تحويل إلى العربية بالدينار | `shots/yes-home-390.jpg` | جزئية |
| الحساب، السلة، الدفع، بقية المتجر | — | — | — | لم تُختبر (تحتاج تسجيلاً أو شراء) |

## 3. Allure
**الجرد:** خريطة 60 مدخلاً و182 للحزم `sitemaps/allure*.xml`. الرأس: Skin, Makeup, Hair, Nails, Shopping, Wellness, Beauty Box، العروض والجوائز. التذييل: Contact, Careers, السياسات, Site Map, Accessibility.

| الرابط | العرض | ما اختُبر | الدليل | الحالة |
|---|---|---|---|---|
| https://www.allure.com/ | 390, 1440 | الأقسام والتنقل | `shots/allure-home-390.jpg`, `allure-1440-nav.png` | جزئية |
| /review/euthymol-purple-whitening-toothpaste-review-2026 | 390, 1440 | كاملاً | `shots/allure-review-*` | تمت |
| /review/davids-hydroxi-whitening-enamel-health-peppermint-toothpaste-review | 390 | قراءة | `shots/allure-davids-review-390.jpg` | تمت على 390 |
| /story/best-of-beauty-body-product-winners-2025 | 1440, 390 | 1440 قراءة؛ 390 أول 4 شاشات و6 شاشات من قسم العناية بالفم | `shots/allure-guide-1440-full.jpg`, `allure-guide-390-screen*.png`, `allure-guide-390-oral1…6.png` | جزئية: وسط الصفحة وآخرها لم يُفحصا على 390؛ آراء المجرّبين المطوية لم تُفتح |
| /story/best-water-flossers | 390 | النص | `shots/allure-water-flossers-390.jpg` | تمت على 390 |
| /story/best-at-home-teeth-whitening-kit | 390 | النص (عينة أقسام) | `shots/allure-whitening-kits-390.jpg` | جزئية |
| /gallery/best-electric-toothbrush | 390 | القائمة والخبراء وأول المنتجات | `shots/allure-gallery-brush-390.jpg` | جزئية |
| /story/dyson-camerajet-electric-toothbrush-dentists-weigh-in | 390 | كاملاً | `shots/allure-dyson-dentists-390.jpg` | تمت على 390 |
| /story/dyson-toothbrush-issues-glitch | 390 | كاملاً | `shots/allure-dyson-glitch-390.jpg` | تمت على 390 |
| /reviews-process | 390 | الأقسام المتعلقة بالاختبار والثقة والعمولة | `shots/allure-method-390.jpg` | جزئية |
| بحث "electric toothbrush" (863) و"toothpaste" | 390 | النتائج الأولى | `shots/allure-search-*` | جزئية |
| قائمة الموبايل | 390 | فتح؛ لمس Skin ينقل إلى صفحة القسم `/skin-care` | `shots/allure-390-menu-open.png`, `allure-390-submenu.png` | تمت للمستوى الأول |
| الصندوق الشهري، البودكاست، الفيديو | — | — | — | لم تُختبر |

## 4. Paula's Choice
**الجرد:** خريطة مدخلان `sitemaps/paula.xml`. القاموس: 26,030 مدخلاً. فلاتر: الحرف، التقييم (Best 833, Good 1185, Average 256, Bad 60, Worst 225)، الفائدة، الفئة.

| الرابط / الفعل | العرض | الدليل | الحالة |
|---|---|---|---|
| https://www.paulaschoice.com/ingredient-dictionary | 390, 1440 | `shots/paula-390-dict-*`, `paula-dict-390-top.png` | جزئية (عينة) |
| بحث fluoride | 390, 1440 | `shots/paula-*-fluoride-*` | تمت |
| بحث flouride، hydroxyapatite، potassium nitrate، sensitive، sensitivity، «فلورايد» | 390 | `shots/paula-390-*` | تمت |
| بحث sensitive teeth | 390, 1440 | `shots/paula-*-sensitive-teeth-*` | تمت |
| صفحات sodium-fluoride, hyaluronic-acid, potassium-nitrate, xylitol (`…/ingredient-dictionary/ingredient-<name>.html`) | 390 | `shots/paula-ingredient-*` | تمت على 390 |
| فلتر التقييم Best: الاختيار ثم "Show 833 Results" ثم إعادة التحميل | 390 | `shots/paula-390-filters.png`, `paula-390-filter-rating-picked.png`, `paula-390-filter-applied.png` | تمت لفلتر التقييم. محاولاتي السابقة فشلت بسبب الأداة (كانت تبحث عن زر Apply) |
| قائمة الموبايل | 390 | `shots/paula-390-menu.png` | جزئية |
| شرح التقييم (أيقونة المعلومات) | 390 | `shots/paula-390-rating-info.png` | تمت (لم يُفتح "Meet the Experts") |
| https://www.paulaschoice.com/skin-type-quiz: مساران حتى النتيجة | 390 | `shots/paula-quiz-A-step*.png`, `paula-quiz-B-step*.png` | تمت (مساران من عدة؛ لم يُضف شيء للسلة) |
| «Tap into expert guidance»: المساعد الذكي، محلل البشرة، الحجز | 390 | `shots/paula-390-guidance.png` | لم تُختبر (قد تطلب صورة أو بيانات) |
| المتجر، الحساب، السلة | — | — | لم تُختبر |

## 5. Cleveland Clinic
**الجرد:** خرائط `sitemaps/cc-my.xml` (2) و`cc-health.xml` (3). قائمة my.: Find a Provider, Locations, Services, Patients, Health Library, Appointments. قائمة health.: Health Essentials, Health Library, Find a Provider, Appointment, News, Careers, Contact.

| الرابط | العرض | ما اختُبر | الدليل | الحالة |
|---|---|---|---|---|
| https://health.clevelandclinic.org/health-conditions/oral-health | 390, 1440 | الصفحة 1 والانتقال إلى 2 من 10 | `shots/cc-hub-*` | جزئية |
| https://my.clevelandclinic.org/health/diseases/21482-gum-periodontal-disease | 390, 1440 | كاملاً، فتح المصادر | `shots/cc-gum-*`, `cc-sources-390.png` | تمت (الفيديو لم يُشاهد) |
| https://health.clevelandclinic.org/oral-health-body-connection | 390, 1440 | كاملاً | `shots/cc-body-*` | تمت |
| بحث "my gums bleed when I brush" (33) | 390 | الكتابة، النتائج، الرجوع | `shots/cc-search-*390*` | تمت |
| البحث نفسه | 1440 | الكتابة وأول النتائج | `shots/cc-search-1440-top.png`, `cc-search-results-1440.png` | جزئية: الفرز والفئات لم تُجرّب |
| https://my.clevelandclinic.org/health/symptoms/24908-bleeding-gums | 390, 1440 | القراءة | `shots/cc-bleeding-*` | تمت |
| https://my.clevelandclinic.org/about/website/editorial-policy | 390 | بداية الصفحة | `shots/cc-editorial-link-390.png` | جزئية |
| القوائم | 390 | فتح | `shots/cchealth-390-menu.png`, `ccdiseases-390-menu.png` | تمت |
| المواعيد، MyChart، الأطباء | — | — | — | لم تُختبر (خدمات مرضى) |

**روابط خمّنتها وأعطت 404** (ليست عيباً في المواقع): Paula `/ingredient-fluoride.html` و`/how-we-rate-ingredients`، Cleveland `/health/articles/editorial-policy` و`/health/diseases/gingivitis` و`/health-conditions/oral-health/2`، Allure `/story/best-electric-toothbrush` و`/story/allure-reviews-process-and-methodology`.

## 6. SAMA
**الجرد:** 27 صفحة و32 مقالاً `sitemaps/sama-*.txt`.

| الرابط (https://www.samaoralhealth.com/…) | العرض | الدليل | الحالة |
|---|---|---|---|
| `/` | 390, 1440 | `shots/sama-home-*`, `text/sama-home-*.json` | تمت (مع تحليلك السابق والتسجيلات) |
| `about-sama/` `membership-plans/` `invisalign/` `dental-veneers/` `periodontal-treatments/` `precision-diagnostics/` `laser-dentistry/` `facial-aesthetics/` `insurance-and-financing/` `blog/` `blog/why-healthy-gums-matter/` `contact-us/` | 390, 1440 | `shots/sama-<name>-*-full.jpg`, `text/sama-<name>-*.json` | جزئية: لقطات وقياس خطوط وألوان؛ ترتيب الأقسام روجع على 390؛ وعلى 1440 روجعت 6 صفحات بصورة مصغرة (`shots/sama-pages-1440-sheet.jpg`) |
| قائمة الموبايل | 390 | `shots/sama-390-menu.png`, `sama-recordings/trans-menu-open.jpg` | تمت |
| تنقل سطح المكتب والقوائم المنسدلة About وServices | 1440 | `shots/sama-1440-nav.png`, `sama-1440-dropdown-*.png` | تمت |
| مراجعة تخطيط بقية الصفحات الملتقطة | 390 | `shots/sama-interiors-390-sheet.jpg` | تمت بالعين على مستوى ترتيب الأقسام؛ فيديوهات الآراء ظهرت سوداء ولم تُشاهد |
| تقليل الحركة (محاكاة) | 390 | `shots/sama-home-390-rm-*.png` | تمت للرئيسية |
| الـ14 صفحة والـ31 مقالاً الباقية | — | — | لم تُختبر (عينة بحسب نوع القالب) |
| النماذج والحجز | — | — | لم تُرسل أي بيانات |

### تسجيلاتك (884×1920)
راجعت إطاراً كل 3 ثوانٍ، وإطارات متقاربة عند انتقالين. **لم أشاهدها متصلة بالصوت.**

| التسجيل | المدة | ما يظهر وتوقيته | الدليل |
|---|---|---|---|
| 3 | 30.8ث | 0:00 نافذة تسجيل، 0:03 افتتاح داكن، 0:06–0:27 الخدمات والفلسفة، ≈0:18 الشريط السفلي | `sama-recordings/rec3-sheet01.jpg` |
| 4 | 30.05ث | 0:15 لافتة التجميل، 0:21–0:27 الطي | `rec4-sheet01.jpg` |
| 5 | 30.5ث | 0:12 اقتباس صحفي، 0:15 طب الأسنان العام، 0:27 صورة الأشعة | `rec5-sheet01.jpg` |
| 6 | 30.5ث | 0:12–0:21 المقارنة، 0:24 Invisalign | `rec6-sheet01.jpg` |
| 7 | 36.9ث | 0:06 السيرة، 0:15–0:30 شرائح التجربة | `rec7-sheet01.jpg` |
| 8 | 65.7ث | 0:12 الآراء، 0:33 النموذج، 0:45 الورقة، ≈0:53 فتح القائمة، 1:03 إغلاقها | `rec8-sheet01.jpg`, `trans-menu-open.jpg` |

إغلاق القائمة (1:03): بين إطارين متتاليين، أي أقل من نحو 0.15ث (`sama-recordings/trans-menu-close.jpg`).

## 7. Mouth Loob
تفاصيله في [تقرير المقارنة](mouthloob-vs-yesstyle-comparison-ar.md).

## 8. تحقق التوفر في الكويت وحالة Dyson
| الرابط | الدليل | الحالة |
|---|---|---|
| Lulu، Oral-B iO2: ‏23.990 د.ك | `shots/kw-lulu-io2-390-top.png` | تمت (لم تُجرّب السلة أو التوصيل) |
| Xcite، Sonicare 1100 HX3901/03: ‏6.900 د.ك | `shots/kw-xcite-1100-390.jpg` | تمت (لم تُجرّب السلة) |
| Blink، Sonicare 4300 | `shots/kw-blink-4300-390.jpg` | جزئية: السعر والتوفر غير واضحين؛ لم يُستعمل |
| Taw9eel، iO3 | `shots/kw-taw9eel-io3-390.jpg` | محجوبة: 404؛ لم يُستعمل |
| صفحة Dyson CameraJet (متجر الولايات المتحدة) | `shots/dyson-product-390.jpg` | تمت |
| خبر DentistryIQ | `shots/dyson-news-dentistryiq-390.jpg` | تمت |
| [Inc](https://www.inc.com/moses-jeanfrancois/dyson-500-dollar-toothbrush-6-years-to-develop-quietly-disappeared-from-stores-within-weeks/91412598)، [Smart Home Assistant](https://smarthomeassistant.co.uk/articles/home-automation/dyson-camerajet-toothbrush-sales-suspended) | نتائج بحث | جزئية |

## 9. لم يُنجز من المطلوب
- جرد كامل لكل أقسام المواقع؛ الجرد هنا للتنقل والأقسام المتصلة بالدراسة.
- الاختبارات: أُكمل اختبار Paula بمسارين. لم أجد رابط اختبار في الصفحات الرئيسية المفحوصة لـ YesStylist وAllure وVogue Beauty وCleveland Health Essentials.
- القوائم والتذييلات لم تُختبر رابطاً رابطاً.
- Paula وCleveland وSAMA: لا اختبار على هاتف حقيقي أو قارئ شاشة.
- صور شاشات التصميم المفاهيمي في ملف Orarito لم تُراجع.
