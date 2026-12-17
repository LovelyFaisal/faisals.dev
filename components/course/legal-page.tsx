import Link from "next/link";
import CourseFooter from "./course-footer";
import { COURSE_NAME } from "@/lib/course";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <main>
      <header className="border-b border-line/70 bg-paper">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Link href="/course" className="flex min-w-0 items-center gap-2 font-bold">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink font-mono text-sm text-paper" dir="ltr">
              {"{}"}
            </span>
            <span className="truncate text-sm sm:text-base">{COURSE_NAME}</span>
          </Link>
          <Link href="/course" className="shrink-0 text-sm text-ink-2 hover:text-accent">
            → صفحة الدورة
          </Link>
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-3xl font-bold leading-[1.35] sm:text-4xl">{title}</h1>
        {updated && <p className="mt-3 text-sm text-muted">آخر تحديث: {updated}</p>}
        <div className="legal mt-10">{children}</div>
      </article>
      <CourseFooter />
    </main>
  );
}
