"use client";

import { testimonials } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, []);

  const prev = (index - 1 + testimonials.length) % testimonials.length;
  const next = (index + 1) % testimonials.length;

  return (
    <section className="overflow-hidden bg-gradient-to-b from-[#0B0D26] to-[#12152e] py-16 text-white sm:py-24 md:py-32">
      <div className="section-container mx-auto max-w-6xl">
        <SectionReveal className="text-center">
          <h2 className="font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl md:text-4xl">
            Bizi Biraz Da Müşterilerimiz Anlatsın
          </h2>
          <p className="mt-3 px-2 text-sm text-white/60 sm:text-base">
            Üretimde kalite ve güveni tercih eden iş ortaklarımızın deneyimleri.
          </p>
        </SectionReveal>

        <div className="relative mt-10 min-h-[340px] sm:mt-16 sm:min-h-[400px] md:h-[480px]">
          {testimonials.map((t, i) => {
            let state: "active" | "prev" | "next" | "hidden" = "hidden";
            if (i === index) state = "active";
            else if (i === prev) state = "prev";
            else if (i === next) state = "next";

            return (
              <article
                key={t.company}
                className={cn(
                  "absolute left-1/2 w-[calc(100%-2rem)] max-w-[600px] -translate-x-1/2 rounded-2xl border border-white/10 bg-white p-6 text-[#181D4E] shadow-2xl transition-all duration-700 sm:w-[min(600px,92vw)] sm:p-8 md:p-10",
                  state === "active" && "z-30 scale-100 opacity-100",
                  state === "prev" &&
                    "z-20 max-md:hidden md:-translate-x-[140%] md:scale-90 md:opacity-40",
                  state === "next" &&
                    "z-20 max-md:hidden md:translate-x-[40%] md:scale-90 md:opacity-40",
                  state === "hidden" && "pointer-events-none z-10 scale-75 opacity-0"
                )}
              >
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
                  aria-hidden
                >
                  <span className="font-display text-[80px] font-bold sm:text-[120px]">DD</span>
                </div>
                <header className="relative border-b border-[#eee] pb-4 sm:pb-6">
                  <h4 className="font-display text-xl font-bold sm:text-2xl">{t.company}</h4>
                  <p className="text-sm text-[#888]">{t.role}</p>
                </header>
                <p className="relative mt-4 max-h-[200px] overflow-y-auto text-sm leading-relaxed italic text-[#444] sm:mt-6 sm:max-h-[220px] sm:text-base">
                  {t.text}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center gap-4 sm:mt-8">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 transition hover:bg-white hover:text-[#0B0D26] sm:h-12 sm:w-12"
            aria-label="Önceki"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 transition hover:bg-white hover:text-[#0B0D26] sm:h-12 sm:w-12"
            aria-label="Sonraki"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
