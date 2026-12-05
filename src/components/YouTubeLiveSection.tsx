"use client";

import { useEffect, useState } from "react";
import { Lock, Unlock, ArrowUpRight } from "lucide-react";

interface YouTubeLiveSectionProps {
  youtubeLiveUrl: string;
  targetISO: string;
  displayDate: string;
  displayTime: string;
}

function YouTubeLogo({ className = "w-7 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect width="28" height="20" rx="5" fill="#FF0000" />
      <path d="M11.5 6L18.5 10L11.5 14V6Z" fill="#FFFFFF" />
    </svg>
  );
}

function getUnlockCountdown(targetISO: string) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { unlocked: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    unlocked: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function YouTubeLiveSection({
  youtubeLiveUrl,
  targetISO,
  displayDate,
  displayTime,
}: YouTubeLiveSectionProps) {
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState(() => getUnlockCountdown(targetISO));

  useEffect(() => {
    setMounted(true);
    setState(getUnlockCountdown(targetISO));
    const timer = setInterval(() => {
      setState(getUnlockCountdown(targetISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetISO]);

  const isUnlocked = mounted && state.unlocked;

  return (
    <section id="live-stream" className="py-8 sm:py-12 px-5 sm:px-10">
      <div className="max-w-3xl mx-auto">
        <div className="rounded-2xl bg-parchment-light/75 border border-gold/50 p-6 sm:p-10 shadow-[0_12px_32px_rgba(120,90,45,0.1)] text-center space-y-4">
          {/* YouTube Logo + Status Badge */}
          <div className="flex flex-col items-center gap-2.5">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-parchment-light border border-gold/40 px-4 py-1.5 shadow-2xs">
              <YouTubeLogo className="w-6 h-4" />
              <span className="font-display text-[10px] sm:text-xs tracking-[0.2em] text-sepia font-semibold uppercase">
                YouTube Live Stream
              </span>
              {isUnlocked ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-600 text-white px-2 py-0.5 text-[9px] font-sans font-semibold tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Live
                </span>
              ) : (
                <Lock className="w-3.5 h-3.5 text-gold-dark" />
              )}
            </div>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl tracking-[0.14em] text-gold-dark font-semibold uppercase">
            {isUnlocked ? "Watch Live on YouTube" : "Live Stream Unlocks on Ordination Day"}
          </h2>

          <p className="font-serif text-base sm:text-lg text-sepia-muted max-w-xl mx-auto leading-relaxed">
            For loved ones unable to attend in person, the Sacred Ordination
            &amp; First Holy Qurbana will be streamed live on{" "}
            <span className="text-sepia font-semibold">
              {displayDate} at {displayTime}
            </span>
            .
          </p>

          {/* Gamified Lock / Unlock Action */}
          <div className="pt-2 flex flex-col items-center gap-3">
            {isUnlocked ? (
              <a
                href={youtubeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold hover:bg-gold-dark text-white px-8 py-3 font-serif text-base sm:text-lg font-medium tracking-wide transition-colors shadow-md"
              >
                <Unlock className="w-4 h-4" />
                <span>Watch Live on YouTube</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/55 bg-parchment-deep/45 text-sepia-muted px-7 py-3 font-serif text-sm sm:text-base font-medium cursor-not-allowed select-none">
                  <Lock className="w-4 h-4 text-gold-dark" />
                  <span>Unlocks on 26 December 2026 · 9:30 AM</span>
                </div>
                {mounted && (
                  <p className="font-display text-[11px] tracking-[0.2em] text-gold-dark uppercase">
                    Unlocks in {state.days}d {String(state.hours).padStart(2, "0")}h{" "}
                    {String(state.minutes).padStart(2, "0")}m{" "}
                    {String(state.seconds).padStart(2, "0")}s
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

