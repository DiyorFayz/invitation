"use client";

import { useRef, useState } from "react";
import { Music, Pause, Play, Volume2 } from "lucide-react";

interface AudioPlayerProps {
  musicUrl?: string | null;
  variant?: "dark" | "light" | "gold" | "emerald" | "velvet";
}

function AudioPlayerInner({
  musicUrl,
  variant = "gold",
}: {
  musicUrl: string;
  variant: NonNullable<AudioPlayerProps["variant"]>;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
    }
  };

  const themeClass = {
    dark: "bg-zinc-900/90 border-zinc-700 text-zinc-100",
    light: "bg-white/90 border-amber-200 text-amber-950",
    gold: "bg-amber-950/75 border-amber-400/40 text-amber-100",
    emerald: "bg-emerald-950/80 border-amber-300/40 text-emerald-50",
    velvet: "bg-rose-950/80 border-amber-400/40 text-amber-50",
  }[variant];

  return (
    <div className="w-full">
      <audio
        ref={audioRef}
        src={musicUrl}
        loop
        onEnded={() => setIsPlaying(false)}
      />
      <button
        type="button"
        onClick={togglePlay}
        className={`w-full flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md transition active:scale-[0.99] shadow-sm ${themeClass}`}
      >
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
            {isPlaying ? (
              <Volume2 className="h-4 w-4 animate-pulse" />
            ) : (
              <Music className="h-4 w-4" />
            )}
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold tracking-wide">
              {isPlaying ? "Musiqa ijro etilmoqda" : "To‘y ohangini tinglash"}
            </p>
            <p className="text-[11px] opacity-70">
              {isPlaying ? "To‘xtatish uchun bosing" : "Fon musiqasini yoqish"}
            </p>
          </div>
        </div>

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow">
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
          )}
        </span>
      </button>
    </div>
  );
}

export function AudioPlayer({ musicUrl, variant = "gold" }: AudioPlayerProps) {
  if (!musicUrl) return null;
  return <AudioPlayerInner key={musicUrl} musicUrl={musicUrl} variant={variant} />;
}
