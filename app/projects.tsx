import ProjectCard from "@/components/project-card";
import { projects } from "@/lib/projects";

export default function Projects() {
  return (
    <section className="flex flex-col gap-6 py-10" id="projects">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold">المشاريع</h2>
        <p className="text-[#64748B] text-sm">
          مجموعة مختاره من المشاريع التي قمت ببنائها
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
