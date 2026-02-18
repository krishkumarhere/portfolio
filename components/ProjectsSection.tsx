import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <Section id="projects" className="border-t border-gray-100">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">
            Selected Work
          </p>
          <h2 className="text-2xl font-medium text-black">Projects</h2>
        </div>
        <span className="text-sm text-gray-400 hidden sm:block">
          {projects.length} projects
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <ProjectCard key={project.slug} project={project} index={idx} />
        ))}
      </div>
    </Section>
  );
}