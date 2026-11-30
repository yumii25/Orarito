import type { L } from "@/lib/i18n";

// Guide (brief §3.5, §3.5b). Products are SAMPLE records from the first-pass
// Kuwait research (2026-11-25). Every price/availability must be re-verified;
// records older than 60 days show "check price at store".
export type Category = { slug: string; name: L; does: L; who: L; cannotReplace: L; step?: string };

export const categories: Category[] = [
  { slug: "manual-brushes", name: { en: "Manual brushes", ar: "الفرش العادية" }, does: { en: "Clean every surface when used with good technique.", ar: "تنظّف كل الأسطح مع التقنية الصحيحة." }, who: { en: "Anyone. Choose soft bristles.", ar: "للجميع. اختاري الشعيرات الناعمة." }, cannotReplace: { en: "Cleaning between the teeth.", ar: "التنظيف بين الأسنان." }, step: "brushing-technique" },
  { slug: "electric-brushes", name: { en: "Electric brushes", ar: "الفرش الكهربائية" }, does: { en: "Move the bristles for you; many add a timer and pressure sensor.", ar: "تحرّك الشعيرات عنكِ، وكثير منها فيه مؤقّت وحسّاس ضغط." }, who: { en: "Anyone; helpful if you tend to brush too hard or too fast.", ar: "للجميع، ومفيدة إن كنتِ تضغطين بقوة أو تستعجلين." }, cannotReplace: { en: "Cleaning between the teeth.", ar: "التنظيف بين الأسنان." }, step: "brushing-technique" },
  { slug: "replacement-heads", name: { en: "Replacement heads", ar: "رؤوس الفرش" }, does: { en: "Keep an electric brush working as designed.", ar: "تحافظ على عمل الفرشاة الكهربائية كما صُمّمت." }, who: { en: "Every electric-brush user, every 3–4 months.", ar: "كل مستخدمي الفرش الكهربائية، كل ٣–٤ أشهر." }, cannotReplace: { en: "—", ar: "—" }, step: "replace-brush-head" },
  { slug: "floss", name: { en: "Floss and floss picks", ar: "الخيط وعيدان الخيط" }, does: { en: "Clean the contact point between tight teeth.", ar: "ينظّف نقطة التلامس بين الأسنان المتقاربة." }, who: { en: "Tight contacts; anyone without large gaps.", ar: "للأسنان المتقاربة، ولمن ليس لديها فراغات كبيرة." }, cannotReplace: { en: "Brushing.", ar: "التفريش." }, step: "between-the-teeth" },
  { slug: "interdental-brushes", name: { en: "Interdental brushes", ar: "فرش ما بين الأسنان" }, does: { en: "Clean wider spaces, around braces, bridges and implants.", ar: "تنظّف الفراغات الأوسع وحول التقويم والجسور والزرعات." }, who: { en: "Spaces between teeth, braces, gum recession. Size matters.", ar: "للفراغات بين الأسنان والتقويم وانحسار اللثة. المقاس مهم." }, cannotReplace: { en: "Brushing.", ar: "التفريش." }, step: "between-the-teeth" },
  { slug: "water-flossers", name: { en: "Water flossers", ar: "أجهزة الخيط المائي" }, does: { en: "Flush between teeth and around appliances with a water jet.", ar: "تغسل ما بين الأسنان وحول الأجهزة بتيار ماء." }, who: { en: "Braces, implants, or if floss is hard to use.", ar: "للتقويم والزرعات، أو إن كان الخيط صعبًا عليكِ." }, cannotReplace: { en: "Brushing.", ar: "التفريش." }, step: "between-the-teeth" },
  { slug: "tongue-cleaners", name: { en: "Tongue cleaners", ar: "منظّفات اللسان" }, does: { en: "Remove coating from the tongue's surface.", ar: "تزيل الطبقة عن سطح اللسان." }, who: { en: "Anyone who wants a fresher-feeling mouth.", ar: "لمن تريد إحساسًا أكثر انتعاشًا." }, cannotReplace: { en: "Brushing and cleaning between teeth.", ar: "التفريش والتنظيف بين الأسنان." }, step: "tongue" },
  { slug: "toothpaste", name: { en: "Toothpaste", ar: "معجون الأسنان" }, does: { en: "Explained by ingredient, not ranked by brand.", ar: "نشرحه حسب المكوّن، لا نرتّبه حسب العلامة." }, who: { en: "Everyone; fluoride is the reference for cavity protection.", ar: "للجميع، والفلورايد هو المرجع للوقاية من التسوّس." }, cannotReplace: { en: "Technique.", ar: "التقنية." }, step: "spit-dont-rinse" },
  { slug: "mouthwash", name: { en: "Mouthwash", ar: "غسول الفم" }, does: { en: "Extra support for a specific need. Read the mouthwash guide.", ar: "دعم إضافي لحاجة محددة. اقرئي دليل غسول الفم." }, who: { en: "Depends on the type.", ar: "يعتمد على النوع." }, cannotReplace: { en: "Brushing and cleaning between teeth.", ar: "التفريش والتنظيف بين الأسنان." } },
  { slug: "braces-aligners", name: { en: "Braces & aligners care", ar: "العناية بالتقويم والشفافات" }, does: { en: "Tools for cleaning around brackets and caring for trays.", ar: "أدوات للتنظيف حول الحاصرات والعناية بالقوالب." }, who: { en: "Anyone in orthodontic treatment.", ar: "لكل من في علاج تقويمي." }, cannotReplace: { en: "Your orthodontist's instructions.", ar: "تعليمات طبيب التقويم." } },
  { slug: "dry-mouth", name: { en: "Dry mouth products", ar: "منتجات جفاف الفم" }, does: { en: "Moisturise and soothe a dry mouth.", ar: "ترطّب الفم الجاف وتلطّفه." }, who: { en: "Dry mouth from medicines, including GLP-1, or other causes.", ar: "لجفاف الفم بسبب الأدوية، ومنها GLP-1، أو غيرها." }, cannotReplace: { en: "Finding the cause with your doctor.", ar: "معرفة السبب مع طبيبك." } },
  { slug: "tool-hygiene", name: { en: "Tool hygiene", ar: "نظافة الأدوات" }, does: { en: "[PLACEHOLDER: research pending]", ar: "[نص مؤقت: البحث قيد الإنجاز]" }, who: { en: "[PLACEHOLDER]", ar: "[نص مؤقت]" }, cannotReplace: { en: "—", ar: "—" } },
];

