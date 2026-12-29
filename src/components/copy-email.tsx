"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

/** Small icon button that copies text and briefly shows a check. */
export function CopyButton({
  text,
  label,
  className = "",
}: {
  text: string;
  /** What is being copied, for screen readers. */
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard blocked: the mailto link still works.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
        className={`inline-grid size-7 place-items-center rounded text-muted transition-colors hover:text-ink ${className}`}
      >
        {copied ? (
          <CheckIcon className="size-[18px]" />
        ) : (
          <CopyIcon className="size-[18px]" />
        )}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? `${label} copied` : ""}
      </span>
    </>
  );
}

/** Email link with a copy button, for use inside running text. */
export function CopyEmail({
  email,
  linkClassName,
}: {
  email: string;
  linkClassName: string;
}) {
  return (
    <span className="whitespace-nowrap">
      <a href={`mailto:${email}`} className={linkClassName}>
        {email}
      </a>
      <CopyButton
        text={email}
        label="email address"
        className="-mr-1 ml-1 align-[-0.45em]"
      />
    </span>
  );
}
