import type { Metadata } from "next";
import { COURSE_NAME } from "@/lib/course";

export const metadata: Metadata = {
  title: `${COURSE_NAME} | فيصل الحربي`,
  description:
    "تحسّن في البرمجة خلال ٩٠ يوم أو استرد ما دفعته بالكامل. خطة ٦٠ يوم، ٣٠ دقيقة يوميًا، مبنية على كيف يتعلم دماغك فعلاً.",
};

// Course pages keep their own light "paper" look inside the site's dark header/footer.
export default function CourseLayout({ children }: { children: React.ReactNode }) {
  return <div className="course w-full flex-1 bg-paper text-ink">{children}</div>;
}
