"use client";
import { useState } from "react";

// One frame, several recordings: tabs pick which one plays (no tabs when there is only one).
export function VideoTabs({ videos, poster, title }: { videos: { src: string; label: string }[]; poster?: string; title: string }) {
  const [i, setI] = useState(0);
  const v = videos[i];
  return (
    <div className="mx-auto max-w-5xl">
      <video
        key={v.src}
        src={v.src}
        poster={i === 0 ? poster : undefined}
        autoPlay
        loop
        muted
        playsInline
        controls
        preload="metadata"
        aria-label={`${v.label}: ${title}`}
        className="block aspect-[16/10] w-full rounded-2xl bg-ink object-cover object-top"
      />
      {videos.length > 1 && (
        <div role="tablist" aria-label="Recordings" className="mt-4 flex flex-wrap justify-center gap-2">
          {videos.map((x, j) => (
            <button
              key={x.src}
              role="tab"
              aria-selected={j === i}
              onClick={() => setI(j)}
              className={`min-h-[44px] rounded-2xl border px-5 text-sm font-semibold transition-colors ${j === i ? "border-ink bg-ink text-paper" : "border-ink/20 bg-paper text-navy hover:border-ink"}`}
            >
              {x.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
