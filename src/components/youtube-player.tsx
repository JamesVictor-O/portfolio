"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  youtubeId: string;
  title: string;
  /** Seconds into the video to start from. */
  start?: number;
  /** Still image in /public to show before playing. Defaults to YouTube's. */
  poster?: string;
};

/**
 * Shows the video's thumbnail with a play button. The YouTube player only
 * loads when the visitor presses play, so the page stays fast and the poster
 * always shows, even where the player is slow or blocked.
 */
export function YouTubePlayer({ youtubeId, title, start, poster }: Props) {
  const [playing, setPlaying] = useState(false);

  const params = new URLSearchParams({ autoplay: "1", rel: "0" });
  if (start) params.set("start", String(start));

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-ink">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?${params}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 grid size-full cursor-pointer place-items-center"
        >
          <Image
            src={
              poster ?? `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`
            }
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
          <span className="relative grid size-16 place-items-center rounded-full bg-ink/85 text-paper transition-transform duration-200 group-hover:scale-105 sm:size-20">
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="ml-1 size-7 sm:size-8"
            >
              <path
                fill="currentColor"
                d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z"
              />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
