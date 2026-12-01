"use client";

import { useRef, useState } from "react";

/**
 * X returns 403 for this file when the request carries the site as its referrer.
 * Fetch it without a referrer, then play the local copy.
 */
export function BlogVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster?: string | null;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const startedRef = useRef(false);
  const [phase, setPhase] = useState<"idle" | "loading" | "ready" | "failed">("idle");

  async function play() {
    const video = videoRef.current;
    if (!video || startedRef.current) return;
    startedRef.current = true;
    setPhase("loading");
    try {
      const response = await fetch(src, { referrerPolicy: "no-referrer" });
      if (!response.ok) throw new Error(String(response.status));
      video.src = URL.createObjectURL(await response.blob());
      setPhase("ready");
      await video.play();
    } catch {
      startedRef.current = false;
      setPhase("failed");
    }
  }

  return (
    <div className="relative">
      <video
        ref={videoRef}
        className="aspect-video w-full"
        controls={phase === "ready"}
        playsInline
        preload="none"
        poster={poster ?? undefined}
        aria-label={label}
      />
      {phase === "ready" ? null : (
        <button
          type="button"
          className="absolute inset-0 grid place-items-center"
          onClick={() => void play()}
          aria-label={phase === "failed" ? "Try playing the video again" : `Play ${label}`}
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-black">
            {phase === "loading" ? (
              <span className="text-[10px] font-semibold uppercase tracking-wider">Wait</span>
            ) : phase === "failed" ? (
              <span className="text-[10px] font-semibold uppercase tracking-wider">Retry</span>
            ) : (
              <span className="ml-1 text-xl leading-none" aria-hidden>
                ▶
              </span>
            )}
          </span>
        </button>
      )}
    </div>
  );
}
