import { scrubContent } from "@/lib/i18n";
import type { L } from "@/lib/i18n";

// Mouth & health library (brief §3.6). Status: DRAFT. Every source must be verified
// by the dentist before publishing. Association language only; no cure claims.
export type Evidence = "established" | "moderate" | "studied";
export type Article = {
  slug: string;
  question: L;
  shortAnswer: L;
  practice: L[];
  research: { claim: L; level: Evidence }[];
  notSettled: L[];
  seeDentist: L;
  sources: string[];
  relatedStep?: string;
  minutes: number;
  level: Evidence; // headline evidence level for the article's main question
  image: L; // placeholder caption
  status: "draft" | "placeholder";
};

export const evidenceLabel: Record<Evidence, L> = {
  established: { en: "Established", ar: "ثابت" },
  moderate: { en: "Moderate", ar: "متوسط" },
  studied: { en: "Still being studied", ar: "ما زال يُدرس" },
};

export const articles: Article[] = [
  {
    slug: "glp1-weight-loss-and-your-mouth",
    level: "studied",
    question: { en: "On a weight-loss injection, and your mouth feels dry?", ar: "تستخدمين إبر إنقاص الوزن وتشعرين بجفاف في فمك؟" },
    shortAnswer: {
      en: "Some people on GLP-1 medicines report a dry mouth. A dry mouth deserves attention, because saliva helps protect teeth and gums.",
      ar: "يذكر بعض مستخدمي أدوية GLP-1 شعورًا بجفاف الفم. والجفاف يستحق الانتباه، لأن اللعاب يساعد في حماية الأسنان واللثة.",
    },
    practice: [
      { en: "Sip water through the day, especially if you're eating less.", ar: "اشربي الماء على دفعات طوال اليوم، خاصة إن كنتِ تأكلين أقل." },
      { en: "Keep fluoride toothpaste on overnight: spit, don't rinse.", ar: "اتركي معجون الفلورايد على أسنانك ليلًا: ابصقي ولا تشطفي." },
      { en: "Prefer an alcohol-free mouthwash if you use one.", ar: "إن استخدمتِ غسولًا للفم، فضّلي الخالي من الكحول." },
      { en: "Tell your doctor and dentist which medicines you take.", ar: "أخبري طبيبك وطبيب أسنانك بالأدوية التي تتناولينها." },
    ],
    research: [
      { claim: { en: "Saliva helps protect teeth; a lasting dry mouth is linked to a higher risk of decay.", ar: "اللعاب يساعد في حماية الأسنان، والجفاف المستمر مرتبط بخطر أعلى للتسوّس." }, level: "established" },
      { claim: { en: "Dry mouth has been reported by some people using GLP-1 medicines.", ar: "أبلغ بعض مستخدمي أدوية GLP-1 عن جفاف الفم." }, level: "studied" },
    ],
    notSettled: [
      { en: "How often GLP-1 medicines cause dry mouth, and why, is not yet clear. [CITATION NEEDED]", ar: "مدى تكرار جفاف الفم مع أدوية GLP-1 وسببه غير واضحين بعد. [مصدر مطلوب]" },
    ],
    seeDentist: { en: "If dryness lasts, or you notice new sensitivity or cavities.", ar: "إذا استمر الجفاف، أو لاحظتِ حساسية أو تسوّسًا جديدًا." },
    sources: ["[CITATION NEEDED]: GLP-1 receptor agonists and xerostomia", "[CITATION NEEDED]: saliva and caries risk review"],
    relatedStep: "spit-dont-rinse",
    minutes: 4,
    image: { en: "Photo: woman, 40s, ribbed glass of water in morning light", ar: "صورة: امرأة في الأربعينات، كوب ماء مضلّع في ضوء الصباح" },
    status: "draft",
  },
  {
    slug: "gums-and-diabetes",
    level: "established",
    question: { en: "Is there a link between gums and diabetes?", ar: "هل هناك علاقة بين اللثة والسكري؟" },
    shortAnswer: {
      en: "Yes. Research links gum disease and diabetes in both directions. Caring for your gums is part of caring for your health.",
      ar: "نعم. تربط الأبحاث بين أمراض اللثة والسكري في الاتجاهين. العناية باللثة جزء من العناية بصحتك.",
    },
    practice: [
      { en: "Clean between your teeth every day.", ar: "نظّفي بين أسنانك كل يوم." },
      { en: "Notice bleeding: it's a signal, not something to ignore.", ar: "انتبهي للنزف: إنه إشارة لا تُهمل." },
      { en: "If you have diabetes, tell your dentist and keep regular check-ups.", ar: "إذا كان لديكِ سكري، أخبري طبيب أسنانك والتزمي بالفحوص الدورية." },
    ],
    research: [
      { claim: { en: "People with diabetes are more likely to have gum disease.", ar: "مرضى السكري أكثر عرضة لأمراض اللثة." }, level: "established" },
      { claim: { en: "Gum treatment is associated with modest improvements in blood-sugar markers in some studies.", ar: "علاج اللثة مرتبط بتحسّن بسيط في مؤشرات السكر في بعض الدراسات." }, level: "moderate" },
    ],
    notSettled: [
      { en: "How large and how lasting that effect is. [CITATION NEEDED]", ar: "حجم هذا الأثر ومدى استمراره. [مصدر مطلوب]" },
    ],
    seeDentist: { en: "If gums bleed, swell or recede, or teeth feel loose.", ar: "إذا نزفت اللثة أو تورّمت أو انحسرت، أو شعرتِ بحركة في الأسنان." },
    sources: ["[CITATION NEEDED]: periodontitis and diabetes consensus report", "[CITATION NEEDED]: periodontal treatment and HbA1c review"],
    relatedStep: "between-the-teeth",
    minutes: 5,
    image: { en: "Illustration: fine-line gum margin, labelled", ar: "رسم خطي: خط اللثة مع تسميات" },
    status: "draft",
  },
  {
    slug: "bleeding-gums",
    level: "established",
    question: { en: "My gums bleed when I brush. Should I stop?", ar: "لثتي تنزف عند التفريش. هل أتوقف؟" },
    shortAnswer: {
      en: "Usually not. Bleeding is often a sign that plaque is irritating the gums. Gentle, daily cleaning at the gum line is the first step.",
      ar: "غالبًا لا. النزف كثيرًا ما يعني أن البلاك يهيّج اللثة. التنظيف اللطيف اليومي عند خط اللثة هو الخطوة الأولى.",
    },
    practice: [
      { en: "Use a soft brush and angle it toward the gum line.", ar: "استخدمي فرشاة ناعمة وأميليها نحو خط اللثة." },
      { en: "Clean between your teeth every day.", ar: "نظّفي بين أسنانك كل يوم." },
      { en: "Track it: is it less after two weeks?", ar: "راقبي: هل قلّ النزف بعد أسبوعين؟" },
    ],
    research: [
      { claim: { en: "Bleeding on brushing is a common sign of gum inflammation (gingivitis).", ar: "النزف عند التفريش علامة شائعة لالتهاب اللثة." }, level: "established" },
      { claim: { en: "Gingivitis can often be reversed with good daily cleaning.", ar: "التهاب اللثة يمكن غالبًا عكسه بالتنظيف اليومي الجيد." }, level: "established" },
    ],
    notSettled: [{ en: "—", ar: "—" }],
    seeDentist: { en: "Heavy bleeding, pain, swelling, or bleeding that continues after two weeks.", ar: "نزف شديد، ألم، تورّم، أو نزف مستمر بعد أسبوعين." },
    sources: ["[CITATION NEEDED]: gingivitis definition and reversibility"],
    relatedStep: "brushing-technique",
    minutes: 3,
    image: { en: "Illustration: fine-line tooth and gum, no clinical photo", ar: "رسم خطي: سن ولثة، دون صور سريرية" },
    status: "draft",
  },
  {
    slug: "oral-microbiome",
    level: "studied",
    question: { en: "Should my mouth be germ-free?", ar: "هل يجب أن يكون فمي خاليًا من البكتيريا؟" },
    shortAnswer: {
      en: "No. Your mouth has its own community of microbes. The goal is balance, not sterilisation.",
      ar: "لا. لفمك مجتمعه الخاص من الميكروبات. الهدف هو التوازن، لا التعقيم.",
    },
    practice: [
      { en: "Brush and clean between teeth daily: this disrupts plaque, which is what matters.", ar: "التفريش والتنظيف بين الأسنان يوميًا يفكّك البلاك، وهذا هو المهم." },
      { en: "Don't rely on strong antiseptic mouthwashes every day unless your dentist advises it.", ar: "لا تعتمدي على غسولات مطهّرة قوية يوميًا إلا بنصيحة طبيبك." },
      { en: "Limit frequent sugary snacks and drinks.", ar: "قلّلي الوجبات والمشروبات السكرية المتكررة." },
    ],
    research: [
      { claim: { en: "Plaque left undisturbed shifts towards bacteria linked to decay and gum disease.", ar: "البلاك المتروك يتحول نحو بكتيريا مرتبطة بالتسوّس وأمراض اللثة." }, level: "established" },
      { claim: { en: "Products marketed as 'microbiome-friendly' or probiotic for the mouth.", ar: "المنتجات المسوّقة بأنها «صديقة للميكروبيوم» أو بروبيوتيك للفم." }, level: "studied" },
    ],
    notSettled: [
      { en: "Whether oral probiotics change long-term outcomes. [CITATION NEEDED]", ar: "هل تغيّر البروبيوتيك الفموية النتائج على المدى الطويل. [مصدر مطلوب]" },
    ],
    seeDentist: { en: "Persistent bad breath, or bleeding gums.", ar: "رائحة فم مستمرة، أو نزف اللثة." },
    sources: ["[CITATION NEEDED]: oral microbiome ecological plaque hypothesis review"],
    relatedStep: "tongue",
    minutes: 3,
    image: { en: "Science: everyday scene, then one labelled illustration", ar: "علمي: مشهد يومي ثم رسم واحد مُعنون" },
    status: "draft",
  },
  {
    slug: "keep-your-teeth-as-you-age",
    level: "moderate",
    question: { en: "Can caring for my mouth help me age well?", ar: "هل تساعدني العناية بفمي على التقدّم في العمر بصحة؟" },
    shortAnswer: {
      en: "Keeping your own teeth and eating comfortably is part of ageing well. Research links good oral health with healthier ageing, without proving cause.",
      ar: "الحفاظ على أسنانك والأكل براحة جزء من التقدّم الصحي في العمر. الأبحاث تربط صحة الفم بشيخوخة أكثر صحة، دون أن تثبت السبب.",
    },
    practice: [
      { en: "Brush at night: never skip the evening routine.", ar: "فرّشي ليلًا: لا تتخطّي روتين المساء." },
      { en: "Clean between teeth daily; gaps grow with age.", ar: "نظّفي بين الأسنان يوميًا، فالفراغات تزداد مع العمر." },
      { en: "Keep regular dental check-ups.", ar: "التزمي بالفحوص الدورية." },
    ],
    research: [
      { claim: { en: "In older adults, poor oral health has been linked to a higher risk of losing independence. [VERIFY: Japanese cohort, ~11,080 adults 65+]", ar: "لدى كبار السن، ارتبط ضعف صحة الفم بخطر أعلى لفقدان الاستقلالية. [للتحقق: دراسة يابانية، نحو ١١٠٨٠ شخصًا فوق ٦٥]" }, level: "moderate" },
      { claim: { en: "Night-time brushing has been associated with longevity in older adults. [VERIFY: journal Aging, ~5,611 adults]", ar: "ارتبط التفريش الليلي بطول العمر لدى كبار السن. [للتحقق: مجلة Aging، نحو ٥٦١١ شخصًا]" }, level: "studied" },
    ],
    notSettled: [
      { en: "Whether oral care itself adds years. Claims like 'brushing adds ten years to your life' have no reliable source.", ar: "هل العناية بالفم بذاتها تضيف سنوات. ادعاءات مثل «التفريش يضيف عشر سنوات لعمرك» ليس لها مصدر موثوق." },
    ],
    seeDentist: { en: "Loose teeth, receding gums, or difficulty chewing.", ar: "أسنان متحركة، انحسار اللثة، أو صعوبة في المضغ." },
    sources: ["[VERIFY ORIGINAL PAPER]: Japanese cohort, oral health and disability (65+)", "[VERIFY ORIGINAL PAPER]: Aging journal, night-time brushing and longevity"],
    relatedStep: "brushing-technique",
    minutes: 4,
    image: { en: "Photo: woman, 60s, silver hair, laughing", ar: "صورة: امرأة في الستينات، شعر فضي، تضحك" },
    status: "draft",
  },
  ...(["sensitivity", "bad-breath", "stains"] as const).map((slug): Article => ({
    slug,
    level: "studied",
    question: {
      sensitivity: { en: "Why do my teeth feel sensitive?", ar: "لماذا أشعر بحساسية في أسناني؟" },
      "bad-breath": { en: "Why does my mouth feel not fresh?", ar: "لماذا لا أشعر بانتعاش في فمي؟" },
      stains: { en: "Where do stains come from?", ar: "من أين تأتي البقع؟" },
    }[slug],
    shortAnswer: { en: "[PLACEHOLDER: dentist to write]", ar: "[نص مؤقت: تكتبه الطبيبة]" },
    practice: [{ en: "[PLACEHOLDER]", ar: "[نص مؤقت]" }],
    research: [],
    notSettled: [],
    seeDentist: { en: "[PLACEHOLDER]", ar: "[نص مؤقت]" },
    sources: ["[CITATION NEEDED]"],
    minutes: 3,
    image: { en: "Illustration placeholder", ar: "رسم مؤقت" },
    status: "placeholder",
  })),
];

export const articleBySlug = (s: string) => articles.find((a) => a.slug === s);

// Display copy without review markers (her decision 30 Nov); markers stay in this file for the team.
scrubContent(articles);
