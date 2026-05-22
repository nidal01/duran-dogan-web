"use client";

import { portfolioItems } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { sectionId, siteUrl } from "@/lib/site-links";
import { cn } from "@/lib/utils";

const spanClass = {
  sm: "col-span-1 row-span-1 min-h-[220px] md:min-h-[280px]",
  md: "col-span-1 row-span-1 min-h-[220px] md:row-span-2 md:min-h-[320px]",
  lg: "col-span-1 row-span-1 min-h-[220px] md:col-span-2 md:row-span-2 md:min-h-[360px]",
};

export function Portfolio() {
  return (
    <section id={sectionId("portfolio")} className="bg-[#F9F9F9] py-16 sm:py-24 md:py-32">
      <div className="section-container mx-auto max-w-7xl">
        <SectionReveal className="mb-10 flex flex-col gap-4 sm:mb-14 sm:gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">
              Portföyümüz
            </span>
            <h2 className="heading-section mt-2 font-display font-semibold text-[#181D4E]">
              Sektörlere Özel
              <br />
              Ambalaj Çözümleri
            </h2>
          </div>
          <a
            href={siteUrl("contact")}
            className="inline-flex w-full items-center justify-center rounded-lg bg-[#882731] px-8 py-3.5 text-sm font-bold text-white transition hover:bg-[#6e1f27] sm:w-fit"
          >
            Teklif Alın
          </a>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(180px,auto)]">
          {portfolioItems.map((item, i) => (
            <SectionReveal
              key={item.title}
              delay={i * 0.04}
              className={cn("group relative overflow-hidden rounded-2xl", spanClass[item.span])}
            >
              <article className="relative h-full min-h-[220px] overflow-hidden rounded-2xl bg-[#D3DCE0]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D26]/90 via-[#0B0D26]/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 md:p-8">
                  <span className="mb-2 w-fit rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white sm:text-xl md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
