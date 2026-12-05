import Image from "next/image";
import { ORDINATION_DATA } from "@/data/ordination";
import { CathedralMotes } from "@/components/CathedralMotes";
import { ParallaxLayer } from "@/components/ParallaxLayer";

export function BishopSection() {
  const { bishop } = ORDINATION_DATA;

  return (
    <section
      id="bishop"
      className="relative py-12 sm:py-16 px-4 sm:px-8 overflow-hidden"
    >
      {/* Luminous sunlit cathedral-arches & cloud background with parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex justify-center overflow-hidden"
      >
        <ParallaxLayer speed={0.1} className="relative w-full max-w-5xl h-full blend-mask-radial opacity-85">
          <Image
            src="/images/bishop-section-bg.jpg"
            alt=""
            fill
            className="object-cover object-center"
          />
        </ParallaxLayer>
      </div>

      {/* Floating Sunbeam Motes */}
      <CathedralMotes className="z-[5]" />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        {/* Top Heading: ——— THE ORDINATION ——— */}
        <div className="flex items-center justify-center gap-4 w-full max-w-md mb-1">
          <span className="flex-1 h-px bg-sepia/35" />
          <Image
            src="/Bishop_Section_Assets/14_section_heading.png"
            alt="The Ordination"
            width={220}
            height={28}
            className="h-3.5 sm:h-4 w-auto object-contain"
          />
          <span className="flex-1 h-px bg-sepia/35" />
        </div>

        {/* Small Gold Cross at Arch Apex */}
        <Image
          src="/Bishop_Section_Assets/09_gold_cross.png"
          alt=""
          width={28}
          height={34}
          className="w-5 sm:w-6 h-auto object-contain mb-[-10px] relative z-20"
        />

        {/* Arch + Bishop Portrait + Lilies */}
        <div className="relative w-full max-w-[540px] flex flex-col items-center">
          {/* Gold Arch Frame */}
          <div className="relative w-[92%] sm:w-[88%] flex justify-center">
            <Image
              src="/Bishop_Section_Assets/13_gold_arch.png"
              alt=""
              width={640}
              height={620}
              className="w-full h-auto object-contain relative z-10 pointer-events-none select-none"
            />

            {/* Bishop Portrait inside Arch */}
            <div className="absolute inset-x-0 bottom-0 top-[6%] flex items-end justify-center z-10 pointer-events-none">
              <Image
                src="/Bishop_Section_Assets/01_bishop_portrait.png"
                alt="His Eminence Cardinal George Alencherry"
                width={520}
                height={540}
                className="w-[82%] sm:w-[80%] h-auto object-contain drop-shadow-sm"
              />
            </div>

            {/* Left Lilies */}
            <Image
              src="/Bishop_Section_Assets/07_left_lilies.png"
              alt=""
              width={180}
              height={160}
              className="absolute -left-5 sm:-left-8 bottom-[2%] w-28 sm:w-36 h-auto object-contain z-20 pointer-events-none drop-shadow-xs"
            />

            {/* Right Lilies */}
            <Image
              src="/Bishop_Section_Assets/08_right_lilies.png"
              alt=""
              width={180}
              height={160}
              className="absolute -right-5 sm:-right-8 bottom-[2%] w-28 sm:w-36 h-auto object-contain z-20 pointer-events-none drop-shadow-xs"
            />
          </div>

          {/* Ornate Gold Plaque Overlapping Bottom of Arch */}
          <div className="relative w-full -mt-12 sm:-mt-16 z-30 flex flex-col items-center">
            {/* "TO BE ORDAINED BY" Banner */}
            <Image
              src="/Bishop_Section_Assets/03_ordination_label.png"
              alt="To Be Ordained By"
              width={280}
              height={52}
              className="w-44 sm:w-56 h-auto object-contain relative z-20 -mb-5 sm:-mb-6 drop-shadow-xs"
            />

            {/* Plaque Container */}
            <div className="relative w-full">
              <Image
                src="/Bishop_Section_Assets/02_blank_gold_plaque.png"
                alt=""
                width={760}
                height={340}
                className="w-full h-auto object-contain drop-shadow-md"
              />

              {/* Centered Lettering Inside Plaque */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 sm:px-14 pt-6 sm:pt-8 pb-6 sm:pb-8">
                <p className="font-serif italic text-lg sm:text-2xl text-sepia leading-none">
                  {bishop.honorific}
                </p>

                <h3 className="font-display text-lg sm:text-2xl md:text-[26px] tracking-[0.06em] text-gold-dark font-semibold mt-1 sm:mt-1.5 leading-tight">
                  {bishop.name}
                </h3>

                <p className="font-display text-[9px] sm:text-[11px] tracking-[0.18em] text-sepia-muted uppercase whitespace-pre-line mt-1 sm:mt-1.5 leading-snug">
                  {bishop.title}
                </p>

                {/* Left Divider — Cross — Right Divider */}
                <div className="flex items-center justify-center gap-3 w-[58%] sm:w-[52%] mt-2 sm:mt-2.5">
                  <Image
                    src="/Bishop_Section_Assets/10_left_divider.png"
                    alt=""
                    width={140}
                    height={10}
                    className="flex-1 h-auto object-contain"
                  />
                  <Image
                    src="/Bishop_Section_Assets/09_gold_cross.png"
                    alt=""
                    width={22}
                    height={28}
                    className="w-3.5 sm:w-4 h-auto object-contain shrink-0"
                  />
                  <Image
                    src="/Bishop_Section_Assets/11_right_divider.png"
                    alt=""
                    width={140}
                    height={10}
                    className="flex-1 h-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Ornate Cross Flourish */}
            <Image
              src="/Bishop_Section_Assets/12_ornate_cross_flourish.png"
              alt=""
              width={320}
              height={70}
              className="w-48 sm:w-60 h-auto object-contain -mt-6 sm:-mt-8 relative z-20 drop-shadow-xs"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
