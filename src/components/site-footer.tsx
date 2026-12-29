import type { ReactNode } from "react";
import { site } from "@/content/site";
import { CopyButton } from "./copy-email";
import {
  ArrowUpRightIcon,
  GitHubLogo,
  LinkedInLogo,
  MailIcon,
  XLogo,
} from "./icons";
import { LocalTime } from "./local-time";

type Channel = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  /** Text to copy. Shows a copy button in place of the arrow. */
  copy?: string;
};

const channels: Channel[] = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: <MailIcon className="size-5" />,
    copy: site.email,
  },
  {
    label: "X",
    value: `@${site.x.handle}`,
    href: site.x.href,
    icon: <XLogo className="size-4" />,
  },
  {
    label: "GitHub",
    value: site.github.handle,
    href: site.github.href,
    icon: <GitHubLogo className="size-5" />,
  },
  {
    label: "LinkedIn",
    value: site.linkedin.handle,
    href: site.linkedin.href,
    icon: <LinkedInLogo className="size-[1.125rem]" />,
  },
];

export function SiteFooter() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-8 border-t border-line pt-16 pb-10 sm:pt-20"
    >
      <h2
        id="contact-heading"
        className="flex items-center gap-3 text-xl font-medium"
      >
        <MailIcon className="size-5 text-muted" />
        <span className="underline decoration-line decoration-2 underline-offset-[6px]">
          Contact
        </span>
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div>
          <p className="text-3xl font-medium tracking-tight text-balance sm:text-4xl">
            Bring me the problem.
          </p>
          <p className="mt-4 max-w-sm text-pretty text-muted">
            Email is the quickest way to reach me. I&apos;m also on X, GitHub
            and LinkedIn.
          </p>
        </div>

        <ul className="border-t border-line">
          {channels.map((channel) => (
            <li
              key={channel.label}
              className="group relative flex items-center gap-4 border-b border-line py-4"
            >
              <span className="grid size-6 shrink-0 place-items-center text-muted transition-colors group-hover:text-ink">
                {channel.icon}
              </span>
              <span className="hidden w-20 shrink-0 text-muted sm:inline">
                {channel.label}
              </span>
              <a
                href={channel.href}
                {...(channel.copy
                  ? {}
                  : { target: "_blank", rel: "noreferrer" })}
                className="min-w-0 flex-1 truncate font-medium underline-offset-4 group-hover:underline after:absolute after:inset-0"
              >
                {channel.value}
              </a>
              {channel.copy ? (
                <CopyButton
                  text={channel.copy}
                  label="email address"
                  className="relative z-10 -mr-1.5"
                />
              ) : (
                <ArrowUpRightIcon className="size-5 shrink-0 text-muted transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm text-muted">
        <p>
          {site.location} · <LocalTime timeZone={site.timeZone} />
        </p>
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
