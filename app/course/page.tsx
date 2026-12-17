import CourseFooter from "@/components/course/course-footer";
import Link from "next/link";
import { COURSE_NAME, OFFER, sar, stack } from "@/lib/course";

const quotes = [
  "من وين أبدا؟",
  "كل فترة لغة جديدة",
  "مافيه مسار واضح. واحد يقولك مشاريع، وواحد يقول دورات، وواحد يقول كامب",
  "تعلمت جافا وأعرف كل شي أساسي تقريبًا، بس لما تعطيني سيناريو ما أعرف أترجمه لكود",
  "قابل على تخرج من هندسة برمجيات وأضيع كل مرة أطالع في كود أو صفحة فاضية!",
  "أغلب المشاريع أبنيها بالذكاء ثم أتحطم لأني ما أقدر أبني كود من الصفر",
  "وش الفايدة إذا الـAI قادر يكتب لك الكود بدقيقة؟",
  "كل شهر أدخل في شي جديد، وإذا فات أسبوع أنسى اللي تعلمته… وعايش في هذي الدوامة",
  "أي شي يشتتني عن أي شي، حتى في الاختبارات",
  "كاختبارات أنا ممتاز ودرجاتي عالية، لكن كتطبيق سيء",
  "كثرة المصادر، ولا أعرف المصدر الصحيح",
  "درجاتي بالاختبارات تحبطني، أحس إني مو واصل المستوى اللي أبيه",
];

const scatter = [
  {
    title: "تشتت المسار",
    body: "ويب ولا موبايل؟ سايبر ولا ذكاء اصطناعي؟ بايثون ولا جافا؟ كل شهر تبدأ من جديد، وكل مرة ترجع للصفر.",
  },
  {
    title: "تشتت الانتباه",
    body: "الجوال، الإشعارات، عشرين تبويب مفتوح. تذاكر ساعتين وتطلع بعشر دقايق تعلّم حقيقي.",
  },
  {
    title: "تشتت الثقة",
    body: "درجاتك عالية بس ما تقدر تبني شي. والـAI يكتب كود بدقيقة… فتسأل نفسك: أصلاً ليش أتعلم؟",
  },
];

const pillars = [
  {
    n: "١",
    name: "الانتباه",
    science: "الدماغ ما يتعلم شي ما انتبه له. الانتباه هو البوابة.",
    practice: "جلسات تركيز ٢٥ دقيقة بهدف واحد مكتوب قبل البداية، والجوال في غرفة ثانية. وقاعدة «مسار واحد»: لغة واحدة ومصدر واحد لمدة ٦٠ يوم.",
    kills: "يقتل: التشتت بنوعيه",
  },
  {
    n: "٢",
    name: "المشاركة النشطة",
    science: "الدماغ يتعلم لما يتوقع ويختبر، مو لما يتفرج.",
    practice: "تمرين «توقّع ← شغّل ← اشرح»: تخمّن الناتج قبل ما تشغّل أي كود. وتمارين «من سيناريو إلى كود»: جملة بالعربي تحولها لكود.",
    kills: "يقتل: «أعرف النظري بس ما أعرف أطبق»",
  },
  {
    n: "٣",
    name: "التغذية الراجعة من الخطأ",
    science: "التعلّم يصير بالضبط لما يطلع توقعك غلط. الخطأ مو فشل، الخطأ هو الدرس.",
    practice: "دفتر الأخطاء (Bug Journal)، وتمارين «اكسر الكود» المتعمدة.",
    kills: "يقتل: «أحس إني غبي» و«درجاتي تحبطني»",
  },
  {
    n: "٤",
    name: "التثبيت",
    science: "النوم والاسترجاع المتباعد ينقلون المعلومة للذاكرة طويلة المدى.",
    practice: "بطاقات مراجعة متباعدة جاهزة، ويوم أسبوعي «ابنِ من الذاكرة»، ومراجعة خفيفة قبل النوم.",
    kills: "يقتل: «إذا فات أسبوع نسيت كل شي»",
  },
];

const fade = [
  { step: "انسخ", note: "تشوف المشروع كامل وتكتبه بيدك" },
  { step: "عدّل", note: "تغيّر سلوكه بدون مساعدة" },
  { step: "وسّع", note: "تضيف ميزة جديدة من عندك" },
  { step: "ابنِ من الصفر", note: "صفحة فاضية. أنت بس." },
];

