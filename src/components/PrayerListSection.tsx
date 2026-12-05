import Image from "next/image";

interface BilingualItem {
  en: string;
  ml: string;
}

interface PrayerListSectionProps {
  id: string;
  title: string;
  items: BilingualItem[];
  bannerItem?: BilingualItem;
  columns?: 2 | 3;
}

export function PrayerListSection({
  id,
  title,
  items,
  bannerItem,
  columns = 3,
}: PrayerListSectionProps) {
  const gridColsClass =
    columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id={id} className="relative w-full py-6 sm:py-10 overflow-hidden">
      {/* Desktop/Tablet Full-Width Ornate Arch Frame (bg.webp) with soft top/bottom parchment fade */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 z-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)",
        }}
      >
        <Image
          src="/prayers-assets/bg.webp"
          alt=""
          fill
          className="object-fill"
        />
      </div>

      {/* Content Container (on mobile uses clean parchment card; on md+ sits inside bg.webp arch) */}
      <div className="relative z-10 max-w-6xl mx-3 sm:mx-6 md:mx-auto rounded-2xl md:rounded-none bg-parchment-light/85 md:bg-transparent border border-gold/45 md:border-0 shadow-sm md:shadow-none px-4 sm:px-8 md:px-16 lg:px-20 pt-8 md:pt-28 lg:pt-32 pb-10 md:pb-28">
        {/* Top Dove & Flanked Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-1.5">
            <Image
              src="/Ordination_Assets/04_Dove.png"
              alt=""
              width={76}
              height={62}
              className="w-11 sm:w-14 h-auto object-contain drop-shadow-xs"
            />
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="w-8 sm:w-20 h-px bg-gold/65" />
            <h2 className="font-display text-lg sm:text-2xl md:text-3xl tracking-[0.16em] text-sepia font-semibold uppercase">
              {title}
            </h2>
            <span className="w-8 sm:w-20 h-px bg-gold/65" />
          </div>

          <div className="flex justify-center mt-1.5">
            <Image
              src="/Ordination_Assets/16_Ornamental_Divider.png"
              alt=""
              width={200}
              height={32}
              className="w-36 sm:w-44 h-auto object-contain opacity-85"
            />
          </div>
        </div>

        {/* All Name Cards using namecard.png (generous padding so text stays well inside the gold border) */}
        <div className={`grid ${gridColsClass} gap-3 sm:gap-4`}>
          {items.map((item, index) => (
            <div
              key={index}
              className="relative w-full min-h-[118px] sm:min-h-[132px] flex items-center justify-center px-9 sm:px-11 py-6 sm:py-7"
            >
              <Image
                src="/prayers-assets/namecard.png"
                alt=""
                fill
                className="object-fill pointer-events-none select-none drop-shadow-xs"
              />
              <div className="relative z-10 text-center">
                <p className="font-serif text-[12px] sm:text-[13px] md:text-[14px] text-sepia font-semibold leading-tight">
                  {item.en}
                </p>
                <p className="font-[family-name:var(--font-malayalam)] text-[10px] sm:text-[10.5px] text-sepia-muted mt-0.5 leading-tight">
                  {item.ml}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Scalloped Gold Namecard Banner */}
        {bannerItem && (
          <div className="mt-6 sm:mt-8 flex justify-center">
            <div className="relative w-full max-w-2xl min-h-[110px] sm:min-h-[124px] flex items-center justify-center gap-2 sm:gap-4 px-10 sm:px-16 py-6">
              <Image
                src="/prayers-assets/namecard.png"
                alt=""
                fill
                className="object-fill pointer-events-none select-none drop-shadow-sm"
              />
              <Image
                src="/Ordination_Assets/15_Gold_Laurel.png"
                alt=""
                width={36}
                height={52}
                className="hidden sm:block relative z-10 w-5 h-auto object-contain -scale-x-100 opacity-85 shrink-0"
              />
              <div className="relative z-10 text-center">
                <p className="font-serif text-xs sm:text-base md:text-lg text-sepia font-semibold leading-snug">
                  {bannerItem.en}
                </p>
                <p className="font-[family-name:var(--font-malayalam)] text-[10px] sm:text-xs text-sepia-muted mt-0.5 leading-snug">
                  {bannerItem.ml}
                </p>
              </div>
              <Image
                src="/Ordination_Assets/15_Gold_Laurel.png"
                alt=""
                width={36}
                height={52}
                className="hidden sm:block relative z-10 w-5 h-auto object-contain opacity-85 shrink-0"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
