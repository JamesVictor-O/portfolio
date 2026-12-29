import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubLogo,
  GlobeIcon,
  NpmLogo,
  YouTubeLogo,
} from "@/components/icons";
import { DemoVideo } from "@/components/demo-video";
import { ProjectImage } from "@/components/project-image";
import { YouTubePlayer } from "@/components/youtube-player";
import { getProject, projects, type Project } from "@/content/projects";

// Every case study is built ahead of time. Unknown slugs return a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return { title: project.name, description: project.summary };
}

export default async function ProjectPage({
  params,
}: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const number = String(index + 1).padStart(2, "0");
  // After the last project, wrap around to the first.
  const next = projects[(index + 1) % projects.length];

  const details = [
    { label: "Role", value: project.role },
    { label: "Team", value: project.team },
    { label: "Year", value: project.year },
    { label: "Stack", value: project.stack.join(", ") },
    { label: "Result", value: project.proof },
  ].filter((detail) => detail.value);

  return (
    <article>
      <Link
        href="/#work"
        className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
      >
        <ArrowLeftIcon className="size-4 transition-transform group-hover:-translate-x-0.5" />
        All work
      </Link>
      <p className="mt-12 text-xs font-medium tracking-[0.25em] text-muted uppercase">
        Case study · {number}
      </p>
      <h1 className="mt-3 flex items-center gap-3 text-4xl font-medium tracking-tight">
        {project.logo && (
          <Image
            src={project.logo}
            alt=""
            width={48}
            height={48}
            unoptimized
            className="h-[0.9em] w-auto rounded-[22%]"
          />
        )}
        {project.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{project.summary}</p>

      {project.links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2"
              >
                <LinkIcon href={link.href} />
                <span className="underline decoration-line underline-offset-4 transition-colors group-hover:decoration-ink">
                  {link.label}
                </span>
                <ArrowUpRightIcon className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12">
        {project.youtube ? (
          <YouTubePlayer {...project.youtube} poster={project.video?.poster} />
        ) : project.video ? (
          <DemoVideo {...project.video} />
        ) : (
          <ProjectImage project={project} preload />
        )}
      </div>

      <dl className="mt-10 grid gap-6 sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-xs font-medium tracking-[0.25em] text-muted uppercase">
              {detail.label}
            </dt>
            <dd className="mt-2">{detail.value}</dd>
          </div>
        ))}
      </dl>

      {project.sections.map((section) => (
        <section
          key={section.heading}
          className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-[1fr_2fr]"
        >
          <h2 className="font-medium">{section.heading}</h2>
          <div className="grid gap-4 text-muted">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.list && (
              <ul className="grid gap-4 py-2">
                {section.list.map((item) => (
                  <li key={item.title}>
                    <p className="font-medium text-ink">{item.title}</p>
                    <p className="mt-1">{item.text}</p>
                  </li>
                ))}
              </ul>
            )}
            {section.closing?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {section.image && (
            <figure className="mt-8 sm:col-span-2">
              <a
                href={section.image.src}
                className="block border border-line bg-white/60 p-2 sm:p-10"
              >
                <Image
                  src={section.image.src}
                  alt={section.image.alt}
                  width={section.image.width}
                  height={section.image.height}
                  sizes="(min-width: 1024px) 940px, 90vw"
                  className="mx-auto h-auto max-h-[80svh] w-auto max-w-full"
                />
              </a>
              {section.image.caption && (
                <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-muted">
                  <span>{section.image.caption}</span>
                  <a
                    href={section.image.src}
                    className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
                  >
                    View full size
                  </a>
                </figcaption>
              )}
            </figure>
          )}
        </section>
      ))}

      <NextProject project={next} />
    </article>
  );
}

/** Picks a logo from where the link goes. */
function LinkIcon({ href }: { href: string }) {
  const host = new URL(href).hostname;
  const className = "size-4 shrink-0 text-muted";
  if (host.endsWith("github.com")) return <GitHubLogo className={className} />;
  if (host.endsWith("npmjs.com")) return <NpmLogo className={className} />;
  if (host.endsWith("youtube.com") || host === "youtu.be")
    return <YouTubeLogo className={className} />;
  return <GlobeIcon className={className} />;
}

/** Link to the next case study, with its cover. */
function NextProject({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group mt-20 grid items-center gap-8 border-t border-line pt-12 sm:mt-24 sm:grid-cols-[3fr_2fr] sm:gap-12"
    >
      <div>
        <p className="text-xs font-medium tracking-[0.25em] text-muted uppercase">
          Next project
        </p>
        <p className="mt-4 flex items-center gap-3 text-3xl font-medium tracking-tight">
          {project.logo && (
            <Image
              src={project.logo}
              alt=""
              width={48}
              height={48}
              unoptimized
              className="h-[0.9em] w-auto rounded-[22%]"
            />
          )}
          {project.name}
          <ArrowRightIcon className="size-6 transition-transform group-hover:translate-x-1" />
        </p>
        <p className="mt-4 max-w-xl text-lg text-pretty text-muted">
          {project.summary}
        </p>
      </div>
      <ProjectImage project={project} />
    </Link>
  );
}
