"use client";

import { useEffect, useRef } from "react";
import type { FileVideo } from "@/content/projects";

type Props = FileVideo & {
  /**
   * Inside a link card: no controls, hidden from screen readers (the card's
   * text names the project) and clicks pass through to the link.
   */
  decorative?: boolean;
};

/**
 * Muted video on a loop. It plays while on screen and pauses when scrolled
 * away. With reduced motion it never starts by itself: it waits on the poster.
 */
export function DemoVideo({ src, poster, label, decorative = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Autoplay can be refused (e.g. data saver); the poster stays up.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      {...(decorative
        ? { "aria-hidden": true, tabIndex: -1 }
        : { "aria-label": label, controls: true })}
      className={`block aspect-video w-full bg-ink object-cover ${
        decorative ? "pointer-events-none" : ""
      }`}
    />
  );
}