const weeks = [
  { w: "الأسبوع ١–٢", t: "اختر مسارك وثبّت نظامك", d: "ورشة تحديد المسار، قاعدة المسار الواحد، وبناء عادة الـ٣٠ دقيقة اليومية." },
  { w: "الأسبوع ٣–٤", t: "من سيناريو إلى كود", d: "تمارين التوقّع والترجمة، وأول مشروع صغير بطريقة «انسخ ← عدّل»." },
  { w: "الأسبوع ٥–٦", t: "الأخطاء صارت أصحابك", d: "دفتر الأخطاء، تمارين اكسر الكود، والمشروع الثاني بطريقة «وسّع»." },
  { w: "الأسبوع ٧–٨", t: "تحدي الصفحة الفاضية", d: "المشروع الثالث من الصفر، بدون تيوتوريال وبدون ما الـAI يكتبه عنك." },
];

const totalValue = stack.reduce((sum, x) => sum + x.value, 0);

const faqs = [
  {
    q: "ما أعرف أي لغة أو تخصص أختار. هل البرنامج لي؟",
    a: "هذا بالضبط اللي نبدأ فيه. أول أسبوعين فيهم ورشة تحديد المسار وخريطة التخصصات، وتطلع بقرار واحد تلتزم فيه ٦٠ يوم. البرنامج ما يعلّمك لغة معيّنة، يعلّمك كيف تتعلم أي لغة.",
  },
  {
    q: "ليش أتعلم برمجة أصلاً والـAI يكتب الكود بدقيقة؟",
    a: "الـAI يكتب كود، بس ما يعرف إذا الكود صح لمشكلتك، ولا يقسّم المشكلة عنك، ولا يصلّح اللي ما يفهمه. المبرمج اللي يفهم هو اللي يستفيد من الـAI، واللي ما يفهم يتحطم أول ما يطلع خطأ. نعلّمك تستخدمه كمدرّس، مو ككاتب ظل.",
  },
  {
    q: "أنا في سنة أولى / آخر سمستر / متخرج. يناسبني؟",
    a: "نعم. البرنامج مصمم لطلاب علوم الحاسب وهندسة البرمجيات وتقنية المعلومات والأمن السيبراني، من سنة أولى إلى حديث التخرج. اللي يجمعكم: تعرفون النظري وتضيعون قدام الصفحة الفاضية.",
  },
  {
    q: "وقتي ضيق مع الجامعة والاختبارات.",
    a: "النظام كله مبني على ٣٠ دقيقة يوميًا. والأساليب نفسها (التركيز، الاسترجاع، التثبيت) راح تساعدك في مذاكرة الجامعة كمان.",
  },
  {
    q: "ما عندي لابتوب، أتعلم من الجوال. ينفع؟",
    a: "الدروس وبطاقات المراجعة وتمارين التوقّع كلها تشتغل على الجوال. للمشاريع الثلاثة يفضّل جهاز، أو أي بيئة برمجة على المتصفح.",
  },
  {
    q: "هل تضمنون لي وظيفة؟",
    a: "لا، وما راح نكذب عليك. اللي نضمنه: إنك تتحسن في تعلم البرمجة خلال ٩٠ يوم، أو نرجع لك كل اللي دفعته. وتطلع بثلاث مشاريع تقدر تحطها في ملفك.",
  },
];

function Cta({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={OFFER.enrollUrl}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white shadow-[0_8px_24px_-8px_rgb(228_71_42/0.6)] transition-all duration-200 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {children}
    </a>
  );
}

function SectionHead({ num, kicker, title, children }: { num: string; kicker: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="mb-4 flex items-center gap-3 text-sm font-medium text-muted">
        <span className="font-mono text-accent" dir="ltr">{num}</span>
        <span className="h-px w-8 bg-line" />
        <span>{kicker}</span>
      </div>
      <h2 className="text-3xl font-bold leading-[1.35] tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children && <p className="mt-5 text-lg text-ink-2 text-pretty">{children}</p>}
    </div>
  );
}

