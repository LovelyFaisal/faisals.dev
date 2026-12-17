// ─────────────────────────────────────────────────────────────
// إعدادات الموقع: عدّلها قبل النشر
// كل قيمة بين [ ] لازم تتعبّى قبل ما ترسل الرابط لبوابة الدفع
// ─────────────────────────────────────────────────────────────

export const COURSE_NAME = "المنهجية العلمية في تعلم البرمجة";
export const COURSE_NAME_EN = "The Scientific Method for Learning Programming";

export const OFFER = {
  enrollUrl: "#enroll", // ← رابط صفحة الدفع
  seats: 50,
  price: 499, // ريال سعودي، باقة واحدة
  guaranteeDays: 90,
};

export const BUSINESS = {
  name: "[الاسم التجاري / اسم المنشأة]",
  nameEn: "[Business legal name]",
  registration: "[رقم السجل التجاري أو وثيقة العمل الحر]",
  email: "faisalalharbi9915@gmail.com",
  vatAr: "[السعر شامل ضريبة القيمة المضافة / غير خاضع للضريبة]",
  vatEn: "[Price includes VAT / Not subject to VAT]",
  accessAr: "[مدة الوصول للمحتوى، مثلاً: ١٢ شهر من تاريخ الشراء]",
  accessEn: "[Access period, e.g. 12 months from purchase]",
  refundBusinessDays: 14, // مدة إرجاع المبلغ بعد قبول الطلب (أيام عمل)
  policyUpdated: "18 ديسمبر 2026",
  policyUpdatedEn: "December 18, 2026",
};

export const stack = [
  { name: "الكورس الأساسي: محرك الأركان الأربعة للمبرمج", nameEn: "Core course: the 4-Pillar Learning Engine (8 modules)", formalName: "الدورة الأساسية: محرّك الأركان الأربعة للتعلّم", formal: "ثماني وحدات تعليمية باللغة العربية، يمكن متابعتها من الجوال أو الحاسوب", why: "٨ وحدات بالعربي، تتابعها من الجوال أو اللابتوب", value: 2500 },
  { name: "بونص ١: ورشة تحديد المسار + خريطة التخصصات", nameEn: "Path Decider workshop + specialization map", formalName: "ورشة تحديد المسار وخريطة التخصصات", formal: "تعريف بمسارات الويب والجوال والبيانات والذكاء الاصطناعي والأمن السيبراني، لاختيار مسار واحد والالتزام به", why: "ويب، موبايل، بيانات وذكاء اصطناعي، أمن سيبراني. تختار مرة وحدة وتلتزم", value: 1000 },
  { name: "بونص ٢: عُدّة «الدماغ ضد الآلة»", nameEn: "“Brain vs. Machine” AI tutor kit", formalName: "حقيبة «الدماغ في مواجهة الآلة»", formal: "مجموعة أوامر جاهزة لاستخدام الذكاء الاصطناعي معلّمًا لا بديلًا عن التفكير، مع أيام تطبيق دون الاستعانة به", why: "أوامر جاهزة تخلي الـAI مدرّس لك مو كاتب عنك، وأيام بناء بدون AI", value: 500 },
  { name: "بونص ٣: سلّم المشاريع الصغيرة", nameEn: "Tiny Project Ladder (30 scoped projects)", formalName: "سلّم المشاريع الصغيرة", formal: "ثلاثون مشروعًا صغيرًا محدد النطاق، يتدرج كل منها من النسخ إلى التعديل ثم التوسيع ثم البناء من الصفر", why: "٣٠ مشروع صغير محدد، كل واحد بنسخ «انسخ / عدّل / وسّع / من الصفر»", value: 750 },
  { name: "بونص ٤: بطاقات «ما عاد أنسى»", nameEn: "Spaced-repetition flashcard deck (400+ cards)", formalName: "بطاقات المراجعة المتباعدة", formal: "أكثر من ٤٠٠ بطاقة مراجعة متباعدة مشروحة باللغة العربية", why: "+٤٠٠ بطاقة مراجعة متباعدة بشرح عربي", value: 400 },
  { name: "بونص ٥: عُدّة مكافحة التشتت", nameEn: "Anti-distraction focus kit + daily tracker", formalName: "حقيبة مكافحة التشتت", formal: "بروتوكول لجلسات التركيز، ومتتبّع للالتزام اليومي بثلاثين دقيقة", why: "بروتوكول جلسات التركيز + متتبّع الـ٣٠ دقيقة اليومية", value: 300 },
  { name: "بونص ٦: مجموعة الالتزام", nameEn: "Accountability group (5 students)", formalName: "مجموعة الالتزام", formal: "مجموعة من خمسة طلاب في المسار نفسه، يتابع أفرادها بعضهم يوميًا", why: "٥ طلاب على نفس مسارك، تتابعون بعض كل يوم", value: 1000 },
];

export const sar = (n: number) => n.toLocaleString("ar-SA");
