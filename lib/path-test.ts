// The "choose your path" test: paths, questions and scoring.

export type PathId =
  | "frontend"
  | "backend"
  | "fullstack"
  | "mobile"
  | "games"
  | "ai"
  | "data"
  | "security"
  | "cloud"
  | "embedded"
  | "design";

export type CareerPath = {
  name: string;
  summary: string;
  why: string;
  /** The path as an answer to the final question. */
  daily: string;
  firstStep: string;
  learn: string[];
};

export const PATHS: Record<PathId, CareerPath> = {
  frontend: {
    name: "تطوير الواجهات الأمامية",
    summary: "تبني ما يراه المستخدم ويتفاعل معه في المتصفح: الصفحات والأزرار والحركة.",
    why: "تهتم بالتفاصيل التي تُرى، وتحب أن تشاهد نتيجة عملك فوراً.",
    daily: "أبني واجهات يراها الناس ويتفاعلون معها",
    firstStep: "ابنِ صفحة شخصية بسيطة باستخدام HTML وCSS، ثم أضف إليها تفاعلاً واحداً باستخدام JavaScript.",
    learn: ["HTML", "CSS", "JavaScript", "TypeScript", "React"],
  },
  backend: {
    name: "تطوير الواجهات الخلفية",
    summary: "تبني ما يعمل خلف الكواليس: المنطق وقواعد البيانات والخدمات التي تعتمد عليها التطبيقات.",
    why: "تميل إلى فهم الأنظمة من الداخل، ويهمك أن تكون متينة ومنظّمة أكثر من أن تكون ظاهرة.",
    daily: "أبني الأنظمة وقواعد البيانات التي تعمل خلف الكواليس",
    firstStep: "اختر لغة واحدة، وابنِ بها API صغيراً يحفظ قائمة مهام في قاعدة بيانات.",
    learn: ["Node.js", "SQL", "PostgreSQL", "REST API", "Docker"],
  },
  fullstack: {
    name: "تطوير الويب المتكامل",
    summary: "تبني الموقع كاملاً، من الواجهة إلى قاعدة البيانات، وتنقل الفكرة إلى منتج يعمل.",
    why: "تحب الصورة الكاملة، وتفضّل إطلاق منتج كامل على التخصص في جزء واحد منه.",
    daily: "أبني منتجات ويب كاملة من الفكرة إلى الإطلاق",
    firstStep: "تعلّم أساسيات الويب أولاً، ثم ابنِ موقعاً صغيراً فيه تسجيل دخول وحفظ بيانات، وانشره.",
    learn: ["JavaScript", "React", "Next.js", "SQL", "Git"],
  },
  mobile: {
    name: "تطوير تطبيقات الجوال",
    summary: "تبني تطبيقات iOS وأندرويد التي يحملها الناس معهم طوال اليوم.",
    why: "تفكر في الاستخدام اليومي، وتريد أن يكون عملك قريباً من الناس وفي متناول أيديهم.",
    daily: "أبني تطبيقات يستخدمها الناس على جوالاتهم",
    firstStep: "اختر Flutter أو React Native، وابنِ تطبيقاً من شاشتين وجرّبه على جوالك.",
    learn: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase"],
  },
  games: {
    name: "تطوير الألعاب",
    summary: "تبني عوالم يتفاعل معها اللاعب، وتجمع فيها بين البرمجة والفيزياء والقصة.",
    why: "يجذبك الخيال والحركة، وتستمتع بصنع تجربة يعيشها الآخرون.",
    daily: "أصنع ألعاباً وعوالم يعيشها اللاعبون",
    firstStep: "أعد بناء لعبة بسيطة مثل Pong باستخدام Godot أو Unity، من البداية إلى شاشة النهاية.",
    learn: ["Godot", "Unity", "C#", "Unreal Engine", "Blender"],
  },
  ai: {
    name: "الذكاء الاصطناعي وتعلّم الآلة",
    summary: "تبني أنظمة تتعلم من البيانات: تتعرف على الصور، وتفهم النصوص، وتتوقع النتائج.",
    why: "تحب الرياضيات والتجربة، ولا يزعجك أن تعيد المحاولة حتى تتحسن النتيجة.",
    daily: "أدرّب نماذج تتعلم وتتوقع وتفهم",
    firstStep: "تعلّم أساسيات Python، ثم درّب نموذجاً بسيطاً يصنّف الصور أو النصوص.",
    learn: ["Python", "NumPy", "scikit-learn", "PyTorch", "الجبر الخطي"],
  },
  data: {
    name: "تحليل البيانات وهندستها",
    summary: "تجمع البيانات وتنظّمها، وتستخرج منها إجابات تساعد على اتخاذ القرار.",
    why: "تثق بالأرقام، وتستمتع بالبحث عن السبب خلف ما يحدث.",
    daily: "أحلل البيانات وأكتشف ما تخفيه",
    firstStep: "اختر بيانات مفتوحة عن موضوع يهمك، واستخرج منها ثلاث إجابات باستخدام SQL أو Python.",
    learn: ["SQL", "Python", "Pandas", "Power BI", "الإحصاء"],
  },
  security: {
    name: "الأمن السيبراني",
    summary: "تكتشف الثغرات قبل المهاجمين، وتحمي الأنظمة والبيانات.",
    why: "تسأل دائماً «كيف يمكن كسر هذا؟»، وتلاحظ المخاطر التي يتجاهلها غيرك.",
    daily: "أكتشف الثغرات وأحمي الأنظمة",
    firstStep: "تعلّم أساسيات الشبكات وLinux، ثم ابدأ بالتحديات التدريبية للمبتدئين على TryHackMe.",
    learn: ["Linux", "الشبكات", "Python", "Wireshark", "OWASP Top 10"],
  },
  cloud: {
    name: "الحوسبة السحابية وDevOps",
    summary: "تجهّز البنية التي تعمل عليها التطبيقات، وتؤتمت نشرها، وتحافظ على استقرارها.",
    why: "تحب الأتمتة والأنظمة المستقرة، ويزعجك العمل اليدوي المتكرر.",
    daily: "أجهّز الخوادم وأؤتمت النشر وأحافظ على الاستقرار",
    firstStep: "ضع تطبيقاً صغيراً داخل Docker، وانشره على خادم، ثم اجعل نشره تلقائياً.",
    learn: ["Linux", "Docker", "Kubernetes", "AWS", "CI/CD"],
  },
  embedded: {
    name: "الأنظمة المدمجة وإنترنت الأشياء",
    summary: "تبرمج الأجهزة نفسها: الحسّاسات والروبوتات والأجهزة الذكية.",
    why: "تحب الأشياء الملموسة، وتستمتع حين يحرّك الكود شيئاً حقيقياً أمامك.",
    daily: "أبرمج أجهزة وحسّاسات ألمسها بيدي",
    firstStep: "احصل على لوحة Arduino أو ESP32، واجعلها تقرأ الحرارة وتضيء لمبة عند حد معيّن.",
    learn: ["C", "C++", "Arduino", "ESP32", "الإلكترونيات"],
  },
  design: {
    name: "تصميم تجربة المستخدم",
    summary: "تفهم ما يحتاجه الناس، وتصمم شاشات واضحة وسهلة قبل أن تُبرمج.",
    why: "تلاحظ كيف يتصرف الناس، ويهمك أن تكون الأشياء مفهومة وجميلة معاً.",
    daily: "أفهم المستخدمين وأصمم لهم تجارب سهلة",
    firstStep: "اختر تطبيقاً يضايقك، وأعد تصميم شاشة واحدة منه في Figma، ثم جرّبها مع ثلاثة أشخاص.",
    learn: ["Figma", "أبحاث المستخدم", "النماذج الأولية", "الخطوط والألوان"],
  },
};

