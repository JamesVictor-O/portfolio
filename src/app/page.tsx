import Image from "next/image";
import { CopyEmail } from "@/components/copy-email";
import { HangingCard } from "@/components/hanging-card";
import {
  ArrowUpRightIcon,
  GitHubLogo,
  GraduationCapIcon,
  GridIcon,
  LinkedInLogo,
  PullRequestIcon,
  XLogo,
} from "@/components/icons";
import { LogoPill, ProductPill } from "@/components/product-pill";
import { ProjectCard } from "@/components/project-card";
import { education } from "@/content/education";
import { openSource, orgs, type RichText } from "@/content/open-source";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const linkClass =
  "text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink";

export default function HomePage() {
  return (
    <>
      {/*
        Hero: fills the screen, minus room for the "Selected work" heading
        and the top of the first project, so visitors can see there is more.
        The header and main padding take up about 7rem above this, and the
        card shrinks on short screens so the heading stays in view.
      */}
      <section
        aria-label="Introduction"
        className="-mt-6 flex min-h-[calc(100svh-15rem)] flex-col items-center justify-center gap-6 sm:gap-8"
      >
        <HangingCard />

        <div className="w-full max-w-xl space-y-4 text-base/relaxed text-pretty text-muted">
          <p>
            I&apos;m James, a{" "}
            <strong className="font-medium text-ink">product engineer</strong>.
            I look for the places where people get stuck, then build the way
            through.
          </p>
          <p>
            Sometimes that&apos;s a shop losing a sale at checkout. Sometimes
            it&apos;s an event organiser who can&apos;t tell how much money they
            really have, or a farmer with produce and no buyer. The industry
            changes, but I always start with{" "}
            <strong className="font-medium text-ink">
              the person who has the problem
            </strong>
            .
          </p>

          <p>
            Lately that has meant{" "}
            <ProductPill product="morva" href="/work/morva" />,{" "}
            <ProductPill product="pact" href="/work/pact" /> and{" "}
            <ProductPill product="lumora" href="/work/lumora" />.
          </p>
          <p>
            You can reach me at{" "}
            <a href={site.x.href} className={`${linkClass} whitespace-nowrap`}>
              <XLogo className="mr-1.5 inline size-4 align-[-0.15em]" />@
              {site.x.handle}
            </a>
            , by email at{" "}
            <CopyEmail email={site.email} linkClassName={linkClass} /> or on{" "}
            <a
              href={site.linkedin.href}
              className={`${linkClass} whitespace-nowrap`}
            >
              <LinkedInLogo className="mr-1.5 inline size-4 align-[-0.15em]" />
              LinkedIn
            </a>
            , and see my code on{" "}
            <a
              href={site.github.href}
              className={`${linkClass} whitespace-nowrap`}
            >
              <GitHubLogo className="mr-1.5 inline size-5 align-[-0.25em]" />
              GitHub
            </a>
            .
          </p>
        </div>
      </section>

      <section id="work" aria-labelledby="work-heading" className="mt-6">
        <h2
          id="work-heading"
          className="flex items-center gap-3 text-xl font-medium"
        >
          <GridIcon className="size-5 text-muted" />
          <span className="underline decoration-line decoration-2 underline-offset-[6px]">
            Selected work
          </span>
        </h2>
        <ul className="mt-8 grid gap-12 sm:gap-16">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section
        id="open-source"
        aria-labelledby="open-source-heading"
        className="mt-24 sm:mt-32"
      >
        <h2
          id="open-source-heading"
          className="flex items-center gap-3 text-xl font-medium"
        >
          <PullRequestIcon className="size-5 text-muted" />
          <span className="underline decoration-line decoration-2 underline-offset-[6px]">
            Open source
          </span>
        </h2>

        <div className="mt-8 max-w-2xl space-y-4 text-base/relaxed text-pretty text-muted">
          {openSource.intro.map((paragraph, i) => (
            <p key={i}>
              <RichTextParts parts={paragraph} />
            </p>
          ))}
        </div>

        <ul className="mt-10">
          {openSource.contributions.map((item) => (
            <li
              key={item.name}
              className="grid gap-3 border-t border-line py-8 sm:grid-cols-[1fr_2fr] sm:gap-8"
            >
              <div>
                <a
                  href={item.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 font-medium text-ink"
                >
                  <Image
                    src={item.logo}
                    alt=""
                    width={64}
                    height={64}
                    unoptimized
                    className="size-8 rounded-full border border-line"
                  />
                  {item.name}
                  <ArrowUpRightIcon className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="mt-2 pl-[2.625rem] text-xs tracking-[0.25em] text-muted uppercase">
                  {item.ecosystem}
                </p>
              </div>
              <div className="space-y-3 text-base/relaxed text-pretty text-muted">
                <p>{item.about}</p>
                <p>
                  <span className="text-ink">What I built: </span>
                  {item.work}
                </p>
                <a
                  href={item.pullRequests}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClass} inline-flex items-center gap-1.5 text-sm`}
                >
                  My merged pull requests
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 border-t border-line pt-8 text-base/relaxed text-muted sm:flex-row sm:items-baseline sm:justify-between">
          <p>
            <RichTextParts parts={openSource.starknet} />
          </p>
          <a
            href={openSource.allPullRequests}
            target="_blank"
            rel="noreferrer"
            className={`${linkClass} inline-flex shrink-0 items-center gap-1.5 text-sm`}
          >
            <GitHubLogo className="size-4" />
            All my pull requests
            <ArrowUpRightIcon className="size-3.5" />
          </a>
        </div>
      </section>

      <section
        id="education"
        aria-labelledby="education-heading"
        className="mt-24 sm:mt-32"
      >
        <h2
          id="education-heading"
          className="flex items-center gap-3 text-xl font-medium"
        >
          <GraduationCapIcon className="size-5 text-muted" />
          <span className="underline decoration-line decoration-2 underline-offset-[6px]">
            Education
          </span>
        </h2>

        <ul className="mt-8 border-b border-line">
          {education.map((item) => (
            <li
              key={item.title}
              className="grid gap-3 border-t border-line py-8 sm:grid-cols-[1fr_2fr] sm:gap-8"
            >
              <div>
                <p className="flex items-center gap-2.5 font-medium text-ink">
                  {item.logo && (
                    <Image
                      src={item.logo}
                      alt=""
                      width={64}
                      height={64}
                      unoptimized
                      className="size-8 rounded-full border border-line"
                    />
                  )}
                  {item.school}
                </p>
                <p
                  className={`mt-2 text-xs tracking-[0.25em] text-muted uppercase ${item.logo ? "pl-[2.625rem]" : ""}`}
                >
                  {item.kind}
                </p>
              </div>
              <div className="space-y-3 text-base/relaxed text-pretty text-muted">
                <p>
                  <span className="font-medium text-ink">{item.title}</span>
                  {item.when && <> · {item.when}</>}
                </p>
                {item.about && <p>{item.about}</p>}
                {item.work && <p>{item.work}</p>}
                {item.links.length > 0 && (
                  <p className="flex flex-wrap gap-x-5 gap-y-2">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`${linkClass} inline-flex items-center gap-1.5 text-sm`}
                      >
                        {link.label}
                        <ArrowUpRightIcon className="size-3.5" />
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/** Text with emphasised phrases and inline logo pills, from content files. */
function RichTextParts({ parts }: { parts: RichText }) {
  return parts.map((part, i) =>
    typeof part === "string" ? (
      part
    ) : "strong" in part ? (
      <strong key={i} className="font-medium text-ink">
        {part.strong}
      </strong>
    ) : (
      <LogoPill key={i} {...orgs[part.org]} />
    ),
  );
}
