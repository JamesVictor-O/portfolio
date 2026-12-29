import Image from "next/image";
import type { Project } from "@/content/projects";

type Props = { project: Project; className: string };

/**
 * A product's mark beside its name. Shows the dark-mode version when there
 * is one; the hidden image is lazy, so it is not downloaded.
 */
export function ProjectLogo({ project, className }: Props) {
  if (!project.logo) return null;
  const image = (src: string, extra = "") => (
    <Image
      src={src}
      alt=""
      width={48}
      height={48}
      unoptimized
      className={`${className} w-auto rounded-[22%] ${extra}`}
    />
  );

  if (!project.logoDark) return image(project.logo);
  return (
    <>
      {image(project.logo, "dark:hidden")}
      {image(project.logoDark, "hidden dark:block")}
    </>
  );
}
