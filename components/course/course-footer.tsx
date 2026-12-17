import Link from "next/link";
import { BUSINESS } from "@/lib/course";

export default function CourseFooter() {
  return (
    <footer className="bg-ink py-10 text-center text-xs text-paper/40">
      <div className="mx-auto max-w-6xl border-t border-paper/10 px-5 pt-8">
        <nav className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-paper/70">
          <Link href="/course" className="hover:text-paper">الدورة</Link>
          <Link href="/course/pricing" className="hover:text-paper">الخدمات والأسعار</Link>
          <Link href="/course/refund-policy" className="hover:text-paper">سياسة الاسترداد</Link>
          <a href={`mailto:${BUSINESS.email}`} className="hover:text-paper">تواصل معنا</a>
        </nav>
        مبني على أبحاث كتاب How We Learn لستانيسلاس دوهين. البرنامج مستقل وغير تابع للمؤلف أو الناشر.
        <br />
        لا نضمن وظائف أو دخل. النتائج تعتمد على التزامك.
        <br />
        <span className="mt-3 inline-block">© {BUSINESS.name} · {BUSINESS.registration}</span>
      </div>
    </footer>
  );
}
