"use client";

import { useState, useEffect, FormEvent } from "react";
import { User, Heart, Pencil, Send, CheckCircle2 } from "lucide-react";
import { ORDINATION_DATA } from "@/data/ordination";

interface BlessingEntry {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}
const STARTER_BLESSINGS: BlessingEntry[] = [];

const STORAGE_KEY = "ordination_blessings_v2";
const SHEET_URL = ORDINATION_DATA.blessings.googleSheetUrl;

export function BlessingForm({
  heading,
  subtitle,
}: {
  heading: string;
  subtitle: string;
}) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [blessings, setBlessings] =
    useState<BlessingEntry[]>(STARTER_BLESSINGS);

  useEffect(() => {
    let localList: BlessingEntry[] = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        localList = JSON.parse(raw) as BlessingEntry[];
      }
    } catch {
      // Ignore storage errors
    }

    if (SHEET_URL) {
      fetch(SHEET_URL)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data?.blessings) && data.blessings.length > 0) {
            setBlessings(
              [...data.blessings, ...localList, ...STARTER_BLESSINGS].slice(
                0,
                12
              )
            );
          } else if (localList.length > 0) {
            setBlessings([...localList, ...STARTER_BLESSINGS].slice(0, 12));
          }
        })
        .catch(() => {
          if (localList.length > 0) {
            setBlessings([...localList, ...STARTER_BLESSINGS].slice(0, 12));
          }
        });
    } else if (localList.length > 0) {
      setBlessings([...localList, ...STARTER_BLESSINGS].slice(0, 12));
    }
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim() || submitting) return;

    setSubmitting(true);

    const entry: BlessingEntry = {
      id: `${Date.now()}`,
      name: name.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing: BlessingEntry[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing]));
    } catch {
      // Ignore storage errors
    }

    if (SHEET_URL) {
      try {
        await fetch(SHEET_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            name: entry.name,
            message: entry.message,
            createdAt: entry.createdAt,
          }),
        });
      } catch {
        // Local fallback already saved
      }
    }

    setBlessings((prev) => [entry, ...prev].slice(0, 12));
    setSubmitted(true);
    setSubmitting(false);
    setName("");
    setMessage("");
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="font-display text-3xl sm:text-4xl tracking-[0.12em] text-gold-dark font-medium">
          {heading}
        </h3>
        <div className="flex items-center justify-center gap-3 my-2">
          <span className="w-14 h-px bg-gold/45" />
          <span className="text-gold-dark text-xs font-serif">+</span>
          <span className="w-14 h-px bg-gold/45" />
        </div>
        <p className="font-serif text-sm sm:text-base text-sepia-muted">
          {subtitle}
        </p>
      </div>

      {submitted ? (
        <div className="text-center py-5 px-4 space-y-3 bg-parchment-light/70 rounded-xl border border-gold/30">
          <CheckCircle2 className="w-10 h-10 text-gold mx-auto" />
          <p className="font-display text-lg tracking-wider text-sepia">
            BLESSING RECEIVED
          </p>
          <p className="font-serif text-base text-sepia-muted">
            Thank you for your prayers and blessing.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-sans uppercase tracking-[0.18em] text-gold-dark hover:text-sepia underline underline-offset-4 cursor-pointer"
          >
            Send Another Blessing
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="relative">
            <User className="w-4 h-4 text-gold-dark absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              aria-label="Your Name"
              className="w-full rounded-lg bg-parchment-light/85 border border-gold/30 pl-10 pr-3.5 py-2.5 text-sm font-serif text-sepia placeholder:text-sepia-muted/75 focus:outline-none focus:border-gold shadow-inner"
            />
          </div>

          <div className="relative">
            <Pencil className="w-3.5 h-3.5 text-gold-dark absolute left-3.5 top-3.5 pointer-events-none" />
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your blessing or prayer intention..."
              aria-label="Write your blessing or prayer intention"
              className="w-full rounded-lg bg-parchment-light/85 border border-gold/30 pl-10 pr-3.5 py-2.5 text-sm font-serif text-sepia placeholder:text-sepia-muted/75 focus:outline-none focus:border-gold shadow-inner resize-none"
            />
          </div>

          <div className="pt-1 text-center">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-dark disabled:opacity-60 text-white font-serif text-sm tracking-wide px-9 py-2.5 shadow-sm transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? "Sending..." : "Send Blessing"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Recent Blessings Wall */}
      <div className="pt-2 border-t border-gold/25">
        <div className="flex items-center justify-center gap-1.5 mb-3">
          <Heart className="w-3.5 h-3.5 text-gold-dark" />
          <span className="font-display text-[11px] tracking-[0.2em] text-sepia-muted uppercase">
            Prayers &amp; Blessings Wall
          </span>
        </div>
        <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
          {blessings.map((item) => (
            <div
              key={item.id}
              className="rounded-lg bg-parchment-light/70 border border-gold/20 px-4 py-2.5"
            >
              <p className="font-serif italic text-sm text-sepia leading-snug">
                &ldquo;{item.message}&rdquo;
              </p>
              <div className="mt-1 text-[11px] font-serif text-right">
                <span className="font-semibold text-gold-dark">
                  — {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
