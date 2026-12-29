"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FileVideo } from "@/content/projects";

type Props = FileVideo & {
  /**
   * Inside a link card: no controls, hidden from screen readers (the card's
   * text names the project) and clicks pass through to the link.
   */
  decorative?: boolean;
  /** Load the poster straight away. Set only for the first one on a page. */
  preload?: boolean;
  /** The poster's display width, for picking an image size. */
  sizes?: string;
};

/**
 * Muted video on a loop, shown over its poster.
 *
 * Videos are the heaviest thing on the site, so nothing is fetched until the
 * video is about a screen away, and phones get a smaller copy. The poster is
 * an optimised image that is there from the start. Once loaded, the video
 * plays while on screen and pauses when scrolled away. With reduced motion or data saver on, a
 * decorative video never loads: the poster stays. One with controls still
 * loads when near, so it can be played by hand.
 */
export function DemoVideo({
  src,
  mobileSrc,
  poster,
  label,
  decorative = false,
  preload = false,
  sizes = "(min-width: 1024px) 976px, 100vw",
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  // The file to load: none until the video is near, then a phone-sized
  // copy on narrow screens.
  const [source, setSource] = useState<string>();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData === true;
    const still =
      saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still && decorative) return;

    // Start fetching a screen early, so it is ready when it scrolls in.
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const phone = window.matchMedia("(max-width: 640px)").matches;
        setSource(phone && mobileSrc ? mobileSrc : src);
        loader.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    loader.observe(video);

    if (still) return () => loader.disconnect();

    const player = new IntersectionObserver(
      ([entry]) => {
        // Autoplay can be refused; the poster stays up.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, [decorative, src, mobileSrc]);

  return (
    <div className="relative aspect-video w-full overflow-hidden">
      {poster && (
        <Image
          src={poster}
          alt=""
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      )}
      <video
        ref={ref}
        src={source}
        muted
        loop
        playsInline
        preload="none"
        {...(decorative
          ? { "aria-hidden": true, tabIndex: -1 }
          : { "aria-label": label, controls: true })}
        className={`absolute inset-0 block size-full object-cover ${
          decorative ? "pointer-events-none" : ""
        }`}
      />
    </div>
  );
}
