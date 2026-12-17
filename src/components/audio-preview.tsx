"use client";

import { useEffect, useRef, useState } from "react";

/** Reproductor de preview para sonidos digitales. */
export function AudioPreview({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    const onEnd = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  function toggle() {
    const a = ref.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      // Pausar cualquier otro preview que esté sonando
      document.querySelectorAll("audio").forEach((el) => el !== a && el.pause());
      void a.play();
      setPlaying(true);
    }
  }

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <button
        onClick={toggle}
        aria-label={playing ? `Pausar ${title}` : `Escuchar ${title}`}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-black transition hover:scale-105"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
        )}
      </button>
      <div className="flex-1">
        <p className="text-sm font-medium">Preview</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-gradient-to-r from-rose-500 to-blue-500" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
      <audio ref={ref} src={src} preload="none" />
    </div>
  );
}
