import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <div className="animate-fade space-y-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Projects</h1>
        <p className="mt-3 text-[var(--color-muted)]">
          Each write-up sticks to problem, solution, contribution, stack, and security concepts
          evidenced in repositories or the resume. Private repositories are labeled and available
          on request for interview review.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}
