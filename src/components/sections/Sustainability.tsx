"use client";

import { sustainabilityPillars, whyChooseUs } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { sectionId } from "@/lib/site-links";
import { Award, Leaf, Recycle, Zap } from "lucide-react";

const icons = { leaf: Leaf, award: Award, zap: Zap, recycle: Recycle };

export function Sustainability() {
  return (
    <section
      id={sectionId("environment")}
      className="relative overflow-hidden bg-white py-16 sm:py-24 md:py-32"
    >
      <div className="section-container mx-auto max-w-7xl">
        <div className="grid gap-10 sm:gap-16 lg:grid-cols-2 lg:gap-20">
          <SectionReveal>
            <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">
              Sürdürülebilirlik
            </span>
            <h2 className="heading-section mt-3 font-display font-semibold text-[#181D4E]">
              Geleceğe Duyarlı Üretim
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#898A8E]">
              Gloss & Green yaklaşımımızla çevresel etkiyi azaltırken, uluslararası sürdürülebilirlik
              standartlarında üretim yapmaya devam ediyoruz.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {whyChooseUs.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#D3DCE0] bg-[#F9F9F9] p-5 transition hover:border-[#8e292b]/30"
                >
                  <h4 className="font-display text-sm font-semibold text-[#181D4E]">{item.title}</h4>
                  <p className="mt-2 text-sm text-[#898A8E]">{item.text}</p>
                </div>
              ))}
            </div>
          </SectionReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {sustainabilityPillars.map((pillar, i) => {
              const Icon = icons[pillar.icon as keyof typeof icons];
              return (
                <SectionReveal key={pillar.title} delay={i * 0.1}>
                  <article className="flex h-full flex-col rounded-2xl bg-[#8e292b] p-6 text-white transition hover:bg-[#882731] md:p-8">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-lg font-semibold">{pillar.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-white/75">
                      {pillar.description}
                    </p>
                  </article>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
