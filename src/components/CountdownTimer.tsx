"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function CountdownTimer({ targetISO }: { targetISO: string }) {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(targetISO)
  );

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft(targetISO));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetISO]);

  if (mounted && timeLeft.isPast) {
    return (
      <p className="font-serif italic text-xl text-sepia text-center">
        Deo Gratias — The Sacred Ordination has taken place.
      </p>
    );
  }

  const units = [
    { label: "DAYS", value: mounted ? timeLeft.days : 18 },
    { label: "HOURS", value: mounted ? timeLeft.hours : 7 },
    { label: "MINUTES", value: mounted ? timeLeft.minutes : 24 },
    { label: "SECONDS", value: mounted ? timeLeft.seconds : 36 },
  ];

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6 max-w-2xl mx-auto">
      <span
        aria-hidden="true"
        className="hidden sm:block flex-1 h-px bg-gradient-to-r from-transparent to-gold/55"
      />
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 w-full max-w-md shrink-0">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-lg bg-gradient-to-b from-parchment-light/95 to-parchment-deep/75 border border-gold/30 py-3 sm:py-3.5 px-2 text-center shadow-[0_6px_18px_rgba(120,90,45,0.12)]"
          >
            <div className="font-display text-2xl sm:text-4xl text-sepia font-medium tabular-nums leading-none">
              {String(unit.value).padStart(2, "0")}
            </div>
            <div className="font-sans text-[9px] sm:text-[10px] tracking-[0.22em] text-sepia-muted mt-2 font-medium">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
      <span
        aria-hidden="true"
        className="hidden sm:block flex-1 h-px bg-gradient-to-l from-transparent to-gold/55"
      />
    </div>
  );
}
