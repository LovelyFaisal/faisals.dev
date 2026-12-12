import { StaticImageData } from "next/image";
import image1 from "@/assets/projects/theme.png";
import image2 from "@/assets/projects/vision-landing.png";
import image3 from "@/assets/projects/tree.png";

export interface Project {
  slug: string;
  title: string;
  image: StaticImageData;
  description: string;
  tags: string[];
  demo: string;
  github?: string;
  // from the CV, "YYYY-MM"; shown as a month-year range
  date?: { start: string; end: string };
  // project page
  overview: string;
  built: string[];
  result?: { stat?: string; text: string };
}

// Gregorian months with Western digits, e.g. "يوليو – أكتوبر 2023"
const monthName = (month: string) =>
  new Date(`${month}-01`).toLocaleDateString("ar-SA-u-ca-gregory-nu-latn", {
    month: "long",
  });

export function formatProjectDate(date: { start: string; end: string }) {
  const startYear = date.start.slice(0, 4);
  const endYear = date.end.slice(0, 4);
  if (startYear === endYear) {
    return `${monthName(date.start)} – ${monthName(date.end)} ${endYear}`;
  }
  return `${monthName(date.start)} ${startYear} – ${monthName(date.end)} ${endYear}`;
}

export const projects: Project[] = [
  {
    slug: "vision-theme",
    title: "رؤية ثيم سلة",
    image: image1,
    description:
      "ثيم رؤية على منصة سلة هو ثيم متجر إلكتروني حديث ومتجاوب، يعيد تصميم واجهة المستخدم للمتجر الالكتروني بتصميم جذاب ويستهدف متاجر الالكترونيات.",
    tags: ["HTML/CSS", "Twig", "JavaScript", "Tailwind CSS"],
    demo: "https://demostore.salla.sa/dev-jejh5blkrkcrcr5t",
    date: { start: "2023-07", end: "2023-10" },
    overview:
      "ثيم متجر إلكتروني لمنصة سلة، بنيته من الصفر بأداء عالٍ وتجاوب كامل مع جميع الشاشات.",
    built: [
      "واجهة متجاوبة بالكامل للجوال والتابلت وسطح المكتب",
      "ربط بيانات سلة الخلفية بالواجهة ديناميكيًا عبر قوالب Twig",
      "مكوّنات JavaScript مخصّصة، منها سلايدر للمنتجات والمحتوى",
      "تخطيطات متقدمة باستخدام CSS Flexbox وCSS Grid",
    ],
    result: {
      stat: "+50",
      text: "تاجرًا يستخدمون الثيم حاليًا في متاجر حيّة على سلة.",
    },
  },
  {
    slug: "vision-landing",
    title: "صفحة هبوط رؤية",
    image: image2,
    description:
      "صفحة هبوط حديثة وجذابة لثيم رؤية على سلة، تم تصميمها باستخدام Next.js وTailwind CSS لتوفير تجربة مستخدم سلسة ومتجاوبة.",
    tags: ["Astro.js", "TypeScript", "Tailwind CSS", "HTML"],
    demo: "https://lovelyfaisal.github.io/vision-landing/",
    github: "https://github.com/lovelyfaisal/vision-landing",
    overview: "صفحة هبوط تعرّف بثيم رؤية على سلة وتعرض مزاياه.",
    built: [
      "تصميم حديث ومتجاوب مع جميع الشاشات",
      "تجربة تصفّح سلسة تعرض مزايا الثيم",
      "منشورة على GitHub Pages والكود متاح على GitHub",
    ],
  },
  {
    slug: "category-system",
    title: "نظام تصنيفات",
    image: image3,
    description:
      "نظام تصنيفات متقدم باستخدام Java Spring Boot، يوفر واجهة API RESTful لإدارة التصنيفات والمنتجات، مع دعم كامل لعمليات CRUD وعلاقات متعددة المستويات.",
    tags: ["Java", "Spring Boot", "REST API", "MySQL"],
    demo: "/blog/tree_data_structure/",
    github: "https://github.com/lovelyfaisal/category-system",
    date: { start: "2026-04", end: "2026-11" },
    overview:
      "واجهة REST API لتصنيفات متداخلة ثنائية اللغة بأي عمق، مبنية بـ Java Spring Boot وMySQL، ترجّع الشجرة كـ JSON جاهز لواجهات العرض.",
    built: [
      "تمثيل الشجرة في MySQL بطريقة Adjacency List، بعمود parent_id لكل تصنيف",
      "جلب كل التصنيفات باستعلام واحد بدل استعلام لكل ابن (مشكلة N+1)",
      "خوارزمية list-to-tree بـ HashMap تبني الشجرة بزمن O(n) بدل O(n²)",
      "سحب شجرة فرعية باستخدام الـ Recursion في MySQL 8",
      "تحويل الشجرة إلى JSON متداخل، وعرضها في الفرونت اند كـ Mega menu",
    ],
    result: {
      stat: "O(n)",
      text: "بناء الشجرة بزمن خطي: مع 1,000 تصنيف تقريبًا 1,000 عملية بدل 1,000,000، وكل التصنيفات تُجلب باستعلام واحد.",
    },
  },
];
