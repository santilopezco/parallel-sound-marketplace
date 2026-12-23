"use client";

import { useEffect, useRef, useState } from "react";
import peaks from "@/lib/peaks.json";

/** Reproductor con la onda real del audio. Se puede hacer clic en cualquier punto. */
export function SoundPlayer({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const bars = (peaks as Record<string, number[]>)[src] ?? Array<number>(72).fill(0.4);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const time = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    a.addEventListener("timeupdate", time);
    a.addEventListener("play", on);
    a.addEventListener("pause", off);
    a.addEventListener("ended", off);
    return () => {
      a.removeEventListener("timeupdate", time);
      a.removeEventListener("play", on);
      a.removeEventListener("pause", off);
      a.removeEventListener("ended", off);
    };
  }, []);

  function play() {
    const a = ref.current;
    if (!a) return;
    document.querySelectorAll("audio").forEach((el) => el !== a && el.pause());
    a.play().catch(() => setPlaying(false));
  }

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const a = ref.current;
    if (!a) return;
    const box = e.currentTarget.getBoundingClientRect();
    const at = (e.clientX - box.left) / box.width;
    if (a.duration) a.currentTime = at * a.duration;
    play();
  }

  return (
    <div className="flex min-w-0 items-center gap-3">
      <button
        onClick={() => (playing ? ref.current?.pause() : play())}
        aria-label={playing ? `Pausar ${title}` : `Escuchar ${title}`}
        className="grid size-12 shrink-0 place-items-center rounded-full bg-sonidos text-ink"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
          <path d={playing ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M8 4v16l12-8z"} />
        </svg>
      </button>
      <div onClick={seek} className="flex h-12 min-w-0 flex-1 cursor-pointer items-center gap-[2px]" aria-hidden>
        {bars.map((v, i) => (
          <span key={i} className={`min-w-0 flex-1 rounded-full ${i / bars.length < progress ? "bg-signal" : "bg-current opacity-45"}`} style={{ height: `${v * 100}%` }} />
        ))}
      </div>
      <audio ref={ref} src={src} preload="none" />
    </div>
  );
}