export default function CoursePage() {
  return (
    <main className="overflow-x-clip">
      {/* ───── Nav ───── */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#" className="flex min-w-0 items-center gap-2 font-bold">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink font-mono text-sm text-paper" dir="ltr">
              {"{}"}
            </span>
            <span className="truncate text-sm sm:text-base">{COURSE_NAME}</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-ink-2 md:flex">
            <a href="#method" className="hover:text-accent">الطريقة</a>
            <a href="#journey" className="hover:text-accent">الرحلة</a>
            <a href="#pricing" className="hover:text-accent">الباقة</a>
            <a href="#guarantee" className="hover:text-accent">الضمان</a>
            <a href="#faq" className="hover:text-accent">أسئلة</a>
          </nav>
          <a href={OFFER.enrollUrl} className="shrink-0 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:bg-accent sm:px-5">
            احجز مقعدك
          </a>
        </div>
      </header>

      {/* ───── Hero ───── */}
      <section className="paper-grid">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 pb-28 pt-24 text-center sm:pt-32">
          <p className="mb-8 rounded-full border border-line bg-paper px-5 py-2 text-base font-semibold text-ink">
            {COURSE_NAME}
          </p>
          <h1 className="text-[2.6rem] font-bold leading-[1.3] tracking-tight text-balance sm:text-6xl sm:leading-[1.25]">
            تحسّن في البرمجة خلال <span className="text-accent">{sar(OFFER.guaranteeDays)} يوم</span>،
            <br />
            أو استرد ما دفعته بالكامل.
          </h1>
          <p className="mt-7 max-w-xl text-lg text-ink-2 text-pretty sm:text-xl">
            خطة ٦٠ يوم، ٣٠ دقيقة يوميًا، مبنية على كيف يتعلم دماغك فعلاً.
          </p>
          <div className="mt-10">
            <Cta>احجز مقعدك بـ{sar(OFFER.price)} ريال ←</Cta>
          </div>
          <p className="mt-5 text-sm text-muted">{sar(OFFER.seats)} مقعد فقط</p>
        </div>
      </section>

      {/* ───── 01 Their words ───── */}
      <section className="border-y border-line bg-paper-2/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead num="01" kicker="سألناكم: وش أكبر مشكلة تواجهك في تعلم البرمجة؟" title={<>هذا اللي قلتوه لنا. <span className="text-muted">بالحرف.</span></>}>
            أكثر من ٤٠ طالب ردّوا. وأكثر كلمة تكررت؟ <strong className="font-semibold text-ink">التشتت.</strong>
          </SectionHead>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {quotes.map((q, i) => (
              <figure
                key={i}
                className={`mb-4 break-inside-avoid rounded-2xl border p-6 ${i % 4 === 1 ? "border-ink bg-ink text-paper" : "border-line bg-paper"}`}
              >
                <span className={`block text-4xl leading-none ${i % 4 === 1 ? "text-accent-2" : "text-accent"}`}>”</span>
                <blockquote className="mt-1 text-lg font-medium leading-relaxed">{q}</blockquote>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">ردود حقيقية من المتابعين، منشورة بدون أسماء.</p>
        </div>
      </section>

      {/* ───── 02 Diagnosis ───── */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead
            num="02"
            kicker="التشخيص"
            title={<>المشكلة مو فيك. <br className="hidden sm:block" />المشكلة إنك تتعلم بطريقة <span className="text-accent">ضد دماغك</span>.</>}
          >
            الجامعة علّمتك وش تبرمج. ما أحد علّمك كيف تتعلم. والتشتت اللي تحس فيه له ثلاث وجوه:
          </SectionHead>
          <div className="grid gap-5 md:grid-cols-3">
            {scatter.map((s, i) => (
              <div key={s.title} className="group rounded-2xl border border-line p-7 transition hover:-translate-y-1 hover:border-ink">
                <div className="mb-5 font-mono text-sm text-muted" dir="ltr">0{i + 1}</div>
                <h3 className="text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-ink-2">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 03 Method ───── */}
      <section id="method" className="scroll-mt-20 bg-ink py-24 text-paper">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-14 max-w-3xl">
            <div className="mb-4 flex items-center gap-3 text-sm font-medium text-paper/50">
              <span className="font-mono text-accent-2" dir="ltr">03</span>
              <span className="h-px w-8 bg-paper/20" />
              <span>الطريقة</span>
            </div>
            <h2 className="text-3xl font-bold leading-[1.35] tracking-tight text-balance sm:text-4xl">
              محرّك الأركان الأربعة: <span className="text-accent-2">كيف يتعلم دماغك فعلاً</span>، مطبّق على البرمجة
            </h2>
            <p className="mt-5 text-lg text-paper/70 text-pretty">
              مبني على أبحاث عالم الأعصاب الفرنسي ستانيسلاس دوهين في كتابه <span dir="ltr" className="italic">How We Learn</span>. الدماغ يتعلم عبر أربعة أركان، وكل ركن صار عندنا تمرين يومي يقتل مشكلة قلتوها.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl bg-paper/10 md:grid-cols-2">
            {pillars.map((p) => (
              <article key={p.name} className="bg-ink p-8 transition hover:bg-editor-2">
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-bold text-accent-2">{p.n}</span>
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                </div>
                <p className="mt-5 text-paper/60">{p.science}</p>
                <p className="mt-4 text-paper/90">{p.practice}</p>
                <p className="mt-6 inline-block rounded-full bg-paper/10 px-3 py-1 text-sm text-mint">{p.kills}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-paper/40">
            البرنامج مستقل، وغير تابع للمؤلف أو الناشر.
          </p>
        </div>
      </section>

      {/* ───── 04 AI ───── */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead
            num="04"
            kicker="السؤال اللي في بالك"
            title={<>«ليش أتعلم أصلاً، والـAI يكتب الكود بدقيقة؟»</>}
          >
            عنوان الكتاب نفسه يجاوب: <em className="not-italic font-semibold text-ink">لماذا تتعلم أدمغتنا أفضل من أي آلة… حتى الآن.</em> اللي يفهم يستخدم الـAI. واللي ما يفهم يتحطم أول ما يطلع خطأ.
          </SectionHead>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line p-8">
              <h3 className="mb-5 text-xl font-bold text-muted">الـAI يسوي</h3>
              <ul className="space-y-3 text-ink-2">
                <li>✓ يكتب كود بسرعة</li>
                <li>✓ يشرح لك مفهوم بعشر طرق</li>
                <li>✓ يقترح حلول للأخطاء</li>
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-accent bg-accent/5 p-8">
              <h3 className="mb-5 text-xl font-bold text-accent">دماغك لازم يملك</h3>
              <ul className="space-y-3">
                <li>● تقسيم المشكلة لخطوات</li>
                <li>● معرفة إذا الكود صح لمشكلتك أصلاً</li>
                <li>● تصليح اللي الـAI ما فهمه</li>
                <li>● تعلّم أي تقنية جديدة لما تتغير الأدوات</li>
              </ul>
            </div>
          </div>
          <p className="mt-8 text-lg font-semibold">في البرنامج: الـAI مدرّس لك، مو كاتب عنك.</p>
        </div>
      </section>

      {/* ───── 05 Journey ───── */}
      <section id="journey" className="scroll-mt-20 border-y border-line bg-paper-2/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead num="05" kicker="الرحلة" title="من الصفحة الفاضية… إلى ثلاث مشاريع بنيتها بنفسك">
            طريقة «التلاشي التدريجي للمساعدة»: كل مشروع نعطيك فيه مساعدة أقل من اللي قبله، لين توصل للصفحة الفاضية وتكون جاهز لها.
          </SectionHead>
          <ol className="mb-16 grid gap-3 sm:grid-cols-4">
            {fade.map((f, i) => (
              <li key={f.step} className="relative rounded-2xl border border-line bg-paper p-5">
                <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full bg-accent" style={{ width: `${(i + 1) * 25}%` }} />
                </div>
                <div className="text-xl font-bold">{f.step}</div>
                <div className="mt-1 text-sm text-muted">{f.note}</div>
              </li>
            ))}
          </ol>
          <div className="relative border-r-2 border-line pr-8">
            {weeks.map((w) => (
              <div key={w.w} className="relative mb-10 last:mb-0">
                <span className="absolute -right-[41px] top-1.5 size-4 rounded-full border-4 border-paper bg-accent" />
                <div className="text-sm font-semibold text-accent">{w.w}</div>
                <h3 className="mt-1 text-2xl font-bold">{w.t}</h3>
                <p className="mt-2 max-w-2xl text-ink-2">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 06 Package ───── */}
      <section id="pricing" className="scroll-mt-20 border-t border-line bg-paper-2/60 py-24">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHead num="06" kicker="الباقة" title="باقة واحدة. فيها كل شي." />
          <div className="overflow-hidden rounded-3xl bg-paper shadow-2xl shadow-ink/10 ring-1 ring-line">
            <div className="bg-ink p-8 text-center text-paper sm:p-10">
              <div className="text-paper/60">{COURSE_NAME}</div>
              <div className="mt-4 text-6xl font-bold">
                {sar(OFFER.price)} <span className="text-2xl font-medium">ريال</span>
              </div>
              <div className="mt-3 text-sm text-paper/60">
                بدل <span className="line-through decoration-accent-2">{sar(totalValue)} ريال</span> · {sar(OFFER.seats)} مقعد فقط
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <div className="mb-3 text-sm font-semibold text-muted">وش راح تحصل</div>
              <ul>
                {stack.map((s) => (
                  <li key={s.name} className="flex items-start justify-between gap-6 border-b border-line py-4 last:border-0">
                    <div className="flex gap-3">
                      <span className="mt-0.5 text-accent">✓</span>
                      <div>
                        <div className="font-semibold">{s.name}</div>
                        <div className="mt-0.5 text-sm text-muted">{s.why}</div>
                      </div>
                    </div>
                    <div className="shrink-0 text-sm text-muted line-through decoration-accent/60">{sar(s.value)} ر.س</div>
                  </li>
                ))}
              </ul>
              <a
                href={OFFER.enrollUrl}
                className="mt-8 block rounded-full bg-accent py-4 text-center text-lg font-semibold text-white transition hover:bg-ink"
              >
                احجز مقعدك بـ{sar(OFFER.price)} ريال ←
              </a>
              <p className="mt-4 text-center text-sm text-muted">
                تحسّن خلال {sar(OFFER.guaranteeDays)} يوم أو استرد ما دفعته بالكامل
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 07 Guarantee ───── */}
      <section id="guarantee" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-3xl px-5">
          <div className="relative overflow-hidden rounded-3xl bg-accent p-10 text-center text-white sm:p-14">
            <div className="absolute -left-12 -top-12 size-48 rounded-full border-[20px] border-white/10" />
            <div className="text-sm font-semibold text-white/75">الضمان</div>
            <h2 className="mt-3 text-3xl font-bold leading-[1.4] text-balance sm:text-4xl">
              تحسّن في تعلم البرمجة خلال {sar(OFFER.guaranteeDays)} يوم،
              <br />
              أو استرد ما دفعته بالكامل.
            </h2>
            <p className="mt-5 text-white/85">رسالة وحدة وترجع فلوسك. بدون أسئلة، بدون نماذج.</p>
            <Link href="/course/refund-policy" className="mt-6 inline-block text-sm text-white underline underline-offset-4">اقرأ سياسة الاسترداد كاملة</Link>
          </div>
        </div>
      </section>

      {/* ───── 09 For / not for ───── */}
      <section className="border-y border-line bg-paper-2/60 py-24">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-2">
          <div className="rounded-2xl bg-paper p-8 ring-1 ring-line">
            <h3 className="mb-6 text-2xl font-bold">لك إذا…</h3>
            <ul className="space-y-4 text-ink-2">
              <li>✓ تدرس أو متخرج من تخصص تقني، وتحس إنك ضايع</li>
              <li>✓ تفهم الشرح بس تتجمد قدام الصفحة الفاضية</li>
              <li>✓ تنقلت بين لغات ومصادر كثيرة وما ثبت شي</li>
              <li>✓ مستعد تعطي ٣٠ دقيقة يوميًا لمدة ٦٠ يوم</li>
            </ul>
          </div>
          <div className="rounded-2xl p-8 ring-1 ring-line">
            <h3 className="mb-6 text-2xl font-bold text-muted">مو لك إذا…</h3>
            <ul className="space-y-4 text-muted">
              <li>✕ تدور على «وظيفة مضمونة خلال شهر»</li>
              <li>✕ تبي الـAI يسوي كل شي عنك</li>
              <li>✕ مو مستعد تلتزم يوميًا</li>
              <li>✕ مبرمج محترف تبني مشاريع بثقة أصلاً</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ───── 10 FAQ ───── */}
      <section id="faq" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHead num="08" kicker="أسئلة" title="أسئلة قبل ما تسجل" />
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {f.q}
                  <span className="faq-plus grid size-8 shrink-0 place-items-center rounded-full border border-line text-xl transition-transform">+</span>
                </summary>
                <p className="mt-4 leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Final CTA ───── */}
      <section id="enroll" className="scroll-mt-20 bg-ink py-24 text-paper">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-4xl font-bold leading-[1.3] tracking-tight text-balance sm:text-5xl">
            بعد ٦٠ يوم، إما إنك لسه <span className="text-paper/40">مشتت</span>…
            <br />
            أو إنك <span className="text-accent-2">بنيت أول مشروع من الصفر</span>.
          </h2>
          <div className="mx-auto mt-10 inline-block rounded-xl bg-paper/5 px-8 py-4 ring-1 ring-paper/10">
            <div className="text-sm text-paper/50">المقاعد</div>
            <div className="mt-1 text-lg font-semibold">{sar(OFFER.seats)} مقعد فقط</div>
          </div>
          <div className="mt-10">
            <a
              href={OFFER.enrollUrl}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-10 py-4 text-lg font-semibold text-white shadow-[0_12px_32px_-8px_rgb(228_71_42/0.7)] transition hover:bg-accent-2"
            >
              احجز مقعدك الحين ←
            </a>
          </div>
          <p className="mt-5 text-sm text-paper/50">تحسّن خلال ٩٠ يوم أو استرد ما دفعته بالكامل</p>
        </div>
      </section>

      <CourseFooter />
    </main>
  );
}
