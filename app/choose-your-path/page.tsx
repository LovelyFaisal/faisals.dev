import type { Metadata } from "next";
import PathTest from "./path-test";

export const metadata: Metadata = {
  title: "اختر مسارك - فيصل الحربي",
  description:
    "اختبار قصير يساعدك على معرفة المسار التقني الأقرب إليك: الويب، الذكاء الاصطناعي، الأمن السيبراني، الألعاب وغيرها.",
};

export default function Page() {
  return (
    <main className="container py-12 md:py-20">
      <PathTest />
    </main>
  );
}
