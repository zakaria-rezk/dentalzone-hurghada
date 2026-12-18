import type { L } from "./types";

export type IconKey =
  | "sun"
  | "check"
  | "missing"
  | "crowded"
  | "bleed"
  | "half"
  | "pain"
  | "sometimes"
  | "recent"
  | "year"
  | "long"
  | "unknown";

export type Answer = {
  id: string;
  label: L;
  icon: IconKey;
  scores: Record<string, number>;
};

export type Question = { id: string; title: L; answers: Answer[] };

export const smileCheckCopy = {
  eyebrow: { ar: "فحص الابتسامة", en: "Smile check" },
  title: { ar: "ابتسامتك في دقيقة", en: "Your smile in one minute" },
  intro: {
    ar: "خمسة أسئلة. بدون نماذج وبدون رقم هاتف. وفي النهاية تحصل على اقتراح صادق من العيادة.",
    en: "Five questions. No forms, no phone number. At the end you get an honest suggestion from the clinic.",
  },
  back: { ar: "رجوع", en: "Back" },
  restart: { ar: "ابدأ من جديد", en: "Start again" },
  question: { ar: "سؤال", en: "Question" },
  of: { ar: "من", en: "of" },
  resultLabel: { ar: "ما نقترحه عليك", en: "What we would suggest" },
  alsoLabel: { ar: "ويستحق أن تسأل عنه أيضًا", en: "Also worth asking about" },
  disclaimer: {
    ar: "هذا ليس تشخيصًا طبيًا. الطبيب هو من يقرر بعد الفحص.",
    en: "This is not a medical diagnosis. The doctor decides after an examination.",
  },
};

export const questions: Question[] = [
  {
    id: "colour",
    title: { ar: "هل أنت راضٍ عن لون أسنانك؟", en: "Are you happy with the colour of your teeth?" },
    answers: [
      {
        id: "yellow",
        label: { ar: "تبدو صفراء أو باهتة", en: "They look yellow or dull" },
        icon: "sun",
        scores: { "teeth-whitening": 2, "cosmetic-smile-makeover": 1 },
      },
      {
        id: "fine",
        label: { ar: "لا، لونها مناسب لي", en: "They are fine" },
        icon: "check",
        scores: {},
      },
    ],
  },
  {
    id: "gap",
    title: {
      ar: "هل لديك فراغ، أو سن مفقود، أو سن غير منتظم؟",
      en: "Do you have a gap, a missing tooth, or a tooth that is out of line?",
    },
    answers: [
      {
        id: "missing",
        label: { ar: "ينقصني سن", en: "A tooth is missing" },
        icon: "missing",
        scores: { "dental-implants": 3 },
      },
      {
        id: "crowded",
        label: { ar: "فراغ أو أسنان متراكبة", en: "A gap or crowded teeth" },
        icon: "crowded",
        scores: { orthodontics: 3 },
      },
      {
        id: "straight",
        label: { ar: "أسناني مستقيمة", en: "They are straight" },
        icon: "check",
        scores: {},
      },
    ],
  },
  {
    id: "gums",
    title: {
      ar: "هل تنزف لثتك أو تتألم عند التنظيف؟",
      en: "Do your gums bleed or feel tender when you brush?",
    },
    answers: [
      {
        id: "bleed",
        label: { ar: "نعم، تنزف", en: "Yes, they bleed" },
        icon: "bleed",
        scores: { "cleaning-gum-care": 3 },
      },
      {
        id: "sometimes",
        label: { ar: "أحيانًا", en: "Sometimes" },
        icon: "half",
        scores: { "cleaning-gum-care": 2 },
      },
      {
        id: "no",
        label: { ar: "لا", en: "No" },
        icon: "check",
        scores: {},
      },
    ],
  },
  {
    id: "sensitivity",
    title: { ar: "هل يزعجك الساخن أو البارد؟", en: "Does hot or cold food bother you?" },
    answers: [
      {
        id: "pain",
        label: { ar: "نعم، يؤلمني", en: "Yes, it hurts" },
        icon: "pain",
        scores: { "root-canal-treatment": 3 },
      },
      {
        id: "now-and-then",
        label: { ar: "من وقت لآخر", en: "Now and then" },
        icon: "sometimes",
        scores: { "root-canal-treatment": 1, "cleaning-gum-care": 1 },
      },
      {
        id: "no",
        label: { ar: "لا", en: "No" },
        icon: "check",
        scores: {},
      },
    ],
  },
  {
    id: "visit",
    title: { ar: "متى زرت طبيب الأسنان آخر مرة؟", en: "When did you last see a dentist?" },
    answers: [
      {
        id: "recent",
        label: { ar: "أقل من ستة أشهر", en: "Less than six months ago" },
        icon: "recent",
        scores: {},
      },
      {
        id: "year",
        label: { ar: "خلال العام الماضي", en: "Within the last year" },
        icon: "year",
        scores: { "cleaning-gum-care": 1 },
      },
      {
        id: "long",
        label: { ar: "أكثر من سنة", en: "More than a year ago" },
        icon: "long",
        scores: { "cleaning-gum-care": 2, "teeth-whitening": 1 },
      },
      {
        id: "unknown",
        label: { ar: "لا أتذكر", en: "I don't remember" },
        icon: "unknown",
        scores: { "cleaning-gum-care": 2 },
      },
    ],
  },
];

