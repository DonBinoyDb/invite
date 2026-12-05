import Image from "next/image";
import { Calendar, Clock, ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { ORDINATION_DATA } from "@/data/ordination";
import { InvitationPreloader } from "@/components/InvitationPreloader";
import { CountdownTimer } from "@/components/CountdownTimer";
import { LocationMapPreview } from "@/components/LocationMapPreview";
import { YouTubeLiveSection } from "@/components/YouTubeLiveSection";
import { BishopSection } from "@/components/BishopSection";
import { BlessingForm } from "@/components/BlessingForm";
import { PrayerListSection } from "@/components/PrayerListSection";
import { ShareButtons } from "@/components/ShareButtons";
import { CathedralMotes } from "@/components/CathedralMotes";
import { ParallaxLayer } from "@/components/ParallaxLayer";

function ChurchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 text-gold-dark mx-auto"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2v4M10 4h4" />
      <path d="M12 6l-5 4v11h10V10l-5-4z" />
      <path d="M4 13l3-2v10H4v-8zM20 13l-3-2v10h3v-8z" />
      <path d="M10 21v-4a2 2 0 0 1 4 0v4" />
    </svg>
  );
}

function ToastGlassesIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="w-6 h-6 text-gold-dark mx-auto"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 6l3 7a3 3 0 0 0 5.6-1.5L13 5l-7 1z" />
      <path d="M10 15.5L8.5 22M6 22h5" />
      <path d="M22 6l-3 7a3 3 0 0 1-5.6-1.5L15 5l7 1z" />
      <path d="M18 15.5L19.5 22M17 22h5" />
    </svg>
  );
}

