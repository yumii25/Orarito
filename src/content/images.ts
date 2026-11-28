import type { L } from "@/lib/i18n";

// Image registry (brief §5). Every image carries image_source.
// Files in /public/img are preview-size copies; full 2K originals live in the
// founder's Magnific account (creation id below). All are AI-generated, so
// they stay "Temporary" until replaced or approved; teeth/gums need a dentist check.
export type ImageSource = "Temporary" | "Owned" | "Licensed";
export type Img = { src: string; alt: L; source: ImageSource; note: string; dentistChecked: boolean };

const ai = (id: string, model: string) => `AI-generated (${model}), Magnific creation ${id}`;

export const img = {
  hero: { src: "/img/hero-smile-01.jpg", alt: { en: "A woman laughing in a calm, sunlit spa room", ar: "امرأة تضحك في غرفة هادئة يغمرها ضوء الشمس" }, source: "Temporary", note: ai("Bh6BdPsoQR", "GPT 2.6"), dentistChecked: false },
  heroRoom: { src: "/img/hero-room-hq.jpg", alt: { en: "A calm travertine room with an arched niche, an olive tree in a terracotta pot and a cushioned bench in soft window light", ar: "A calm travertine room with an arched niche, an olive tree in a terracotta pot and a cushioned bench in soft window light" }, source: "Temporary", note: "Founder HQ image (Gemini, 2752x1536, sent 28 Nov), same room as the old video frame · Arabic alt text pending approval (English shown on /ar)", dentistChecked: false },
  shadowWall: { src: "/img/banner-shadow-wall.jpg", alt: { en: "A warm plaster wall with soft palm-leaf shadows above a travertine floor", ar: "A warm plaster wall with soft palm-leaf shadows above a travertine floor" }, source: "Temporary", note: "Founder's reference wallpaper image (sent 28 Nov) · origin/licence to confirm before launch · upscaled by her 28 Nov to 1116x2000 (her app changed the floor; floor cut, now 1116x1650); ideal 2880 wide for retina desktop; 576px original kept as banner-shadow-wall-576-original.jpg · Arabic alt pending", dentistChecked: false },
  sagePlaster: { src: "/img/texture-sage-plaster.jpg", alt: { en: "", ar: "" }, source: "Temporary", note: "Founder's sage plaster wallpaper (sent 28 Nov), re-toned to our supporting green #969D7D · decorative card texture (empty alt) · origin/licence to confirm", dentistChecked: false },
  vanityTray: { src: "/img/vanity-tray-candle.jpg", alt: { en: "An onyx tray on a wooden vanity with an electric toothbrush, toothpaste, a manual brush and a lit candle", ar: "An onyx tray on a wooden vanity with an electric toothbrush, toothpaste, a manual brush and a lit candle" }, source: "Temporary", note: "Founder's Google Flow image (docs/07-images/generated/vanity-tray-v3-toothpaste-candlefixed.jpg), 1493x2000 · lifestyle candle brand allowed (BRAND-SOURCE §0 item 30) · Arabic alt pending", dentistChecked: false },
  stoneSink: { src: "/img/banner-stone-sink.jpg", alt: { en: "A travertine stone sink by a window, running water, a toothbrush and skincare jars, a hand reaching for a jar", ar: "A travertine stone sink by a window, running water, a toothbrush and skincare jars, a hand reaching for a jar" }, source: "Temporary", note: "Founder's Google Flow image (docs/07-images/generated/vanity-stone-sink-v1-flow.jpg), 896x1200: soft as a wide desktop banner, a 2880px+ version would be sharper · 'skin' labels kept on purpose (BRAND-SOURCE §0 item 30) · Arabic alt pending", dentistChecked: false },
  lipsBrush: { src: "/img/lips-metal-brush.jpg", alt: { en: "A close-up of soft lips around a brushed-metal toothbrush, natural teeth just visible", ar: "A close-up of soft lips around a brushed-metal toothbrush, natural teeth just visible" }, source: "Temporary", note: "Founder's Google Flow image (docs/07-images/generated/lips-metal-brush-v2-flow.jpg), 2000x1116, her pick for section 8 (28 Nov) · teeth need her anatomical OK · Arabic alt pending", dentistChecked: false },
  pouch: { src: "/img/pouch-orarito.jpg", alt: { en: "An open brown travel pouch with an Orarito toothpaste, a gold tongue cleaner, a toothbrush and floss", ar: "An open brown travel pouch with an Orarito toothpaste, a gold tongue cleaner, a toothbrush and floss" }, source: "Temporary", note: "Founder's Google Flow image (docs/07-images/generated/on-the-go-pouch-v2-orarito.jpg), 2000x1116 · section 11 (prompt) · Arabic alt pending", dentistChecked: false },
  engravedWall: { src: "/img/engraved-wall-longevity.jpg", alt: { en: "A travertine wall engraved with 'Oral skincare is the new longevity ritual', soft leaf shadows", ar: "A travertine wall engraved with 'Oral skincare is the new longevity ritual', soft leaf shadows" }, source: "Temporary", note: "Founder's Google Flow image (docs/07-images/generated/engraved-wall-longevity-ritual-v1-flow.webp), 941x1670 · section 12 (prompt) · engraved line is part of the photo · Arabic alt pending", dentistChecked: false },
  group: { src: "/img/group-every-age-01.jpg", alt: { en: "Six women of different generations laughing together at a stone table", ar: "ست نساء من أجيال مختلفة يضحكن معًا حول طاولة حجرية" }, source: "Temporary", note: ai("EbWEfnJuuO", "GPT 2.6") + " · teen braces need checking", dentistChecked: false },
  closeup: { src: "/img/smile-closeup-02.jpg", alt: { en: "A woman laughing, head tilted back in golden evening light", ar: "امرأة تضحك ورأسها مائل للخلف في ضوء ذهبي" }, source: "Temporary", note: "Supplied by the founder 25 Nov 2026 (replaces rejected smile-closeup-01) · origin/licence to record", dentistChecked: false },
  hijabiClose: { src: "/img/hijabi-closeup-01.jpg", alt: { en: "A woman in a linen hijab laughing in a sunlit spa room", ar: "امرأة بحجاب من الكتان تضحك في غرفة هادئة يغمرها الضوء" }, source: "Temporary", note: "Founder's own image (sent 25 Nov 2026) · ask for 2K+ · licence/origin to confirm before launch · placement waits her yes", dentistChecked: false },
  hijabi: { src: "/img/hijabi-lounge-01.jpg", alt: { en: "A woman in a linen hijab laughing on a travertine bench beside an olive tree", ar: "امرأة بحجاب من الكتان تضحك على مقعد من الترافرتين بجانب شجرة زيتون" }, source: "Temporary", note: "Founder's own image (sent 25 Nov 2026) · ask for 2K+ · licence/origin to confirm before launch · placement waits her yes", dentistChecked: false },
  teen: { src: "/img/teen-braces-01.jpg", alt: { en: "A smiling teenager with braces", ar: "مراهقة تبتسم وعلى أسنانها تقويم" }, source: "Temporary", note: ai("0e7V0APTfW", "GPT 2.6"), dentistChecked: false },
  mirror: { src: "/img/mirror-morning-01.jpg", alt: { en: "A woman smiling at the mirror with her toothbrush in the morning", ar: "امرأة تبتسم أمام المرآة صباحًا وفي يدها فرشاتها" }, source: "Temporary", note: ai("4RqN4yf9Aa", "GPT 2.6") + " · reflection logic to check", dentistChecked: false },
  profile: { src: "/img/profile-routine-01.jpg", alt: { en: "A woman in profile holding a toothbrush like a skincare serum", ar: "امرأة من الجانب تمسك فرشاتها كأنها سيروم" }, source: "Temporary", note: ai("p84Xd8Jehw", "GPT 2.6"), dentistChecked: false },
  sixties: { src: "/img/longevity-60s-01.jpg", alt: { en: "An elegant woman with silver hair laughing", ar: "امرأة أنيقة بشعر فضي تضحك" }, source: "Temporary", note: ai("8aRmtEPIrU", "GPT 2.6"), dentistChecked: false },
  seventies: { src: "/img/keep-teeth-70s-01.jpg", alt: { en: "A warm, confident older woman smiling with a glass of tea", ar: "سيدة مسنّة واثقة تبتسم وفي يدها كوب شاي" }, source: "Temporary", note: ai("jUIls9MLD0", "GPT 2.6"), dentistChecked: false },
  glp1: { src: "/img/glp1-water-01.jpg", alt: { en: "A woman sipping water in morning light", ar: "امرأة تشرب الماء في ضوء الصباح" }, source: "Temporary", note: ai("KLdr14pkqp", "GPT 2.6"), dentistChecked: false },
  tBrushes: { src: "/img/tools-brushes-01.jpg", alt: { en: "An electric and a manual toothbrush on travertine", ar: "فرشاة كهربائية وأخرى عادية على حجر الترافرتين" }, source: "Temporary", note: ai("yiF94eyPW9", "GPT 2.6"), dentistChecked: true },
  tHeads: { src: "/img/tools-heads-01.jpg", alt: { en: "Three replacement brush heads", ar: "ثلاثة رؤوس فرش بديلة" }, source: "Temporary", note: ai("JNuPyXKOq4", "GPT 2.6"), dentistChecked: true },
  tBetween: { src: "/img/tools-between-01.jpg", alt: { en: "A strand of floss and an interdental brush on ceramic", ar: "خيط أسنان وفرشاة بينية على سيراميك" }, source: "Temporary", note: ai("4Rq6Nv39Aa", "GPT 2.6"), dentistChecked: true },
  tWater: { src: "/img/tools-waterflosser-01.jpg", alt: { en: "A water flosser beside a glass of water", ar: "جهاز خيط مائي بجانب كوب ماء" }, source: "Temporary", note: ai("CqWQu2bEEy", "GPT 2.6"), dentistChecked: true },
  tTongue: { src: "/img/tools-tongue-01.jpg", alt: { en: "Copper and steel tongue cleaners on linen", ar: "منظّفا لسان من النحاس والستيل على قماش الكتان" }, source: "Temporary", note: ai("w4COJhx7EI", "GPT 2.6"), dentistChecked: true },
  tPaste: { src: "/img/tools-toothpaste-01.jpg", alt: { en: "A swirl of toothpaste texture on stone", ar: "قوام معجون الأسنان على الحجر" }, source: "Temporary", note: ai("ov3tIid829", "GPT 2.6"), dentistChecked: true },
  tRinse: { src: "/img/tools-mouthwash-01.jpg", alt: { en: "A ribbed glass of pale mouthwash", ar: "كوب مضلّع فيه غسول فم فاتح" }, source: "Temporary", note: ai("8aRmtAfIrU", "GPT 2.6"), dentistChecked: true },
  tOrtho: { src: "/img/tools-ortho-01.jpg", alt: { en: "Braces and aligner care tools laid out like a set", ar: "أدوات العناية بالتقويم والشفافات مرتبة كمجموعة" }, source: "Temporary", note: ai("WDUT0PKcXe", "GPT 2.6"), dentistChecked: true },
} satisfies Record<string, Img>;