type Option = { text: string; points: Partial<Record<PathId, number>> };
export type Question = { text: string; options: Option[] };

// Each option gives 3 points to its main path, and 1 or 2 to a related one.
export const QUESTIONS: Question[] = [
  {
    text: "لديك عطلة نهاية أسبوع لبناء شيء واحد. ماذا تبني؟",
    options: [
      { text: "لعبة صغيرة يلعبها أصدقائي", points: { games: 3 } },
      { text: "موقعاً كاملاً لفكرة في بالي", points: { fullstack: 3, frontend: 1, backend: 1 } },
      { text: "تطبيق جوال يحل مشكلة يومية", points: { mobile: 3, design: 1 } },
      { text: "جهازاً يطفئ أنوار البيت تلقائياً", points: { embedded: 3 } },
    ],
  },
  {
    text: "تستخدم تطبيقاً يعجبك. ما أول شيء يثير فضولك؟",
    options: [
      { text: "كيف صُنعت واجهته وحركته السلسة؟", points: { frontend: 3, design: 1 } },
      { text: "كيف يحفظ بيانات ملايين المستخدمين؟", points: { backend: 3, cloud: 1 } },
      { text: "لماذا وُضع هذا الزر هنا بالذات؟", points: { design: 3, frontend: 1 } },
      { text: "كيف يعرف ما سيعجبني قبل أن أبحث عنه؟", points: { ai: 3, data: 1 } },
    ],
  },
  {
    text: "أي مشكلة تستمتع بحلها أكثر؟",
    options: [
      { text: "موقع يتوقف كلما زاد عدد زواره", points: { cloud: 3, backend: 1 } },
      { text: "مبيعات انخفضت ولا أحد يعرف السبب", points: { data: 3 } },
      { text: "ثغرة سرّبت بيانات المستخدمين", points: { security: 3, backend: 1 } },
      { text: "حسّاس يعطي قراءات خاطئة", points: { embedded: 3 } },
    ],
  },
  {
    text: "في مشروع جماعي، أي دور تختار؟",
    options: [
      { text: "أرسم الشاشات وأجرّبها مع الناس", points: { design: 3 } },
      { text: "أنتقل بين كل الأجزاء وأسدّ أي نقص", points: { fullstack: 3 } },
      { text: "أحوّل التصميم إلى صفحات تعمل", points: { frontend: 3, mobile: 1 } },
      { text: "أجهّز النشر وأتأكد أن كل شيء يعمل دائماً", points: { cloud: 3 } },
    ],
  },
  {
    text: "أي موضوع أقرب إليك؟",
    options: [
      { text: "الإحصاء وقراءة الأرقام", points: { data: 3, ai: 1 } },
      { text: "الرياضيات والخوارزميات", points: { ai: 3, backend: 1 } },
      { text: "الفيزياء والحركة", points: { games: 3, embedded: 1 } },
      { text: "الإلكترونيات والدوائر", points: { embedded: 3 } },
    ],
  },
  {
    text: "أين تحب أن ترى نتيجة عملك؟",
    options: [
      { text: "على جوالات الناس", points: { mobile: 3 } },
      { text: "في شيء ملموس يتحرك أو يضيء", points: { embedded: 3 } },
      { text: "في عالم خيالي يعيشه اللاعب", points: { games: 3 } },
      { text: "خلف الكواليس، حيث يعتمد عليه كل شيء", points: { backend: 3, cloud: 1 } },
    ],
  },
  {
    text: "أي خبر تقني تفتحه أولاً؟",
    options: [
      { text: "نموذج ذكاء اصطناعي جديد يتفوق على السابق", points: { ai: 3 } },
      { text: "تفاصيل اختراق شركة كبيرة", points: { security: 3 } },
      { text: "مزايا جديدة في iOS وأندرويد", points: { mobile: 3 } },
      { text: "شركة خفّضت تكلفة خوادمها إلى النصف", points: { cloud: 3, backend: 1 } },
    ],
  },
  {
    text: "ما الذي يزعجك أكثر؟",
    options: [
      { text: "زر منحرف قليلاً عن مكانه", points: { frontend: 3, design: 1 } },
      { text: "عمل يدوي متكرر يمكن أتمتته", points: { cloud: 3 } },
      { text: "قرار مبني على الإحساس بلا أرقام", points: { data: 3 } },
      { text: "كلمة مرور مكتوبة على ورقة", points: { security: 3 } },
    ],
  },
  {
    text: "كيف تفضّل أن تتعلم شيئاً جديداً؟",
    options: [
      { text: "أبني به مشروعاً كاملاً من أول يوم", points: { fullstack: 3 } },
      { text: "أجرّب وأقيس وأقارن النتائج", points: { ai: 3, data: 2 } },
      { text: "أفهم الأساس جيداً قبل أن أبدأ", points: { backend: 3, ai: 1 } },
      { text: "أراقب كيف يستخدمه الناس", points: { design: 3 } },
    ],
  },
  {
    text: "انضممت إلى شركة ناشئة. ما أول مهمة تختارها؟",
    options: [
      { text: "تطبيق الجوال", points: { mobile: 3 } },
      { text: "لوحة تعرض أرقام الشركة", points: { data: 3, frontend: 1 } },
      { text: "تجهيز الخوادم والنشر التلقائي", points: { cloud: 3 } },
      { text: "مساعد ذكي يرد على العملاء", points: { ai: 3 } },
    ],
  },
  {
    text: "أي جملة تشبهك أكثر؟",
    options: [
      { text: "أحب أن يعيش الناس قصة صنعتها", points: { games: 3 } },
      { text: "أحب الأشياء التي ألمسها بيدي", points: { embedded: 3 } },
      { text: "أفكر دائماً في أسوأ ما قد يحدث", points: { security: 3, cloud: 1 } },
      { text: "أضع نفسي مكان الآخرين", points: { design: 3 } },
    ],
  },
  {
    text: "بعد خمس سنوات، أي إنجاز يجعلك فخوراً؟",
    options: [
      { text: "تطبيق على ملايين الجوالات", points: { mobile: 3 } },
      { text: "نظام يعالج ملايين العمليات دون خطأ", points: { backend: 3, cloud: 1 } },
      { text: "موقع يبهر كل من يزوره", points: { frontend: 3, design: 1 } },
      { text: "منتج أطلقته بنفسي من الصفر", points: { fullstack: 3 } },
    ],
  },
];

