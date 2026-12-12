import AnimatedItem from "./animated-item";
import { LuDownload } from "react-icons/lu";
export default function Hero() {
  return (
    <section className="pt-14 md:pt-20 pb-10 md:pb-16 flex flex-col gap-7">
      <div className="max-w-[540px] flex flex-col">
        <AnimatedItem delay={0}>
          <div className="flex items-center gap-2 text-[12.5px] text-primary mb-4">
            <span className="size-1.5 rotate-45 bg-primary"></span>
            مهندس برمجيات Backend · القصيم، السعودية
          </div>
        </AnimatedItem>
        <AnimatedItem delay={0.1}>
          <h1 className="text-[24px] md:text-[30px] font-bold leading-[1.45] mb-4">
            أنا فيصل الحربي.
            <br />
            <span className="font-normal text-[#94A3B8]">
              أبني أنظمة خلفية موثوقة وقابلة للتوسع.
            </span>
          </h1>
        </AnimatedItem>
        <AnimatedItem delay={0.2}>
          <p className="text-[14.5px] text-[#94A3B8] leading-[1.9]">
            مهندس برمجيات أركّز على الـ Backend، أصمّم واجهات برمجية وقواعد
            بيانات، وأنشر الخدمات بالحاويات وKubernetes، وأكتب عمّا أتعلّمه في
            الطريق.
          </p>
        </AnimatedItem>
      </div>
      <AnimatedItem delay={0.3}>
        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center h-10 px-5 rounded-lg bg-primary text-white text-sm font-medium hover:opacity-85 transition-opacity"
          >
            تصفّح الأعمال
          </a>
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#0E0E11] border border-[#1c1c1c] text-sm font-medium hover:border-[#292929] transition-colors"
          >
            <LuDownload size={15} />
            السيرة الذاتية (PDF)
          </a>
        </div>
      </AnimatedItem>
    </section>
  );
}
