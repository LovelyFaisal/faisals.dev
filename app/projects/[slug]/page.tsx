import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AnimatedItem from "@/components/animated-item";
import { formatProjectDate, projects } from "@/lib/projects";
import { FiCalendar } from "react-icons/fi";
import {
  FiArrowRight,
  FiBookOpen,
  FiCheck,
  FiEye,
  FiGithub,
  FiGlobe,
  FiTool,
  FiTrendingUp,
} from "react-icons/fi";

export const dynamicParams = false;

interface ProjectProps {
  params: Promise<{ slug: string }>;
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} - فيصل الحربي`,
    description: project.overview,
  };
}

function SectionTitle({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
        {icon}
      </span>
      <h2 className="text-xl font-bold">{children}</h2>
    </div>
  );
}

export default async function Page({ params }: ProjectProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // the demo is either a live site or an article on this blog
  const isArticle = project.demo.startsWith("/");

  return (
    <div className="container">
      <div className="flex flex-col gap-12 pt-12 md:pt-16 pb-20">
        <div className="flex flex-col gap-6">
          <AnimatedItem delay={0}>
            <Link
              href="/#projects"
              className="flex items-center gap-1.5 w-fit text-sm text-primary hover:opacity-75 transition-opacity group"
            >
              <FiArrowRight className="group-hover:translate-x-0.5 transition-transform" />
              العودة إلى المشاريع
            </Link>
          </AnimatedItem>

          <AnimatedItem delay={0.1}>
            <div className="flex flex-col gap-2">
              {project.date && (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[12.5px] font-medium text-slate-300">
                  <FiCalendar size={13} className="text-primary" />
                  {formatProjectDate(project.date)}
                </span>
              )}
              <h1 className="text-[26px] md:text-[32px] font-bold leading-[1.4]">
                {project.title}
              </h1>
            </div>
          </AnimatedItem>

          <AnimatedItem delay={0.2}>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[12px] font-mono font-medium text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </AnimatedItem>

          <AnimatedItem delay={0.3}>
            <div className="flex flex-wrap gap-3">
              <a
                href={project.demo}
                target={isArticle ? undefined : "_blank"}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-primary text-white text-sm font-medium hover:opacity-85 transition-opacity"
              >
                {isArticle ? <FiBookOpen size={15} /> : <FiGlobe size={15} />}
                {isArticle ? "اقرأ الشرح" : "زيارة المشروع"}
              </a>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#0E0E11] border border-[#1c1c1c] hover:border-[#292929] text-sm font-medium transition-colors"
                >
                  <FiGithub size={15} />
                  عرض الكود
                </a>
              )}
            </div>
          </AnimatedItem>
        </div>

        <AnimatedItem delay={0.4}>
          <div className="relative">
            <div className="pointer-events-none absolute -top-10 -right-10 size-56 rounded-full bg-primary/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 size-48 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative rounded-2xl border border-white/10 bg-[#0E0E11] p-2 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]">
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  sizes="(min-width: 768px) 800px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </AnimatedItem>

        <section>
          <SectionTitle icon={<FiEye size={18} />}>نظرة عامة</SectionTitle>
          <p className="text-[#94A3B8] leading-loose">{project.overview}</p>
        </section>

        <section>
          <SectionTitle icon={<FiTool size={18} />}>ما بنيته</SectionTitle>
          <ul className="grid sm:grid-cols-2 gap-3">
            {project.built.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[2%] p-4 text-sm leading-relaxed text-slate-300"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <FiCheck size={12} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {project.result && (
          <section>
            <SectionTitle icon={<FiTrendingUp size={18} />}>النتيجة</SectionTitle>
            <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-bl from-primary/10 via-[#0E0E11] to-[#0E0E11] p-6 md:p-8">
              <div className="pointer-events-none absolute -left-12 -top-12 size-40 rounded-full border border-primary/20" />
              <div className="pointer-events-none absolute -left-4 -top-4 size-24 rounded-full border border-primary/10" />
              <div className="relative flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                {project.result.stat && (
                  <span className="text-5xl font-bold text-primary" dir="ltr">
                    {project.result.stat}
                  </span>
                )}
                <p className="text-lg text-slate-200">{project.result.text}</p>
              </div>
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
