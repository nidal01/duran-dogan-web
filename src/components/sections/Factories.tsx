"use client";

import { factories } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Building2, MapPin, Ruler } from "lucide-react";

export function Factories() {
  return (
    <section className="bg-[#F9F9F9] py-16 sm:py-24 md:py-32">
      <div className="section-container mx-auto max-w-7xl">
        <SectionReveal className="text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">
            Üretim Altyapısı
          </span>
          <h2 className="heading-section mt-3 font-display font-semibold text-[#181D4E]">
            3 Fabrika, 30.000 m² Kapasite
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[#898A8E]">
            İstanbul merkezli tesislerimizde yüksek hacimli üretim, esnek kapasite ve global
            sevkiyat altyapısı sunuyoruz.
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {factories.map((factory, i) => (
            <SectionReveal key={factory.name} delay={i * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D3DCE0] bg-white transition hover:border-[#8e292b] hover:shadow-xl">
                <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[#8e292b] to-[#882731]">
                  <Building2 className="h-14 w-14 text-white/30 transition group-hover:text-white/50" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-semibold text-[#181D4E]">
                    {factory.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#898A8E]">{factory.focus}</p>
                  <div className="mt-6 space-y-3 border-t border-[#eee] pt-5">
                    <p className="flex items-center gap-2 text-sm text-[#181D4E]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#8e292b]" />
                      {factory.location}
                    </p>
                    <p className="flex items-center gap-2 text-sm text-[#181D4E]">
                      <Ruler className="h-4 w-4 shrink-0 text-[#8e292b]" />
                      {factory.area}
                    </p>
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
