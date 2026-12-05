const MOTES = [
  { left: "12%", top: "78%", size: 6, duration: "9s", delay: "0s" },
  { left: "22%", top: "64%", size: 4, duration: "11s", delay: "1.5s" },
  { left: "34%", top: "82%", size: 7, duration: "10s", delay: "3s" },
  { left: "44%", top: "55%", size: 5, duration: "12s", delay: "0.8s" },
  { left: "58%", top: "72%", size: 6, duration: "9.5s", delay: "2.2s" },
  { left: "68%", top: "48%", size: 4, duration: "13s", delay: "4s" },
  { left: "77%", top: "76%", size: 7, duration: "10.5s", delay: "1.1s" },
  { left: "86%", top: "62%", size: 5, duration: "11.5s", delay: "2.8s" },
  { left: "16%", top: "42%", size: 5, duration: "12.5s", delay: "3.5s" },
  { left: "52%", top: "36%", size: 4, duration: "14s", delay: "0.4s" },
  { left: "72%", top: "30%", size: 6, duration: "11s", delay: "4.6s" },
  { left: "30%", top: "28%", size: 4, duration: "13.5s", delay: "2s" },
];

export function CathedralMotes({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {MOTES.map((mote, index) => (
        <span
          key={index}
          className="absolute rounded-full animate-mote"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDuration: mote.duration,
            animationDelay: mote.delay,
            background:
              "radial-gradient(circle, rgba(255,244,210,0.95) 0%, rgba(212,179,119,0.55) 55%, transparent 100%)",
            boxShadow: "0 0 8px rgba(212, 179, 119, 0.45)",
          }}
        />
      ))}
    </div>
  );
}

