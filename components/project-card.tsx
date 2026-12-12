import Link from "next/link";
import Image from "next/image";
import { FiCalendar } from "react-icons/fi";
import { formatProjectDate, type Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col p-4 border border-white/5 hover:border-primary/50 transition-colors duration-300 rounded-xl hover:bg-primary/[4%]"
    >
      <div className="relative w-full rounded-lg aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 640px) 400px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col flex-1 pt-5 pb-1 px-1">
        {project.date && (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[12.5px] font-medium text-slate-300 mb-2.5">
            <FiCalendar size={13} className="text-primary" />
            {formatProjectDate(project.date)}
          </span>
        )}
        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
        <p className="text-sm text-[#94A3B8] leading-relaxed line-clamp-3 mb-5">
          {project.description}
        </p>
        <div className="flex gap-2 flex-wrap mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[12px] font-mono font-medium text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
