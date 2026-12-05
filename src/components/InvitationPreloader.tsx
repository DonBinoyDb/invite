"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Volume2, VolumeX } from "lucide-react";

export function InvitationPreloader() {
  const [opening, setOpening] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!dismissed) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [dismissed]);

  function handleOpen() {
    if (opening || dismissed) return;

    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.55;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    setOpening(true);
    setTimeout(() => {
      setDismissed(true);
    }, 1050);
  }

  function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.volume = 0.55;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  return (
    <>
      {/* Persistent Background Music Player */}
      <audio ref={audioRef} src="/bgmusic.mp3" loop preload="auto" />

      {/* Split Preloader Overlay */}
      {!dismissed && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Touch to open ordination invitation"
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpen();
            }
          }}
          className="fixed inset-0 z-50 cursor-pointer select-none overflow-hidden"
        >
          {/* Left Split Panel with Parchment Background & preload1.png anchored to bottom */}
          <div
            className={`absolute inset-y-0 left-0 w-1/2 parchment-canvas flex items-end justify-end overflow-hidden transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)] ${
              opening ? "-translate-x-full" : "translate-x-0"
            }`}
          >
            <div
              className="relative flex items-end justify-end"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
                maskComposite: "intersect",
              }}
            >
              <Image
                src="/Ordination_Assets/preload1.png"
                alt="Invitation cover left"
                width={700}
                height={1000}
                priority
                className="h-[72vh] sm:h-[84vh] w-auto max-w-none object-contain object-bottom"
              />
            </div>
          </div>

          {/* Right Split Panel with Parchment Background & preload.png anchored to bottom */}
          <div
            className={`absolute inset-y-0 right-0 w-1/2 parchment-canvas flex items-end justify-start overflow-hidden transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)] ${
              opening ? "translate-x-full" : "translate-x-0"
            }`}
          >
            <div
              className="relative flex items-end justify-start"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to left, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to left, transparent 0%, black 22%, black 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
                maskComposite: "intersect",
              }}
            >
              <Image
                src="/Ordination_Assets/preload.png"
                alt="Invitation cover right"
                width={700}
                height={1000}
                priority
                className="h-[72vh] sm:h-[84vh] w-auto max-w-none object-contain object-bottom"
              />
            </div>
          </div>

          {/* Touch to Continue Prompt */}
          <div
            className={`pointer-events-none absolute inset-x-0 top-10 sm:top-12 z-20 flex justify-center px-4 transition-all duration-500 ${
              opening ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
            }`}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-parchment-light/90 px-6 py-2 shadow-sm animate-pulse">
              <span className="w-2 h-2 rounded-full bg-gold-dark" />
              <span className="font-display text-[11px] sm:text-xs tracking-[0.22em] text-sepia font-medium uppercase">
                Touch to Continue
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Music Toggle after Preloader Opens */}
      {dismissed && (
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isPlaying ? "Pause background music" : "Play background music"}
          className="fixed top-5 right-5 z-40 w-11 h-11 rounded-full bg-parchment-light/90 backdrop-blur-sm border border-gold/55 text-gold-dark hover:bg-gold hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5" />
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </button>
      )}
    </>
  );
}
