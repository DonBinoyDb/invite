"use client";

import { useState, useEffect, FormEvent } from "react";
import {
  User,
  Sparkles,
  Heart,
  Pencil,
  Send,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

interface BlessingEntry {
  id: string;
  name: string;
  offering: string;
  message: string;
  createdAt: string;
}

const OFFERING_OPTIONS = [
  "Holy Mass Offered",
  "Rosary / Chaplet",
  "Eucharistic Adoration",
  "Personal Prayer & Blessing",
];

const STARTER_BLESSINGS: BlessingEntry[] = [
  {
    id: "seed-1",
    name: "Sr. Teresa & Community",
    offering: "Holy Mass Offered",
    message:
      "May the Good Shepherd always hold you close to His Sacred Heart. Our community is praying for you.",
    createdAt: "2026-12-01T10:00:00Z",
  },
  {
    id: "seed-2",
    name: "John & Anitha Varghese",
    offering: "Rosary / Chaplet",
    message:
      "Heartfelt congratulations and prayers as you step onto the altar of the Lord!",
    createdAt: "2026-12-02T14:30:00Z",
  },
];

const STORAGE_KEY = "ordination_blessings_v1";

export function BlessingForm({
  heading,
  subtitle,
}: {
  heading: string;
  subtitle: string;
}) {
  const [name, setName] = useState("");
  const [offering, setOffering] = useState(OFFERING_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [blessings, setBlessings] = useState<BlessingEntry[]>(STARTER_BLESSINGS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BlessingEntry[];
        if (parsed.length > 0) {
          setBlessings([...parsed, ...STARTER_BLESSINGS].slice(0, 6));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const entry: BlessingEntry = {
      id: `${Date.now()}`,
      name: name.trim(),
      offering,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing: BlessingEntry[] = raw ? JSON.parse(raw) : [];
      const updated = [entry, ...existing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    setBlessings((prev) => [entry, ...prev].slice(0, 6));
    setSubmitted(true);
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
            Thank you for your prayers and spiritual bouquet.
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
              <Sparkles className="w-4 h-4 text-gold-dark absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={offering}
                onChange={(e) => setOffering(e.target.value)}
                aria-label="Spiritual Offering"
                className="w-full appearance-none rounded-lg bg-parchment-light/85 border border-gold/30 pl-10 pr-9 py-2.5 text-sm font-serif text-sepia focus:outline-none focus:border-gold shadow-inner cursor-pointer"
              >
                {OFFERING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-sepia-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="relative">
            <Pencil className="w-3.5 h-3.5 text-gold-dark absolute left-3.5 top-3.5 pointer-events-none" />
            <textarea
              rows={2}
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
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-dark text-white font-serif text-sm tracking-wide px-9 py-2.5 shadow-sm transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Blessing</span>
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
              <div className="mt-1 flex items-center justify-between text-[11px] font-serif">
                <span className="font-semibold text-gold-dark">
                  — {item.name}
                </span>
                <span className="text-sepia-muted">{item.offering}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

