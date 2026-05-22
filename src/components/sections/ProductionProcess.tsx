"use client";

import { productionSteps } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { sectionId } from "@/lib/site-links";
import { cn } from "@/lib/utils";

export function ProductionProcess() {
  return (
    <section id={sectionId("production")} className="bg-white py-16 sm:py-24 md:py-32">
      <div className="section-container mx-auto max-w-7xl">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">
            Üretim Süreci
          </span>
          <h2 className="heading-section mt-3 font-display font-semibold text-[#181D4E]">
            Tasarımdan Teslimata 5 Adım
          </h2>
          <p className="mt-5 text-[#898A8E] leading-relaxed">
            Entegre üretim hatlarımızda her aşama planlı, ölçülebilir ve kalite odaklı ilerler.
          </p>
        </SectionReveal>

        <div className="relative mt-16">
          <div className="pointer-events-none absolute top-8 right-0 left-0 hidden h-px bg-[#D3DCE0] lg:block" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {productionSteps.map((step, i) => (
              <SectionReveal key={step.step} delay={i * 0.08}>
                <article
                  className={cn(
                    "group relative flex h-full flex-col rounded-2xl border border-[#D3DCE0] bg-[#F9F9F9] p-6 transition",
                    "hover:border-[#8e292b] hover:bg-white hover:shadow-lg hover:shadow-[#8e292b]/10"
                  )}
                >
                  <span className="relative z-10 mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#8e292b] font-display text-sm font-semibold text-white">
                    {step.step}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#181D4E]">{step.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#898A8E]">
                    {step.description}
                  </p>
                  {i < productionSteps.length - 1 && (
                    <span className="mt-4 text-[10px] font-bold tracking-widest text-[#8e292b]/40 uppercase lg:hidden">
                      Sonraki adım →
                    </span>
                  )}
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