export type Product = {
  id: string; category: string; brand: string; name: string;
  specs: { label: L; value: L }[];
  heads?: string; // compatibility family
  offers: { store: string; priceKWD: number | null; url: string; verifiedAt: string; stock: string }[];
  commission: boolean; sample: true;
};

const d = "2026-11-25";
const v = (en: string, ar = en): L => ({ en, ar });
const VERIFY = v("[VERIFY]", "[للتحقق]");
const motion = { label: v("Head motion", "حركة الرأس") };
const sensor = { label: v("Pressure sensor", "حسّاس الضغط") };

export const products: Product[] = [
  // Marvis (founder, 25 Nov: a key brand; add only variants with a real use, not flavour-only ones).
  // Sources: Kuwait research CSV + web listings checked 2026-11-25 (Pinoy Hyper, Moon Kuwait, Spinneys, Superdrug).
  // Fluoride ppm: listings and reviews conflict (1000–1450 ppm) → [VERIFY] on the tube. Ratings not yet recorded.
  { id: "marvis-sensitive-gums", category: "toothpaste", brand: "Marvis", name: "Sensitive Gums Gentle Mint 75 ml",
    specs: [
      { label: v("Purpose", "الغرض"), value: v("Sensitive gums (per brand listings)", "اللثة الحساسة (حسب قوائم العلامة)") },
      { label: v("Key ingredients", "المكوّنات الأساسية"), value: v("Fluoride + hyaluronic acid (per listings) [VERIFY on the tube]", "فلورايد + حمض الهيالورونيك (حسب القوائم) [للتحقق من العبوة]") },
      { label: v("Fluoride (ppm)", "الفلورايد (جزء في المليون)"), value: VERIFY },
      { label: v("Sensitive TEETH?", "للأسنان الحساسة؟"), value: v("No desensitising agent such as potassium nitrate is listed: it is for gums, not tooth sensitivity [VERIFY]", "لا يُذكر فيه مكوّن مضاد لحساسية الأسنان مثل نترات البوتاسيوم: هو للثة، لا لحساسية الأسنان [للتحقق]") },
    ],
    offers: [
      { store: "Pinoy Hyper", priceKWD: 2.49, url: "https://pinoyhyper.com/products/marvis-toothpaste-sensitive-gums-gentle-mint-75ml", verifiedAt: d, stock: "Listed (search result)" },
      { store: "Moon Kuwait", priceKWD: null, url: "https://moonkuwait.com/en/products/marvis-toothpaste-sensitive-gums-gentle-mint-75ml", verifiedAt: d, stock: "Listed (search result)" },
    ], commission: false, sample: true },
  { id: "marvis-whitening-mint", category: "toothpaste", brand: "Marvis", name: "Whitening Mint 85 ml",
    specs: [
      { label: v("Purpose", "الغرض"), value: v("Surface stains (per brand listings)", "البقع السطحية (حسب قوائم العلامة)") },
      { label: v("Key ingredients", "المكوّنات الأساسية"), value: v("Silica abrasives + fluoride + xylitol (per listings) [VERIFY]", "مواد تلميع سيليكا + فلورايد + زيليتول (حسب القوائم) [للتحقق]") },
      { label: v("Fluoride (ppm)", "الفلورايد (جزء في المليون)"), value: VERIFY },
    ],
    offers: [{ store: "Pinoy Hyper", priceKWD: 2.49, url: "https://pinoyhyper.com/products/marvis-toothpaste-brightening-mint-85ml", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "oralb-io2", category: "electric-brushes", brand: "Oral-B", name: "iO2", heads: "oralb-io",
    specs: [{ ...motion, value: v("Oscillating-rotating (round head)", "دائرية متذبذبة (رأس دائري)") }, { ...sensor, value: VERIFY }, { label: v("Modes", "الأوضاع"), value: v("3 (per listing)", "٣ (حسب القائمة)") }],
    offers: [{ store: "Lulu Hypermarket KW", priceKWD: 23.99, url: "https://gcc.luluhypermarket.com/en-kw/oral-b-io2-rechargeable-electric-toothbrush-ios2-1d9-0/p/2566639/", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "sonicare-2100", category: "electric-brushes", brand: "Philips Sonicare", name: "2100 Series (HX3651/12)", heads: "sonicare-clickon",
    specs: [{ ...motion, value: v("Sonic (side-to-side)", "سونيك (جانبية)") }, { ...sensor, value: VERIFY }, { label: v("Modes", "الأوضاع"), value: VERIFY }],
    offers: [{ store: "Lulu Hypermarket KW", priceKWD: 16.9, url: "https://gcc.luluhypermarket.com/en-kw/philips-sonicare-2100-series-sonic-electric-toothbrush-light-blue-hx365112/p/2022383/", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "oralb-pro1000", category: "electric-brushes", brand: "Oral-B", name: "Pro 1000", heads: "oralb-classic",
    specs: [{ ...motion, value: v("Oscillating-rotating (round head)", "دائرية متذبذبة (رأس دائري)") }, { ...sensor, value: VERIFY }, { label: v("Plug", "القابس"), value: v("US plug on import listing", "قابس أمريكي في قائمة الاستيراد") }],
    offers: [
      { store: "Tilga", priceKWD: 16.5, url: "https://tilga.com.kw/prod/358231", verifiedAt: d, stock: "Listed" },
      { store: "Desertcart KW", priceKWD: 25.97, url: "https://www.desertcart.com.kw/products/256051582-oral-b-pro-1000-rechargeable-electric-toothbrush-black", verifiedAt: d, stock: "In stock" },
    ], commission: false, sample: true },
  { id: "sonicare-5300", category: "electric-brushes", brand: "Philips Sonicare", name: "ProtectiveClean 5300 (HX6423/34)", heads: "sonicare-clickon",
    specs: [{ ...motion, value: v("Sonic (side-to-side)", "سونيك (جانبية)") }, { ...sensor, value: v("Yes (per listing)", "نعم (حسب القائمة)") }, { label: v("Modes", "الأوضاع"), value: v("3, SmarTimer, QuadPacer (per listing)", "٣، مؤقّت ومنظّم أرباع (حسب القائمة)") }],
    offers: [{ store: "Tilga", priceKWD: 43.5, url: "https://tilga.com.kw/prod/358243", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "dyson-camerajet", category: "electric-brushes", brand: "Dyson", name: "CameraJet",
    specs: [{ ...motion, value: v("Variable sonic oscillation (per Dyson)", "تذبذب سونيك متغيّر (حسب دايسون)") }, { label: v("Between-teeth", "بين الأسنان"), value: v("Camera targets gaps; jet of mouthrinse (per Dyson)", "كاميرا تحدد الفراغات ونفث غسول (حسب دايسون)") }],
    offers: [], commission: false, sample: true },
  { id: "oralb-io-ultimate", category: "replacement-heads", brand: "Oral-B", name: "iO Ultimate Clean heads (2)", heads: "oralb-io",
    specs: [{ label: v("Fits", "يناسب"), value: v("Oral-B iO handles only", "مقابض Oral-B iO فقط") }],
    offers: [{ store: "Desertcart KW", priceKWD: 11.18, url: "https://www.desertcart.com.kw/products/379547749-oral-b-io-series-ultimate-clean-electric-toothbrush-replacement-brush", verifiedAt: d, stock: "In stock" }],
    commission: false, sample: true },
  { id: "oralb-crossaction", category: "replacement-heads", brand: "Oral-B", name: "Cross Action EB50-4", heads: "oralb-classic",
    specs: [{ label: v("Fits", "يناسب"), value: v("Oral-B rechargeables except iO [VERIFY]", "فرش Oral-B القابلة للشحن ما عدا iO [للتحقق]") }],
    offers: [{ store: "Lulu Hypermarket KW", priceKWD: 8.49, url: "https://gcc.luluhypermarket.com/en-kw/electronics-personal-care/", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "sonicare-c2", category: "replacement-heads", brand: "Philips Sonicare", name: "C2 Optimal Plaque Control (HX9023/65)", heads: "sonicare-clickon",
    specs: [{ label: v("Fits", "يناسب"), value: v("Click-on Sonicare handles (per listing)", "مقابض Sonicare ذات التركيب السريع (حسب القائمة)") }],
    offers: [{ store: "Tilga", priceKWD: 10.5, url: "https://www.tilga.com.kw/prod/7168639", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "curaprox-1560", category: "manual-brushes", brand: "Curaprox", name: "CS 1560 Soft",
    specs: [{ label: v("Bristles", "الشعيرات"), value: v("Soft", "ناعمة") }, { label: v("Head", "الرأس"), value: v("Compact, slightly angled (per listing)", "صغير ومائل قليلًا (حسب القائمة)") }],
    offers: [{ store: "Lulu Hypermarket KW", priceKWD: 3.53, url: "https://gcc.luluhypermarket.com/en-kw/curaprox-toothbrush-soft-for-adults-cs1560-1-pc/p/1284864/", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "tepe-red-05", category: "interdental-brushes", brand: "TePe", name: "Original Red 0.5 mm (6)",
    specs: [{ label: v("Size", "المقاس"), value: v("0.5 mm (red)", "٠٫٥ مم (أحمر)") }],
    offers: [{ store: "Al Sultan Pharmacy", priceKWD: 2.2, url: "https://www.alsultanpharmacy.com/products/tepe-red-interdental-brush-0-5-mm-6-pcs-18160-2", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "waterpik-express", category: "water-flossers", brand: "Waterpik", name: "Cordless Express (WF-02)",
    specs: [{ label: v("Power", "الطاقة"), value: v("Battery, portable", "بطارية، محمول") }, { label: v("Pressure settings", "مستويات الضغط"), value: VERIFY }],
    offers: [
      { store: "Al Sultan Pharmacy", priceKWD: 24.9, url: "https://www.alsultanpharmacy.com/products/waterpik-cordless-express-water-flosser-wf-02me011", verifiedAt: d, stock: "Listed" },
      { store: "Tilga", priceKWD: 12, url: "https://tilga.com/prod/357744", verifiedAt: d, stock: "Listed" },
    ], commission: false, sample: true },
  { id: "sonicare-flosser-1000", category: "water-flossers", brand: "Philips Sonicare", name: "Compact Flosser 1000 (HX3333)",
    specs: [{ label: v("Power", "الطاقة"), value: VERIFY }, { label: v("Pressure settings", "مستويات الضغط"), value: VERIFY }],
    offers: [{ store: "Talabat Mart", priceKWD: 35.15, url: "https://www.talabat.com/kuwait/grocery/688550/salam/electronics/home-appliances?aid=73", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
  { id: "arta-copper", category: "tongue-cleaners", brand: "Arta", name: "Copper tongue scraper",
    specs: [{ label: v("Material", "الخامة"), value: v("Copper", "نحاس") }],
    offers: [{ store: "Pharmazone", priceKWD: 3.51, url: "https://pharmazone.com/en-ae/products/arta-copper-tongue-scraper-bag", verifiedAt: d, stock: "In stock" }],
    commission: false, sample: true },
  { id: "gengigel-rinse", category: "mouthwash", brand: "Gengigel", name: "Mouthrinse 150 ml",
    specs: [{ label: v("Active ingredient", "المادة الفعالة"), value: v("Hyaluronic acid", "حمض الهيالورونيك") }, { label: v("Alcohol", "الكحول"), value: VERIFY }],
    offers: [{ store: "Al Sultan Pharmacy", priceKWD: 5.5, url: "https://www.alsultanpharmacy.com/products/gengigel-mouthrinse-150-ml", verifiedAt: d, stock: "Sold out" }],
    commission: false, sample: true },
  { id: "biotene-rinse", category: "dry-mouth", brand: "Biotene", name: "Gentle Oral Rinse",
    specs: [{ label: v("Alcohol", "الكحول"), value: v("Alcohol-free (per listing)", "خالٍ من الكحول (حسب القائمة)") }],
    offers: [{ store: "Tilga", priceKWD: 5.5, url: "https://www.tilga.com.kw/prod/1196803", verifiedAt: d, stock: "Listed" }],
    commission: false, sample: true },
];

export const productById = (id: string) => products.find((p) => p.id === id);

// Shelf: handle families and the heads that fit them.
export const headFamilies: Record<string, L> = {
  "oralb-io": v("Oral-B iO handles → iO heads only", "مقابض Oral-B iO ← رؤوس iO فقط"),
  "oralb-classic": v("Oral-B Pro / Vitality / Smart / Genius → round heads (not iO)", "Oral-B Pro / Vitality / Smart / Genius ← رؤوس دائرية (ليست iO)"),
  "sonicare-clickon": v("Philips Sonicare click-on handles → click-on heads", "مقابض Sonicare ذات التركيب السريع ← رؤوس التركيب السريع"),
};

export const differences: { slug: string; title: L; rows: { label: L; a: L; b: L; c?: L }[]; cols: L[]; note: L }[] = [
  { slug: "toothpaste-mouthwash-floss", title: v("Toothpaste vs mouthwash vs floss", "المعجون مقابل الغسول مقابل الخيط"),
    cols: [v("Toothpaste", "المعجون"), v("Mouthwash", "الغسول"), v("Floss / interdental", "الخيط / الفرشاة البينية")],
    rows: [
      { label: v("Removes plaque", "يزيل البلاك"), a: v("With brushing, from tooth surfaces", "مع التفريش، من أسطح الأسنان"), b: v("No: it rinses, it doesn't remove", "لا: يشطف ولا يزيل"), c: v("Yes, between teeth", "نعم، بين الأسنان") },
      { label: v("Main job", "الدور الأساسي"), a: v("Deliver fluoride or other actives", "إيصال الفلورايد أو مواد فعالة أخرى"), b: v("Extra support for a specific need", "دعم إضافي لحاجة محددة"), c: v("Clean where the brush can't reach", "التنظيف حيث لا تصل الفرشاة") },
      { label: v("Can it replace the others?", "هل يغني عن غيره؟"), a: v("No", "لا"), b: v("No", "لا"), c: v("No", "لا") },
    ], note: v("Each does a different job. That's why a routine has steps.", "لكلٍّ دور مختلف، ولهذا للروتين خطوات.") },
  { slug: "manual-vs-electric", title: v("Manual vs electric; oscillating vs sonic", "عادية مقابل كهربائية؛ دائرية مقابل سونيك"),
    cols: [v("Manual", "عادية"), v("Oscillating-rotating", "دائرية متذبذبة"), v("Sonic", "سونيك")],
    rows: [
      { label: v("Who moves the bristles", "من يحرّك الشعيرات"), a: v("You", "أنتِ"), b: v("The brush: small round head rotates", "الفرشاة: رأس دائري يدور"), c: v("The brush: head vibrates side to side", "الفرشاة: الرأس يهتز جانبيًا") },
      { label: v("Timer / pressure sensor", "مؤقّت / حسّاس ضغط"), a: v("No", "لا"), b: v("Depends on model", "حسب الطراز"), c: v("Depends on model", "حسب الطراز") },
      { label: v("Ongoing cost", "التكلفة المستمرة"), a: v("New brush", "فرشاة جديدة"), b: v("Compatible heads", "رؤوس متوافقة"), c: v("Compatible heads", "رؤوس متوافقة") },
    ], note: v("Technique matters more than the tool. [DENTIST NOTE]", "التقنية أهم من الأداة. [ملاحظة الطبيبة]") },
  { slug: "floss-vs-interdental-vs-water", title: v("Floss vs interdental brush vs water flosser", "الخيط مقابل الفرشاة البينية مقابل الخيط المائي"),
    cols: [v("Floss", "الخيط"), v("Interdental brush", "فرشاة بينية"), v("Water flosser", "خيط مائي")],
    rows: [
      { label: v("Best for", "الأنسب لـ"), a: v("Tight contacts", "التلامس الضيق"), b: v("Wider spaces, braces, bridges", "الفراغات الأوسع والتقويم والجسور"), c: v("Braces, implants, if floss is hard", "التقويم والزرعات، وإن كان الخيط صعبًا") },
      { label: v("Needs sizing", "يحتاج مقاسًا"), a: v("No", "لا"), b: v("Yes", "نعم"), c: v("No", "لا") },
      { label: v("Power", "الطاقة"), a: v("None", "لا شيء"), b: v("None", "لا شيء"), c: v("Battery or mains", "بطارية أو كهرباء") },
    ], note: v("The best one is the one you'll use every day.", "الأفضل هو ما ستستخدمينه كل يوم.") },
  { slug: "daily-vs-therapeutic-mouthwash", title: v("Daily vs therapeutic mouthwash", "غسول يومي مقابل غسول علاجي"),
    cols: [v("Daily", "يومي"), v("Therapeutic (e.g. chlorhexidine)", "علاجي (مثل الكلورهيكسيدين)")],
    rows: [
      { label: v("When", "متى"), a: v("Optional extra support", "دعم إضافي اختياري"), b: v("For a limited period on a dentist's advice", "لفترة محدودة بنصيحة الطبيب") },
      { label: v("Side effects to know", "آثار جانبية يجب معرفتها"), a: v("Depends on ingredients", "حسب المكوّنات"), b: v("Can stain teeth and alter taste", "قد يصبغ الأسنان ويغيّر الطعم") },
    ], note: v("Exact strength and duration: written and approved by the dentist. [DENTIST TO WRITE]", "التركيز والمدة بالضبط: تكتبها الطبيبة وتعتمدها. [تكتبه الطبيبة]") },
];

export const ingredients: { slug: string; name: L; does: L; level: "established" | "moderate" | "studied"; goodFor: L; notIdeal: L; notSubstitute: L; sources: string[] }[] = [
  { slug: "fluoride", name: v("Fluoride", "الفلورايد"), does: v("Strengthens enamel and helps prevent decay.", "يقوّي المينا ويساعد على الوقاية من التسوّس."), level: "established", goodFor: v("Everyone, at the right strength for age.", "للجميع، بالتركيز المناسب للعمر."), notIdeal: v("Swallowing large amounts; follow age guidance.", "ابتلاع كميات كبيرة؛ اتبعي إرشادات العمر."), notSubstitute: v("Brushing technique.", "تقنية التفريش."), sources: ["[CITATION NEEDED]"] },
  { slug: "nano-hydroxyapatite", name: v("Nano-hydroxyapatite", "النانو هيدروكسي أباتيت"), does: v("A mineral similar to enamel; studied for remineralisation and sensitivity.", "معدن مشابه للمينا، يُدرس لإعادة التمعدن والحساسية."), level: "moderate", goodFor: v("People who prefer a fluoride-free option, after talking to their dentist.", "لمن تفضّل خيارًا بلا فلورايد بعد استشارة الطبيب."), notIdeal: v("[DENTIST TO WRITE]", "[تكتبه الطبيبة]"), notSubstitute: v("Fluoride, where your dentist recommends it.", "الفلورايد حين يوصي به طبيبك."), sources: ["[CITATION NEEDED]"] },
  { slug: "hyaluronic-acid", name: v("Hyaluronic acid", "حمض الهيالورونيك"), does: v("Familiar from skincare; used in oral gels and rinses for comfort and hydration of soft tissue.", "مألوف من العناية بالبشرة؛ يُستخدم في جل وغسول الفم لراحة الأنسجة وترطيبها."), level: "studied", goodFor: v("Comfort of irritated gums or mouth tissues.", "راحة اللثة أو الأنسجة المتهيّجة."), notIdeal: v("[DENTIST TO WRITE]", "[تكتبه الطبيبة]"), notSubstitute: v("Brushing, cleaning between teeth, or treatment.", "التفريش أو التنظيف بين الأسنان أو العلاج."), sources: ["[CITATION NEEDED]"] },
  { slug: "xylitol", name: v("Xylitol", "الزيليتول"), does: v("A sugar alcohol that decay bacteria cannot use for energy.", "كحول سكري لا تستطيع بكتيريا التسوّس استخدامه كطاقة."), level: "moderate", goodFor: v("Sugar-free gum after meals.", "علكة بلا سكر بعد الوجبات."), notIdeal: v("Large amounts can upset the stomach. Toxic to dogs.", "الكميات الكبيرة قد تزعج المعدة. سام للكلاب."), notSubstitute: v("Fluoride and brushing.", "الفلورايد والتفريش."), sources: ["[CITATION NEEDED]"] },
  { slug: "cpc", name: v("CPC (cetylpyridinium chloride)", "CPC (كلوريد السيتيل بيريدينيوم)"), does: v("An antibacterial ingredient in some daily mouthwashes.", "مادة مضادة للبكتيريا في بعض الغسولات اليومية."), level: "moderate", goodFor: v("Extra plaque support as part of a full routine.", "دعم إضافي ضد البلاك ضمن روتين كامل."), notIdeal: v("May stain in some people. [VERIFY]", "قد يسبب تصبّغًا لدى البعض. [للتحقق]"), notSubstitute: v("Cleaning between teeth.", "التنظيف بين الأسنان."), sources: ["[CITATION NEEDED]"] },
];

// Investor/public view (her decision 30 Nov): never show raw review markers. Strip "[VERIFY…]" / "[PLACEHOLDER…]" (EN + AR)
// from the displayed text; a spec whose whole value was a marker is hidden. The unverified facts stay listed in this file's
// comments and in docs/kuwait-market-research-2026-11-25.csv for checking.
const MARK = /\s*\[(?:VERIFY|PLACEHOLDER|MISSING|للتحقق|نص مؤقت)[^\]]*\]/g;
function scrub(x: unknown): void {
  if (Array.isArray(x)) { x.forEach(scrub); return; }
  if (x && typeof x === "object") {
    const o = x as Record<string, unknown>;
    for (const k of Object.keys(o)) {
      if (typeof o[k] === "string") o[k] = (o[k] as string).replace(MARK, "").trim();
      else scrub(o[k]);
    }
  }
}
[categories, products, differences, ingredients].forEach(scrub);
ingredients.forEach((i) => { i.sources = i.sources.map((x) => x.replace(MARK, "").replace(/\s*\[CITATION NEEDED\]/g, "").trim()).filter(Boolean); });
products.forEach((p) => { if (Array.isArray((p as { specs?: unknown[] }).specs)) (p as { specs: { value: L }[] }).specs = (p as { specs: { value: L }[] }).specs.filter((r) => r.value.en !== ""); });
