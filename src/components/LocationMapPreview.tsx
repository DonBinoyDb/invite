interface LocationMapPreviewProps {
  embedQuery: string;
  title: string;
}

export function LocationMapPreview({
  embedQuery,
  title,
}: LocationMapPreviewProps) {
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    embedQuery
  )}&output=embed`;

  return (
    <div className="mt-3 w-full max-w-[280px] sm:max-w-[300px] mx-auto rounded-xl overflow-hidden border border-gold/45 bg-parchment-light/80 shadow-[0_6px_18px_rgba(120,90,45,0.12)]">
      <iframe
        title={title}
        src={embedSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-36 sm:h-40 border-0"
      />
    </div>
  );
}