export const posters: Record<string, Img> = {
  "brushing-technique": { src: "/img/poster-brushing-technique.jpg", alt: { en: "Hands brushing a pearl-finish dental model", ar: "يدان تفرّشان نموذج أسنان لؤلؤي" }, source: "Temporary", note: ai("YMS0c6OWeC", "Nano Banana 2.1") + " · brush is on chewing surface, not gum line: reshoot", dentistChecked: false },
  "between-the-teeth": { src: "/img/poster-between-the-teeth.jpg", alt: { en: "Hands guiding floss on a dental model", ar: "يدان تمرّران الخيط على نموذج أسنان" }, source: "Temporary", note: ai("8aRmtDkIrU", "Nano Banana 2.1"), dentistChecked: false },
  tongue: { src: "/img/poster-tongue.jpg", alt: { en: "A hand holding a copper tongue cleaner over a stone basin", ar: "يد تمسك منظّف لسان نحاسيًا فوق حوض حجري" }, source: "Temporary", note: ai("IfZhmdftvE", "Nano Banana 2.1"), dentistChecked: true },
  "spit-dont-rinse": { src: "/img/poster-spit-dont-rinse.jpg", alt: { en: "A toothbrush on a stone basin beside an untouched glass of water", ar: "فرشاة على حوض حجري بجانب كوب ماء لم يُلمس" }, source: "Temporary", note: ai("lJhUSjCgv9", "Nano Banana 2.1"), dentistChecked: true },
  "replace-brush-head": { src: "/img/poster-replace-brush-head.jpg", alt: { en: "An old splayed brush head next to a new one", ar: "رأس فرشاة قديم متفرّق بجانب رأس جديد" }, source: "Temporary", note: ai("tC2vhIZmZJ", "Nano Banana 2.1"), dentistChecked: true },
};

export const categoryImage: Record<string, Img> = {
  "electric-brushes": img.tBrushes, "manual-brushes": img.tBrushes, "replacement-heads": img.tHeads,
  floss: img.tBetween, "interdental-brushes": img.tBetween, "water-flossers": img.tWater,
  "tongue-cleaners": img.tTongue, toothpaste: img.tPaste, mouthwash: img.tRinse,
  "braces-aligners": img.tOrtho, "dry-mouth": img.glp1, "tool-hygiene": img.tBrushes,
};

export const allImages: Img[] = [...Object.values(img), ...Object.values(posters)];
