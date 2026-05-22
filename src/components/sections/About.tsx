"use client";

import { SectionReveal } from "@/components/ui/SectionReveal";
import { sectionId, siteUrl } from "@/lib/site-links";

const aboutImages = [
  "https://dd.wordpressajansi.tr/wp-content/uploads/elementor/thumbs/ChatGPT-Image-26-Sub-2026-15_49_24-rjq1xemnjws49wgmr0ja9dcc11f1nh1so24s0tp8mc.png",
  "https://dd.wordpressajansi.tr/wp-content/uploads/elementor/thumbs/gorsel_netlestirilmis_2x-rjrhas35q2sk9d6q1yowztdsf8fg0999oyr3ynz48k.png",
];

function AboutImage({
  src,
  className,
  aspect,
}: {
  src: string;
  className?: string;
  aspect: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-[#E8EAED] bg-cover bg-center shadow-xl ${aspect} ${className ?? ""}`}
      style={{ backgroundImage: `url(${src})` }}
      role="img"
      aria-label="Duran Doğan üretim"
    />
  );
}

export function About() {
  return (
    <section
      id={sectionId("about")}
      className="relative overflow-hidden bg-white py-16 sm:py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute -right-20 bottom-0 hidden h-[420px] w-[420px] opacity-[0.06] sm:block"
        style={{
          backgroundImage: `url("https://dd.wordpressajansi.tr/wp-content/uploads/2026/02/ambalaj_wireframe_siyah_seffaf.png")`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="section-container mx-auto grid max-w-7xl items-center gap-10 sm:gap-16 lg:grid-cols-2 lg:gap-20">
        <SectionReveal className="relative">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <AboutImage src={aboutImages[0]} aspect="aspect-[4/5] w-full" />
            <div className="pt-4 sm:pt-12 md:pt-16">
              <AboutImage
                src={aboutImages[1]}
                aspect="aspect-[3/4] w-full ring-4 ring-[#8e292b]/10"
                className="shadow-2xl"
              />
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">Biz Kimiz</span>
          <h2 className="heading-section mt-3 font-display font-semibold text-[#181D4E]">
            90 Yıllık Ambalaj Uzmanlığı
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#898A8E] sm:mt-6 sm:text-lg">
            Duran Doğan Ambalaj olarak; 3 fabrikamız ve 30.000 m² kapalı alan kapasitemizle
            markalara değer katan ambalaj çözümleri üretiyoruz. Çevreci üretim anlayışımızı
            teknoloji yatırımları, AR-GE ve analiz altyapımızla güçlendirerek İstanbul&apos;dan
            dünyaya güvenle taşıyoruz.
          </p>
          <a
            href={siteUrl("about")}
            className="mt-6 inline-flex rounded-lg bg-[#882731] px-8 py-3.5 text-sm font-bold text-white transition hover:bg-[#6e1f27] sm:mt-8"
          >
            Daha Fazla
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
