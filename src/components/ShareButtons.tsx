"use client";

import { useState } from "react";
import { Share2, Link as LinkIcon, Check, MessageCircle } from "lucide-react";

export function ShareButtons() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  }

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    handleCopy();
  }

  function handleWhatsApp() {
    const text = encodeURIComponent(
      `You are cordially invited to the Priestly Ordination! ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={handleWhatsApp}
        aria-label="Share via WhatsApp"
        className="w-9 h-9 rounded-full bg-sepia/55 hover:bg-sepia/80 border border-parchment-light/60 text-parchment-light flex items-center justify-center transition-colors cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share invitation"
        className="w-9 h-9 rounded-full bg-sepia/55 hover:bg-sepia/80 border border-parchment-light/60 text-parchment-light flex items-center justify-center transition-colors cursor-pointer"
      >
        <Share2 className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy invitation link"
        className="w-9 h-9 rounded-full bg-sepia/55 hover:bg-sepia/80 border border-parchment-light/60 text-parchment-light flex items-center justify-center transition-colors cursor-pointer"
      >
        {copied ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}
      </button>
    </div>
  );
}

