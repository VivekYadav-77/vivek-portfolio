import { IProjectDoc } from "@/types";
import ProjectCard from "../ProjectCard/ProjectCard";

interface ProjectsProps {
  projects: IProjectDoc[];
}

export default function Projects({ projects }: ProjectsProps) {
  if (!projects || projects.length === 0) return null;

  return (
    <section className="py-24 px-8 md:px-24 bg-surface relative overflow-hidden" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-baseline mb-20">
          <h2 className="font-headline font-black text-6xl tracking-tighter uppercase text-on-surface">BUILD_LOG</h2>
          <div className="text-right">
            <div className="font-label text-[10px] text-primary tracking-[0.3em] uppercase mb-1">Status: production</div>
            <div className="font-label text-[10px] text-outline tracking-[0.3em] uppercase">Iteration: 2024.04</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
          {projects.map((project, index) => (
            <ProjectCard key={project._id as string} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
