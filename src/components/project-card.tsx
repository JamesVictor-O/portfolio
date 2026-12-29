import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectImage } from "./project-image";

type Props = { project: Project; preload?: boolean };

export function ProjectCard({ project, preload }: Props) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <ProjectImage project={project} preload={preload} />
      <div className="mt-4 flex items-baseline justify-between gap-6">
        <h3 className="font-medium underline-offset-4 group-hover:underline">
          {project.name}
        </h3>
        <p className="text-muted">{project.year}</p>
      </div>
      <p className="mt-1 max-w-xl text-muted">{project.summary}</p>
      {project.proof && <p className="mt-1">{project.proof}</p>}
    </Link>
  );
}
