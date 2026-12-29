import Image from "next/image";
import type { Project } from "@/content/projects";
import { DemoVideo } from "./demo-video";

type Props = {
  project: Project;
  /** Set only for the first image on a page. */
  preload?: boolean;
};

export function ProjectImage({ project, preload = false }: Props) {
  // A launch video has its own background: show it edge to edge.
  if (!project.image && project.video) {
    return (
      <div className="aspect-video" style={{ backgroundColor: project.color }}>
        <DemoVideo {...project.video} decorative preload={preload} />
      </div>
    );
  }

  return (
    <div
      className="grid aspect-video place-items-center p-[6%]"
      style={{ backgroundColor: project.color }}
    >
      {project.image ? (
        <Image
          {...project.image}
          alt={project.image.alt}
          preload={preload}
          sizes="(min-width: 1024px) 900px, 90vw"
          className="max-h-full w-auto object-contain"
        />
      ) : (
        project.mark && (
          <Image
            {...project.mark}
            alt={project.mark.alt}
            unoptimized
            className="h-auto w-[14%] max-w-28"
          />
        )
      )}
    </div>
  );
}
