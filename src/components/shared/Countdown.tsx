"use client";

import { useEffect, useState } from "react";

interface CountdownProps {
  targetDate: string;
  variant?: "ivory" | "gold" | "emerald" | "champagne" | "velvet" | "botanical" | "cinema";
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

function calcTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    finished: false,
  };
}

const VARIANT_STYLES: Record<
  NonNullable<CountdownProps["variant"]>,
  { box: string; number: string; label: string }
> = {
  ivory: {
    box: "bg-white/80 border border-stone-300 text-stone-800",
    number: "text-stone-900",
    label: "text-stone-500",
  },
  gold: {
    box: "bg-white/10 backdrop-blur-md border border-amber-400/30 text-amber-100",
    number: "text-amber-300",
    label: "text-amber-100/70",
  },
  emerald: {
    box: "bg-emerald-950/60 backdrop-blur-md border border-amber-300/35 text-emerald-50",
    number: "text-amber-300",
    label: "text-emerald-200/80",
  },
  champagne: {
    box: "bg-white/75 backdrop-blur-sm border border-amber-200 text-amber-950",
    number: "text-amber-900",
    label: "text-amber-700/80",
  },
  velvet: {
    box: "bg-rose-950/60 backdrop-blur-md border border-amber-400/30 text-amber-50",
    number: "text-amber-300",
    label: "text-rose-200/75",
  },
  botanical: {
    box: "bg-emerald-900/50 backdrop-blur-md border border-emerald-300/30 text-emerald-50",
    number: "text-emerald-200",
    label: "text-emerald-200/70",
  },
  cinema: {
    box: "bg-zinc-900/80 backdrop-blur-md border border-amber-400/25 text-zinc-100",
    number: "text-amber-400",
    label: "text-zinc-400",
  },
};

export function Countdown({ targetDate, variant = "gold" }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calcTimeLeft(targetDate)
  );

  useEffect(() => {
    const init = setTimeout(() => {
      setTimeLeft(calcTimeLeft(targetDate));
    }, 0);
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft(targetDate));
    }, 1000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, [targetDate]);

  const styles = VARIANT_STYLES[variant];
  const items = [
    { value: timeLeft.days, label: "Kun" },
    { value: timeLeft.hours, label: "Soat" },
    { value: timeLeft.minutes, label: "Daqiqa" },
    { value: timeLeft.seconds, label: "Soniya" },
  ];

  if (timeLeft.finished) {
    return (
      <div className={`rounded-2xl px-4 py-3 text-center text-sm font-medium ${styles.box}`}>
        Baxtli kun boshlandi! Sizni kutib qolamiz.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2">
      {items.map((item) => (
        <div
          key={item.label}
          className={`flex flex-col items-center justify-center rounded-2xl py-3 px-1 shadow-sm ${styles.box}`}
        >
          <span className={`font-serif text-2xl font-bold tabular-nums ${styles.number}`}>
            {String(item.value).padStart(2, "0")}
          </span>
          <span className={`mt-0.5 text-[10px] uppercase tracking-wider ${styles.label}`}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
