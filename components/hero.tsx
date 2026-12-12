import AnimatedItem from "./animated-item";
import { LuDownload } from "react-icons/lu";
export default function Hero() {
  return (
    <section className="pt-[64px] md:pt-24 md:pb-24 pb-8 flex flex-col gap-8">
      <div className="md:max-w-[75%] flex flex-col gap-6">
        <AnimatedItem delay={0}>
          <div className="flex items-center gap-2 text-sm text-primary">
            <span className="size-2 rotate-45 bg-primary"></span>
            مهندس برمجيات Backend · القصيم، السعودية
          </div>
        </AnimatedItem>
        <AnimatedItem delay={0.1}>
          <h1 className="text-3xl md:text-[40px] font-bold leading-[1.4]">
            أنا فيصل الحربي.
            <br />
            <span className="font-normal text-[#94A3B8]">
              أبني أنظمة خلفية موثوقة وقابلة للتوسع.
            </span>
          </h1>
        </AnimatedItem>
        <AnimatedItem delay={0.2}>
          <p className="text-[#94A3B8] leading-loose">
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
            className="bg-primary text-white py-3 px-6 rounded-lg font-medium text-sm hover:opacity-80 transition-opacity"
          >
            تصفّح الأعمال
          </a>
          <a
            href="/cv.pdf"
            download
            className="bg-[#0E0E11] py-3 px-6 rounded-lg font-medium text-sm border border-[#1c1c1c] hover:border-[#292929] transition-colors flex items-center gap-2"
          >
            <LuDownload />
            السيرة الذاتية (PDF)
          </a>
        </div>
      </AnimatedItem>
    </section>
  );
}