export default function HomePage() {
  const {
    hero,
    quote,
    venue,
    about,
    blessings,
    cordialWelcome,
    prayerfulWishes,
    hosts,
    footer,
  } = ORDINATION_DATA;

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <InvitationPreloader />
      <main className="flex-1">
        {/* SECTION 1: HERO BANNER WITH EXACT ORDINATION_ASSETS */}
        <section
          id="invitation"
          className="relative overflow-hidden"
        >
          {/* SVG clipPath for seamless S-wave bottom edge (reveals body parchment directly) */}
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <clipPath id="hero-wave-clip" clipPathUnits="objectBoundingBox">
                <path d="M0,0 L1,0 L1,0.90 C0.92,0.93 0.82,0.98 0.66,0.94 C0.40,0.88 0.22,0.99 0,0.93 Z" />
              </clipPath>
            </defs>
          </svg>

          {/* Clipped Hero Content Wrapper (starts flush at top:0 with zero gap above) */}
          <div
            className="relative w-full min-h-[740px] sm:min-h-[840px] flex items-end pt-10 pb-14 px-4 sm:px-10"
            style={{ clipPath: "url(#hero-wave-clip)" }}
          >
            {/* Full-bleed Hero Background with Scroll Parallax */}
            <ParallaxLayer speed={0.14} className="absolute inset-0 z-0">
              <Image
                src="/images/hero.jpg"
                alt="Sunlit Cathedral Interior"
                fill
                priority
                className="object-cover object-center"
              />
            </ParallaxLayer>

            {/* Floating Cathedral Sunbeam Motes */}
            <CathedralMotes className="z-[5]" />

            <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
            {/* Left Invitation Typography (pushed lower to sit cleanly below the monstrance in hero.jpg) */}
            <div className="lg:col-span-5 text-center pt-44 sm:pt-56 pb-14 sm:pb-18 px-2">
              <p className="font-display text-[10px] sm:text-xs tracking-[0.28em] text-sepia-muted uppercase">
                {hero.eyebrow}
              </p>

              {/* Embossed Priestly Ordination Title PNG */}
              <div className="mt-2 flex justify-center">
                <Image
                  src="/Ordination_Assets/17_Priestly_Ordination_Title.png"
                  alt="Priestly Ordination"
                  width={460}
                  height={150}
                  priority
                  className="w-72 sm:w-96 h-auto object-contain drop-shadow-xs"
                />
              </div>

              {/* ...and First Holy Qurbana */}
              <p className="font-serif italic text-2xl sm:text-3xl text-gold-dark font-semibold mt-1.5">
                {hero.subtitleQurbana}
              </p>

              {/* Candidate Name */}
              <p className="font-display text-lg sm:text-2xl tracking-[0.22em] text-sepia font-semibold mt-3">
                {hero.candidateName}
              </p>
              <p className="font-serif italic text-base sm:text-xl text-sepia-muted mt-0.5">
                {hero.candidateSubName}
              </p>

              {/* Gold Cross Divider */}
              <div className="flex items-center justify-center gap-3 my-3">
                <span className="w-16 sm:w-20 h-px bg-gold/60" />
                <Image
                  src="/Ordination_Assets/06_Gold_Cross.png"
                  alt=""
                  width={18}
                  height={18}
                  className="w-4 h-4 object-contain"
                />
                <span className="w-16 sm:w-20 h-px bg-gold/60" />
              </div>

              {/* Subtitle Plaque PNG */}
              <div className="flex justify-center">
                <Image
                  src="/Ordination_Assets/18_Subtitle.png"
                  alt="Called by God, Chosen to Serve."
                  width={380}
                  height={72}
                  priority
                  className="w-64 sm:w-80 h-auto object-contain"
                />
              </div>

              <div className="mt-5">
                <a
                  href="#blessings"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-parchment-light/80 hover:bg-parchment-light px-6 py-2 font-display text-[11px] tracking-[0.2em] text-sepia transition-colors shadow-xs"
                >
                  <span>{hero.ctaLabel}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gold-dark" />
                </a>
              </div>
            </div>

            {/* Right Praying Priest Cutout */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end relative">
              <Image
                src="/Ordination_Assets/01_Priest.png"
                alt="Deacon praying in white and gold vestments"
                width={780}
                height={760}
                priority
                className="w-[105%] sm:w-[580px] lg:w-[680px] xl:w-[760px] max-w-none h-auto object-contain drop-shadow-md relative z-10 translate-y-6"
              />
            </div>
            </div>
          </div>

          {/* Left & Right Corner Lily Bouquets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -left-6 z-20 hidden sm:block"
          >
            <Image
              src="/Ordination_Assets/10_Lily_Bouquet.png"
              alt=""
              width={220}
              height={150}
              className="w-44 sm:w-52 h-auto object-contain drop-shadow-sm"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -right-6 z-20 hidden sm:block"
          >
            <Image
              src="/Ordination_Assets/10_Lily_Bouquet.png"
              alt=""
              width={220}
              height={150}
              className="w-44 sm:w-52 h-auto object-contain -scale-x-100 drop-shadow-sm"
            />
          </div>

          {/* S-Wave Ribbon Stroke (no solid fill, so body parchment shows seamlessly) */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 z-20 pointer-events-none leading-none"
          >
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="w-full h-16 sm:h-24"
            >
              <path
                d="M0,36 C317,108 576,-24 950,48 C1180,96 1325,36 1440,0"
                fill="none"
                stroke="#faf2e4"
                strokeWidth="18"
                strokeOpacity="0.92"
              />
              <path
                d="M0,36 C317,108 576,-24 950,48 C1180,96 1325,36 1440,0"
                fill="none"
                stroke="#b58e4b"
                strokeWidth="1.4"
                strokeOpacity="0.45"
              />
            </svg>
          </div>
        </section>

        {/* SECTION 2: QUOTE, EVENT SUMMARY, CATHEDRAL & COUNTDOWN */}
        <section id="details" className="relative pt-2 pb-16 px-5 sm:px-10">
          {/* Right-edge zoomed & blended 03_Cathedral (no top clipping) */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute right-0 top-0 w-[44%] max-w-[560px] h-[420px] z-0 blend-mask-cathedral"
          >
            <Image
              src="/Ordination_Assets/03_Cathedral.png"
              alt="St. Mary's Church"
              fill
              className="object-cover object-center scale-115 opacity-92 sepia-[0.12]"
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Quote Column (Centered) */}
              <div className="lg:col-span-4 text-center px-2">
                <p className="font-serif italic text-xl sm:text-2xl text-sepia leading-snug">
                  <span
                    aria-hidden="true"
                    className="font-serif text-3xl text-gold/75 leading-none mr-1 align-top"
                  >
                    &ldquo;
                  </span>
                  {quote.text}
                </p>
                <p className="font-serif text-sm text-sepia-muted mt-2">
                  {quote.reference}
                </p>

                <div className="flex items-center justify-center gap-2.5 my-3.5">
                  <span className="w-10 h-px bg-gold/55" />
                  <span className="text-gold-dark text-xs font-serif">✦</span>
                  <span className="w-10 h-px bg-gold/55" />
                </div>

                <p className="font-serif text-base sm:text-lg text-sepia/90 leading-relaxed max-w-xs mx-auto">
                  {quote.invitationNote}
                </p>
              </div>

              {/* Mobile horizontal gold-cross divider between Quote & Venue */}
              <div className="lg:hidden flex items-center justify-center gap-3 my-2">
                <span className="w-16 h-px bg-gold/50" />
                <Image
                  src="/Ordination_Assets/06_Gold_Cross.png"
                  alt=""
                  width={18}
                  height={18}
                  className="w-4 h-4 object-contain"
                />
                <span className="w-16 h-px bg-gold/50" />
              </div>

              {/* Center Date / Time / Venue Column with Vertical Divider */}
              <div className="lg:col-span-4 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="hidden lg:flex flex-col items-center mr-10 h-56 justify-between"
                >
                  <span className="w-px flex-1 bg-gold/45" />
                  <Image
                    src="/Ordination_Assets/06_Gold_Cross.png"
                    alt=""
                    width={18}
                    height={18}
                    className="w-4 h-4 object-contain my-2"
                  />
                  <span className="w-px flex-1 bg-gold/45" />
                </div>

                <div className="w-full max-w-sm lg:w-auto text-center space-y-5 rounded-2xl bg-parchment-light/55 border border-gold/30 py-7 px-5 shadow-[0_8px_24px_rgba(120,90,45,0.08)] lg:bg-transparent lg:border-0 lg:p-0 lg:shadow-none">
                  <div>
                    <Calendar className="w-6 h-6 text-gold-dark mx-auto mb-1.5" />
                    <p className="font-display text-xs sm:text-sm tracking-[0.18em] text-sepia font-medium">
                      {venue.dateDay}
                    </p>
                    <p className="font-display text-base sm:text-lg tracking-[0.16em] text-sepia font-semibold">
                      {venue.dateFull}
                    </p>
                  </div>

                  <div>
                    <Clock className="w-6 h-6 text-gold-dark mx-auto mb-1.5" />
                    <p className="font-display text-base sm:text-lg tracking-[0.16em] text-sepia font-semibold">
                      {venue.time}
                    </p>
                  </div>

                  <div>
                    <ChurchIcon />
                    <p className="font-display text-base sm:text-lg tracking-[0.16em] text-sepia font-semibold mt-1.5">
                      {venue.church}
                    </p>
                    <p className="font-display text-xs sm:text-sm tracking-[0.2em] text-sepia-muted mt-0.5">
                      {venue.city}
                    </p>
                    <LocationMapPreview
                      embedQuery="St. George Cathedral Vazhathope"
                      title="St. George Cathedral, Vazhathope Location Map"
                    />
                    <div className="pt-3">
                      <a
                        href={venue.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-gold-dark text-white px-6 py-2.5 font-serif text-sm sm:text-base font-medium tracking-wide transition-colors shadow-sm"
                      >
                        <span>View on Google Maps</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Cathedral (clean uncropped silhouette with soft radial blend) */}
              <div className="lg:hidden flex justify-center pt-2">
                <div className="relative w-72 sm:w-80 blend-mask-radial">
                  <Image
                    src="/Ordination_Assets/03_Cathedral.png"
                    alt="St. George Cathedral, Vazhathope"
                    width={360}
                    height={360}
                    className="w-full h-auto object-contain sepia-[0.1]"
                  />
                </div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="mt-14 sm:mt-16">
              <CountdownTimer targetISO={venue.countdownTargetISO} />
            </div>
          </div>

          {/* Sweeping translucent cream ribbon curve (no flat bottom seam) */}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-8 -mx-5 sm:-mx-10 leading-none"
          >
            <svg
              viewBox="0 0 1440 70"
              preserveAspectRatio="none"
              className="w-full h-10 sm:h-14"
            >
              <path
                d="M0,28 C360,68 740,-4 1140,32 C1280,44 1370,54 1440,58"
                fill="none"
                stroke="rgba(250, 242, 228, 0.7)"
                strokeWidth="14"
              />
              <path
                d="M0,28 C360,68 740,-4 1140,32 C1280,44 1370,54 1440,58"
                fill="none"
                stroke="rgba(181, 142, 75, 0.25)"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </section>

        {/* SECTION 3: CHALICE & ABOUT THE ORDINATION */}
        <section className="py-8 sm:py-12 px-5 sm:px-10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Chalice Illustration */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-72 sm:w-80 aspect-square blend-mask-radial">
                <Image
                  src="/images/chalice-ihs.jpg"
                  alt="Eucharistic Chalice and Host with Wheat and Grapes"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right About Text */}
            <div className="md:col-span-7 text-center px-2 sm:px-6 space-y-5">
              <div className="flex justify-center">
                <Image
                  src="/Ordination_Assets/04_Dove.png"
                  alt="Holy Spirit Dove"
                  width={90}
                  height={75}
                  className="w-16 sm:w-20 h-auto object-contain opacity-90 drop-shadow-xs"
                />
              </div>

              <div className="flex items-center justify-center gap-4">
                <span className="flex-1 max-w-24 h-px bg-gold/55" />
                <h2 className="font-display text-xs sm:text-sm tracking-[0.26em] text-sepia font-medium">
                  {about.heading}
                </h2>
                <span className="flex-1 max-w-24 h-px bg-gold/55" />
              </div>

              <p className="font-serif text-xl sm:text-2xl text-sepia leading-relaxed max-w-lg mx-auto">
                {about.body}
              </p>

              <p className="font-serif italic text-lg sm:text-xl text-sepia">
                {about.closingLine}
              </p>

              {/* Sacred Symbols of the Priesthood */}
              <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-md mx-auto pt-2">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-parchment-light/70 border border-gold/30 flex items-center justify-center p-2.5 shadow-2xs">
                    <Image
                      src="/Ordination_Assets/14_Priestly_Stole.png"
                      alt="Priestly Stole"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-display text-[9px] sm:text-[10px] tracking-[0.16em] text-sepia-muted uppercase">
                    Priestly Stole
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-parchment-light/70 border border-gold/30 flex items-center justify-center p-2.5 shadow-2xs">
                    <Image
                      src="/Ordination_Assets/12_Chalice.png"
                      alt="Sacred Chalice"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-display text-[9px] sm:text-[10px] tracking-[0.16em] text-sepia-muted uppercase">
                    Sacred Chalice
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-parchment-light/70 border border-gold/30 flex items-center justify-center p-2.5 shadow-2xs">
                    <Image
                      src="/Ordination_Assets/13_Host_Plate.png"
                      alt="Paten and Host"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-display text-[9px] sm:text-[10px] tracking-[0.16em] text-sepia-muted uppercase">
                    Paten &amp; Host
                  </span>
                </div>
              </div>

              <div className="flex justify-center pt-1">
                <Image
                  src="/Ordination_Assets/16_Ornamental_Divider.png"
                  alt=""
                  width={240}
                  height={40}
                  className="w-48 sm:w-56 h-auto object-contain opacity-90"
                />
              </div>
            </div>
          </div>
        </section>

        {/* BISHOP / THE ORDINATION SECTION */}
        <BishopSection />

        {/* DEDICATED YOUTUBE LIVE STREAM SECTION */}
        <YouTubeLiveSection
          youtubeLiveUrl={venue.youtubeLiveUrl}
          targetISO={venue.countdownTargetISO}
          displayDate={venue.dateFull}
          displayTime={venue.time}
        />

        {/* FAMILY GALLERY SECTION (ABOVE BLESSINGS) */}
        <section id="gallery" className="py-8 sm:py-12 px-5 sm:px-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 space-y-2">
              <div className="flex items-center justify-center gap-4">
                <span className="w-16 sm:w-24 h-px bg-gold/55" />
                <p className="font-display text-[11px] sm:text-xs tracking-[0.26em] text-gold-dark font-medium uppercase">
                  With Loved Ones
                </p>
                <span className="w-16 sm:w-24 h-px bg-gold/55" />
              </div>
              <h2 className="font-serif italic text-2xl sm:text-3xl text-sepia">
                Family &amp; Cherished Moments
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="group rounded-2xl bg-parchment-light/65 border border-gold/40 p-2.5 sm:p-3 shadow-[0_10px_28px_rgba(120,90,45,0.09)]">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-gold/25">
                  <Image
                    src="/images/gallery.jpg"
                    alt="With family"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="group rounded-2xl bg-parchment-light/65 border border-gold/40 p-2.5 sm:p-3 shadow-[0_10px_28px_rgba(120,90,45,0.09)]">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-gold/25">
                  <Image
                    src="/images/gallery2.jpg"
                    alt="Family celebration"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: BLESSINGS CARD WITH HANGING ANIMATED THURIBLE */}
        <section id="blessings" className="relative py-10 sm:py-14 px-5 sm:px-10 overflow-hidden">
          {/* Hanging Animated Incense Thurible on Golden Chain */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:flex flex-col items-center absolute top-0 right-6 lg:right-16 xl:right-28 z-20 animate-thurible-swing"
          >
            {/* Gold Chain SVG */}
            <svg
              viewBox="0 0 16 110"
              className="w-4 h-24 lg:h-28 text-gold-dark"
              fill="none"
            >
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="108"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />
              <circle cx="8" cy="106" r="2.5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <Image
              src="/Ordination_Assets/11_Incense_Thurible.png"
              alt=""
              width={110}
              height={160}
              className="w-16 lg:w-20 h-auto object-contain -mt-2 drop-shadow-md"
            />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="rounded-2xl bg-parchment-light/60 border border-gold/40 p-6 sm:p-8 shadow-[0_10px_30px_rgba(120,90,45,0.08)]">
              <BlessingForm
                heading={blessings.heading}
                subtitle={blessings.subtitle}
              />
            </div>
          </div>
        </section>

        {/* CORDIAL WELCOME BY */}
        <PrayerListSection
          id="cordial-welcome"
          title="Cordial Welcome By"
          items={cordialWelcome}
          columns={3}
        />

        {/* WITH PRAYERFUL WISHES */}
        <PrayerListSection
          id="prayerful-wishes"
          title="With Prayerful Wishes"
          items={prayerfulWishes.slice(0, -1)}
          bannerItem={prayerfulWishes[prayerfulWishes.length - 1]}
          columns={3}
        />

        {/* HOSTS & CONTACT NUMBERS */}
        <section className="py-8 sm:py-12 px-5 sm:px-10">
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl bg-parchment-light/65 border border-gold/45 p-6 sm:p-8 shadow-[0_10px_30px_rgba(120,90,45,0.08)] text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="w-10 sm:w-16 h-px bg-gold/55" />
                <h2 className="font-display text-base sm:text-lg tracking-[0.2em] text-gold-dark font-semibold uppercase">
                  Hosts &amp; Contact Numbers
                </h2>
                <span className="w-10 sm:w-16 h-px bg-gold/55" />
              </div>

              <div className="space-y-5">
                {hosts.map((host, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-parchment-light/80 border border-gold/25 px-5 py-4"
                  >
                    <p className="font-serif text-lg sm:text-xl text-sepia font-semibold">
                      {host.en}
                    </p>
                    <p className="font-[family-name:var(--font-malayalam)] text-xs sm:text-sm text-sepia-muted mt-0.5">
                      {host.ml}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                      {host.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-gold hover:bg-gold-dark text-white px-4 py-1.5 font-sans text-xs sm:text-sm font-medium tracking-wide transition-colors shadow-2xs"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{phone}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 5: CLOSING BLESSING & SCENIC FOOTER */}
      <footer className="relative pt-8">
        <div className="relative z-10 max-w-3xl mx-auto text-center px-5 pb-6 space-y-4">
          {/* Ornamental Divider */}
          <div className="flex justify-center">
            <Image
              src="/Ordination_Assets/16_Ornamental_Divider.png"
              alt=""
              width={240}
              height={40}
              className="w-48 sm:w-56 h-auto object-contain opacity-85"
            />
          </div>

          {/* Thank You Card flanked by Gold Laurels */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 pt-2">
            <Image
              src="/Ordination_Assets/15_Gold_Laurel.png"
              alt=""
              width={80}
              height={120}
              className="w-10 sm:w-14 h-auto object-contain -scale-x-100 opacity-90"
            />
            <Image
              src="/Ordination_Assets/26_Thank_You_Card.png"
              alt="Thank You"
              width={200}
              height={220}
              className="w-36 sm:w-44 h-auto object-contain drop-shadow-sm"
            />
            <Image
              src="/Ordination_Assets/15_Gold_Laurel.png"
              alt=""
              width={80}
              height={120}
              className="w-10 sm:w-14 h-auto object-contain opacity-90"
            />
          </div>

          <p className="font-serif italic text-xl sm:text-2xl text-sepia">
            {footer.line1}
          </p>

          <p className="font-display text-[10px] sm:text-xs tracking-[0.22em] text-sepia-muted uppercase">
            {ORDINATION_DATA.hero.candidateName} · {venue.church}, {venue.city} · {venue.dateFull}
          </p>
        </div>

        {/* Scenic Riverside Skyline & Share Buttons */}
        <div className="relative h-44 sm:h-56 w-full overflow-hidden">
          <Image
            src="/images/footer-skyline.jpg"
            alt="Sunlit cathedral skyline"
            fill
            className="object-cover object-bottom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-parchment to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 right-0 z-10"
          >
            <Image
              src="/Ordination_Assets/10_Lily_Bouquet.png"
              alt=""
              width={200}
              height={130}
              className="w-28 sm:w-44 h-auto object-contain"
            />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto h-full flex items-end justify-start px-5 sm:px-10 pb-5">
            <div className="flex items-center gap-3">
              <ShareButtons />
              <span className="hidden sm:inline font-display text-[10px] tracking-[0.2em] text-parchment-light/90 uppercase drop-shadow-xs">
                Share Invitation
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