export type PathResult = { id: PathId; match: number };

const PATH_IDS = Object.keys(PATHS) as PathId[];

// The most points each path could get, so a path that appears more often has no advantage.
const MAX_POINTS = Object.fromEntries(
  PATH_IDS.map((id) => [
    id,
    QUESTIONS.reduce(
      (sum, q) => sum + Math.max(...q.options.map((o) => o.points[id] ?? 0)),
      0,
    ),
  ]),
) as Record<PathId, number>;

// How much the final question counts, relative to all the other questions together.
const FINAL_WEIGHT = 0.35;
// Paths this close to the leader go to the final question. At half its weight, whichever
// path is picked always ends up clearly first.
const CLOSE = FINAL_WEIGHT / 2;

function scorePaths(answers: number[]) {
  return PATH_IDS.map((id) => {
    const points = answers.reduce(
      (sum, option, i) => sum + (QUESTIONS[i].options[option].points[id] ?? 0),
      0,
    );
    return { id, score: points / MAX_POINTS[id] };
  }).sort((a, b) => b.score - a.score);
}

/** The paths to choose between in the final question, or none if one path already leads clearly. */
export function getFinalists(answers: number[]): PathId[] {
  const scores = scorePaths(answers);
  const close = scores.filter(({ score }) => scores[0].score - score <= CLOSE);
  return close.length > 1 ? close.slice(0, 4).map(({ id }) => id) : [];
}

/**
 * Ranks every path, best first. `answers[i]` is the chosen option index of question i,
 * and `pick` is the answer to the final question when it was asked.
 */
export function rankPaths(answers: number[], pick: PathId | null): PathResult[] {
  return scorePaths(answers)
    .map(({ id, score }) => ({
      id,
      score: pick ? (score + (id === pick ? FINAL_WEIGHT : 0)) / (1 + FINAL_WEIGHT) : score,
    }))
    .sort((a, b) => b.score - a.score)
    .map(({ id, score }) => ({ id, match: Math.round(score * 100) }));
}