/** Highest score wins; ties break in this order, most urgent first. */
const priority = [
  "root-canal-treatment",
  "dental-implants",
  "orthodontics",
  "cleaning-gum-care",
  "teeth-whitening",
  "cosmetic-smile-makeover",
  "composite-veneers",
  "zirconia-crowns",
];

export const leadReason: Record<string, L> = {
  "teeth-whitening": {
    ar: "ما وصفته يتعلق باللون، لا بالشكل أو الإطباق، والتبييض هو أقصر طريق لدرجة أفتح.",
    en: "What you described is colour, not shape or bite, so whitening is the shortest way to a brighter shade.",
  },
  "root-canal-treatment": {
    ar: "الإحساس بالساخن والبارد عادةً يعني أن العصب متهيج، وهذا يُعالج قبل التبييض أو التركيبات.",
    en: "Heat and cold bothering you usually means the nerve is irritated. That is treated before whitening or crowns.",
  },
  "dental-implants": {
    ar: "السن المفقود هو أول ما يُحل: تعويضه يمنع الأسنان المجاورة من الحركة.",
    en: "A missing tooth is the first thing to settle: replacing it keeps the teeth on either side from drifting.",
  },
  orthodontics: {
    ar: "ذكرت فراغًا أو تراكبًا في الأسنان، وترتيبها يأتي قبل أي عمل تجميلي.",
    en: "You described a gap or crowded teeth, so straightening comes before any cosmetic work.",
  },
  "cleaning-gum-care": {
    ar: "اللثة النازفة أو المتألمة تأتي أولًا: تنظيف وعناية باللثة، وبعد استقرارها التبييض أو التركيبات.",
    en: "Bleeding or tender gums come first: a clean and gum care, then whitening or crowns once the gums settle.",
  },
  "cosmetic-smile-makeover": {
    ar: "ما وصفته يتعلق بشكل الأسنان وتناسبها، وتصميم الابتسامة هو الطريق المباشر لذلك.",
    en: "What you described is shape and proportion, and a planned smile design is the direct way to it.",
  },
  "composite-veneers": {
    ar: "الفينير الكومبوزيت يعالج الشكل والملمس دون برد كبير في السن.",
    en: "Composite veneers change shape and texture with very little removal of the tooth.",
  },
  "zirconia-crowns": {
    ar: "التركيبات هي الحل عندما يكون السن نفسه ضعيفًا أو مكسورًا.",
    en: "A crown is what helps when the tooth itself is weakened or broken.",
  },
};

export const dueReason: L = {
  ar: "مر وقت طويل على آخر زيارة، والفحص الدوري مع التنظيف هو ما نبدأ به عادةً في هذه الحالة.",
  en: "It has been a while since your last visit, so a check-up and a clean is where we would normally start.",
};

export const cleanReason: L = {
  ar: "لا شيء مما وصفته يشير إلى مشكلة. الفحص الدوري والتنظيف هو نقطة البداية الصحيحة.",
  en: "Nothing you described points to a problem. A check-up and a clean is the right place to start.",
};

export const secondReason: Record<string, L> = {
  "teeth-whitening": {
    ar: "يرفع درجة اللون دون المساس بالسن",
    en: "lifts the shade without touching the tooth",
  },
  "cosmetic-smile-makeover": {
    ar: "الشكل والتناسب، مخططان كابتسامة واحدة",
    en: "shape and proportion, planned as one smile",
  },
  "composite-veneers": {
    ar: "طريقة محافظة لإغلاق الفراغات الصغيرة",
    en: "a conservative way to close small gaps",
  },
  "zirconia-crowns": {
    ar: "لسن أصبح ضعيفًا بالفعل",
    en: "for a tooth that is already weakened",
  },
  "root-canal-treatment": {
    ar: "يهدّئ عصبًا يتفاعل مع الحرارة والبرودة",
    en: "settles a nerve that reacts to heat and cold",
  },
  "dental-implants": {
    ar: "يعوّض سنًا مفقودًا",
    en: "replaces a missing tooth",
  },
  orthodontics: {
    ar: "يغلق فراغًا أو يرتب تراكبًا",
    en: "closes a gap or straightens crowding",
  },
  "cleaning-gum-care": {
    ar: "تنظيف وفحص للثة",
    en: "a clean and a gum check",
  },
};

export type SmileResult = { lead: string; reason: L; secondary: string[] };

/** Deterministic: the same five answers always produce the same advice. */
export function resultFor(answers: Record<string, string>): SmileResult {
  const score: Record<string, number> = {};
  for (const q of questions) {
    const a = q.answers.find((x) => x.id === answers[q.id]);
    if (!a) continue;
    for (const [slug, n] of Object.entries(a.scores)) score[slug] = (score[slug] ?? 0) + n;
  }
  const ranked = Object.entries(score)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1] || priority.indexOf(a[0]) - priority.indexOf(b[0]));

  if (ranked.length === 0) {
    return { lead: "cleaning-gum-care", reason: cleanReason, secondary: [] };
  }
  const lead = ranked[0][0];
  const gumAnswer = answers.gums;
  const reason =
    lead === "cleaning-gum-care"
      ? gumAnswer === "bleed" || gumAnswer === "sometimes"
        ? leadReason["cleaning-gum-care"]
        : dueReason
      : leadReason[lead];
  return {
    lead,
    reason,
    secondary: ranked.slice(1, 3).map(([slug]) => slug),
  };
}
