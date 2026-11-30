import { scrubContent } from "@/lib/i18n";
import type { L } from "@/lib/i18n";

// "Show me how" steps (brief §3.2). Status: DRAFT, to be reviewed by the dentist.
export type Variant = { id: string; label: L; steps: L[]; guideCategory?: string };
export type Step = {
  slug: string;
  order: number;
  context: L;
  title: L;
  why: L;
  videoCaption: L;
  variants: Variant[];
  dentistNote: L;
  next?: string;
  status: "draft" | "review" | "published";
};

export const steps: Step[] = [
  {
    slug: "brushing-technique",
    order: 1,
    context: { en: "Evening routine · step 1 of 4", ar: "روتين المساء · الخطوة ١ من ٤" },
    title: { en: "Brush the gum line, not just the teeth", ar: "نظّفي خط اللثة، لا الأسنان فقط" },
    why: {
      en: "Plaque collects where the tooth meets the gum. Two gentle minutes there matter more than how hard you brush.",
      ar: "تتجمّع البلاك حيث يلتقي السن باللثة. دقيقتان بلطف هناك أهم من قوة الفرشاة.",
    },
    videoCaption: { en: "Hands + styled model · 45 s · dentist voice-over", ar: "يدان ونموذج أسنان · ٤٥ ثانية · بصوت الطبيبة" },
    variants: [
      {
        id: "manual",
        label: { en: "Manual brush", ar: "فرشاة عادية" },
        guideCategory: "manual-brushes",
        steps: [
          { en: "Tilt a soft brush about 45° toward the gum line.", ar: "أميلي فرشاة ناعمة بزاوية ٤٥ درجة تقريبًا نحو خط اللثة." },
          { en: "Make small, gentle back-and-forth movements, two teeth at a time.", ar: "حرّكيها حركات صغيرة ولطيفة ذهابًا وإيابًا، سنّين في كل مرة." },
          { en: "Cover outer, inner and chewing surfaces for two minutes in total.", ar: "مرّي على الأسطح الخارجية والداخلية وأسطح المضغ، دقيقتان في المجموع." },
        ],
      },
      {
        id: "electric",
        label: { en: "Electric brush", ar: "فرشاة كهربائية" },
        guideCategory: "electric-brushes",
        steps: [
          { en: "Place the head on the gum line at a slight angle. Don't scrub: let it work.", ar: "ضعي الرأس على خط اللثة بزاوية خفيفة. لا تفركي، دعيها تعمل." },
          { en: "Glide slowly from tooth to tooth, pausing a moment on each.", ar: "انتقلي ببطء من سن إلى سن، وتوقفي لحظة عند كل واحد." },
          { en: "Follow the timer: about 30 seconds for each quarter of the mouth.", ar: "اتبعي المؤقّت: نحو ٣٠ ثانية لكل ربع من الفم." },
        ],
      },
    ],
    dentistNote: {
      en: "A little bleeding in the first days can happen when gums are irritated. If it continues beyond two weeks, or comes with pain or swelling, book a dental visit. [DENTIST TO CONFIRM WORDING]",
      ar: "قد يحدث نزف خفيف في الأيام الأولى إذا كانت اللثة متهيّجة. إذا استمر أكثر من أسبوعين، أو صاحبه ألم أو تورّم، احجزي موعدًا مع طبيب الأسنان. [تأكيد الصياغة من الطبيبة]",
    },
    next: "between-the-teeth",
    status: "draft",
  },
  {
    slug: "between-the-teeth",
    order: 2,
    context: { en: "Evening routine · step 2 of 4", ar: "روتين المساء · الخطوة ٢ من ٤" },
    title: { en: "Clean the space between your teeth", ar: "نظّفي المسافة بين أسنانك" },
    why: {
      en: "A brush cannot fully reach the spaces between teeth. This is where gum problems often start, quietly.",
      ar: "لا تصل الفرشاة تمامًا إلى المسافات بين الأسنان، وهناك تبدأ مشاكل اللثة غالبًا بصمت.",
    },
    videoCaption: { en: "Hands + styled model · 45 s · dentist voice-over", ar: "يدان ونموذج أسنان · ٤٥ ثانية · بصوت الطبيبة" },
    variants: [
      {
        id: "floss",
        label: { en: "Regular floss", ar: "خيط عادي" },
        guideCategory: "floss",
        steps: [
          { en: "Take about 40 cm of floss and wrap most of it around your middle fingers.", ar: "خذي نحو ٤٠ سم من الخيط ولفّي معظمه حول إصبعيك الوسطيين." },
          { en: "Slide it gently between two teeth. Never snap it onto the gum.", ar: "أدخليه بلطف بين سنّين، ولا تضغطيه بقوة على اللثة." },
          { en: "Curve it into a C around each tooth and move it up and down below the gum line.", ar: "شكّليه على هيئة حرف C حول كل سن وحرّكيه صعودًا ونزولًا تحت خط اللثة." },
        ],
      },
      {
        id: "interdental",
        label: { en: "Interdental brush", ar: "فرشاة بين الأسنان" },
        guideCategory: "interdental-brushes",
        steps: [
          { en: "Choose the size that fits snugly without forcing. Your dentist can size you.", ar: "اختاري المقاس الذي يدخل بإحكام دون ضغط. يمكن لطبيبك تحديد مقاسك." },
          { en: "Insert it gently, straight in, at the gum line.", ar: "أدخليها بلطف وباستقامة عند خط اللثة." },
          { en: "Move it in and out a few times, then rinse the brush.", ar: "حرّكيها للداخل والخارج بضع مرات، ثم اشطفي الفرشاة." },
        ],
      },
      {
        id: "water",
        label: { en: "Water flosser", ar: "جهاز الخيط المائي" },
        guideCategory: "water-flossers",
        steps: [
          { en: "Start on the lowest pressure and lean over the sink.", ar: "ابدئي بأقل ضغط وانحني فوق الحوض." },
          { en: "Aim the tip at the gum line at about 90°.", ar: "وجّهي الطرف نحو خط اللثة بزاوية ٩٠ درجة تقريبًا." },
          { en: "Trace along the gum line, pausing briefly between each pair of teeth.", ar: "مرّي على طول خط اللثة وتوقّفي قليلًا بين كل سنّين." },
        ],
      },
    ],
    dentistNote: {
      en: "Gums that bleed when you start cleaning between teeth often settle with daily care. Bleeding that persists, or heavy bleeding, needs a dental check. [DENTIST TO CONFIRM WORDING]",
      ar: "اللثة التي تنزف عند بدء التنظيف بين الأسنان كثيرًا ما تهدأ مع العناية اليومية. النزف المستمر أو الشديد يحتاج إلى فحص. [تأكيد الصياغة من الطبيبة]",
    },
    next: "tongue",
    status: "draft",
  },
  {
    slug: "tongue",
    order: 3,
    context: { en: "Evening routine · step 3 of 4", ar: "روتين المساء · الخطوة ٣ من ٤" },
    title: { en: "Clean your tongue", ar: "نظّفي لسانك" },
    why: {
      en: "The tongue's surface can hold a coating that affects how fresh your mouth feels.",
      ar: "سطح اللسان قد يحمل طبقة تؤثر في إحساسك بانتعاش الفم.",
    },
    videoCaption: { en: "Hands + mirror · 30 s · dentist voice-over", ar: "يدان ومرآة · ٣٠ ثانية · بصوت الطبيبة" },
    variants: [
      {
        id: "scraper",
        label: { en: "Tongue cleaner", ar: "منظّف اللسان" },
        guideCategory: "tongue-cleaners",
        steps: [
          { en: "Place the cleaner as far back as is comfortable.", ar: "ضعي المنظّف في أبعد نقطة مريحة للخلف." },
          { en: "Pull it forward gently with light pressure, two or three times.", ar: "اسحبيه للأمام بلطف وبضغط خفيف مرتين أو ثلاثًا." },
          { en: "Rinse the cleaner between strokes.", ar: "اشطفي المنظّف بين كل مرة." },
        ],
      },
      {
        id: "brush",
        label: { en: "With my toothbrush", ar: "بفرشاة الأسنان" },
        steps: [
          { en: "Use a clean, soft brush and no extra toothpaste.", ar: "استخدمي فرشاة ناعمة ونظيفة دون معجون إضافي." },
          { en: "Brush gently from back to front, a few strokes.", ar: "فرّشي بلطف من الخلف إلى الأمام بضع مرات." },
          { en: "Rinse the brush well afterwards.", ar: "اشطفي الفرشاة جيدًا بعدها." },
        ],
      },
    ],
    dentistNote: {
      en: "A tongue that stays coloured, sore or patchy for more than two weeks should be checked. [DENTIST TO CONFIRM WORDING]",
      ar: "اللسان الذي يبقى ملوّنًا أو مؤلمًا أو فيه بقع لأكثر من أسبوعين يحتاج إلى فحص. [تأكيد الصياغة من الطبيبة]",
    },
    next: "spit-dont-rinse",
    status: "draft",
  },
  {
    slug: "spit-dont-rinse",
    order: 4,
    context: { en: "Evening routine · step 4 of 4", ar: "روتين المساء · الخطوة ٤ من ٤" },
    title: { en: "Spit, don't rinse", ar: "ابصقي ولا تشطفي" },
    why: {
      en: "Leaving a thin layer of fluoride toothpaste on your teeth overnight lets it keep working, like leaving a serum on.",
      ar: "ترك طبقة رقيقة من معجون الفلورايد على أسنانك طوال الليل يجعله يستمر في العمل، كما تتركين السيروم على بشرتك.",
    },
    videoCaption: { en: "Close-up at the sink · 20 s", ar: "لقطة قريبة عند الحوض · ٢٠ ثانية" },
    variants: [
      {
        id: "default",
        label: { en: "Fluoride toothpaste", ar: "معجون بالفلورايد" },
        guideCategory: "toothpaste",
        steps: [
          { en: "After brushing, spit out the extra toothpaste.", ar: "بعد التفريش، ابصقي المعجون الزائد." },
          { en: "Don't rinse with water.", ar: "لا تشطفي فمك بالماء." },
          { en: "If you use mouthwash, use it at a different time of day.", ar: "إذا كنتِ تستخدمين غسول الفم، استخدميه في وقت آخر من اليوم." },
        ],
      },
    ],
    dentistNote: {
      en: "Some therapeutic mouthwashes have their own timing rules. Follow your dentist's instructions for those. [DENTIST TO CONFIRM]",
      ar: "بعض الغسولات العلاجية لها توقيت خاص. اتبعي تعليمات طبيبك فيها. [تأكيد من الطبيبة]",
    },
    next: "replace-brush-head",
    status: "draft",
  },
  {
    slug: "replace-brush-head",
    order: 5,
    context: { en: "Every 3 months · one small step", ar: "كل ٣ أشهر · خطوة صغيرة" },
    title: { en: "Replace your brush head", ar: "غيّري رأس الفرشاة" },
    why: {
      en: "Splayed bristles clean less well. General guidance is every 3–4 months, or sooner if they bend out.",
      ar: "الشعيرات المتفرقة تنظّف بكفاءة أقل. الإرشاد العام: كل ٣ إلى ٤ أشهر، أو أبكر إذا انحنت الشعيرات.",
    },
    videoCaption: { en: "Old vs new head · 20 s", ar: "رأس قديم مقابل جديد · ٢٠ ثانية" },
    variants: [
      {
        id: "electric",
        label: { en: "Electric brush", ar: "فرشاة كهربائية" },
        guideCategory: "replacement-heads",
        steps: [
          { en: "Check which handle you have. Heads are not all compatible.", ar: "تأكدي من نوع المقبض لديك، فالرؤوس ليست كلها متوافقة." },
          { en: "Save your brush in My shelf to see the heads that fit it in Kuwait.", ar: "احفظي فرشاتك في «رفّي» لتري الرؤوس المتوافقة معها في الكويت." },
          { en: "Set a reminder for three months from today.", ar: "ضعي تذكيرًا بعد ثلاثة أشهر من اليوم." },
        ],
      },
      {
        id: "manual",
        label: { en: "Manual brush", ar: "فرشاة عادية" },
        guideCategory: "manual-brushes",
        steps: [
          { en: "Look at the bristles from the side: if they splay, it's time.", ar: "انظري إلى الشعيرات من الجانب: إذا تفرّقت، حان الوقت." },
          { en: "Choose soft bristles and a head size that's comfortable.", ar: "اختاري شعيرات ناعمة ورأسًا بحجم مريح." },
          { en: "Replace after an illness too.", ar: "غيّريها أيضًا بعد المرض." },
        ],
      },
    ],
    dentistNote: {
      en: "Bristles that splay within weeks can be a sign of brushing too hard. Try a lighter grip. [DENTIST TO CONFIRM]",
      ar: "تفرّق الشعيرات خلال أسابيع قد يعني أنكِ تضغطين بقوة. جرّبي قبضة أخف. [تأكيد من الطبيبة]",
    },
    status: "draft",
  },
];

export const stepBySlug = (s: string) => steps.find((x) => x.slug === s);

// Display copy without review markers (her decision 30 Nov); markers stay in this file for the team.
scrubContent(steps);
