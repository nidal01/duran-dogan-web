import { heroSlides } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";
import { siteUrl, type SitePathKey } from "@/lib/site-links";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

const SLIDE_COUNT = heroSlides.length;
const CYCLE_SECONDS = 8;
const TOTAL_CYCLE = SLIDE_COUNT * CYCLE_SECONDS;

/** Slayt CTA → header menü yolu */
const slideCtaTarget: SitePathKey[] = ["about", "environment", "about"];

export function Hero() {
  return (
    <section
      id="hero"
      className="hero-section relative w-full lg:grid lg:h-[100svh] lg:min-h-[640px] lg:grid-cols-[minmax(380px,46%)_1fr]"
      style={
        {
          "--hero-cycle": `${TOTAL_CYCLE}s`,
          "--hero-step": `${CYCLE_SECONDS}s`,
        } as React.CSSProperties
      }
    >
      {/* Görseller — CSS ile döner (JS gerekmez) */}
      <div className="relative h-[260px] w-full shrink-0 overflow-hidden bg-[#6e1f27] sm:h-[300px] lg:order-2 lg:h-full lg:min-h-0">
        {heroSlides.map((slide, i) => (
          <img
            key={slide.image}
            src={assetPath(slide.image)}
            alt={"alt" in slide && slide.alt ? slide.alt : ""}
            className={cn(
              "hero-slide-layer absolute inset-0 h-full w-full object-cover",
              `hero-slide-layer-${i}`
            )}
            style={{ objectPosition: slide.imagePosition }}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            decoding="async"
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D26]/40 via-transparent to-transparent" />
      </div>

      {/* Metin — üstte slayt içeriği, altta sabit sayfalama (butonlarla çakışmaz) */}
      <div className="flex w-full flex-col bg-[#8e292b] lg:order-1 lg:h-full lg:min-h-0">
        <div className="relative min-h-[340px] flex-1 sm:min-h-[360px] lg:min-h-0">
          {heroSlides.map((slide, i) => (
            <div
              key={slide.title}
              className={cn(
                "hero-slide-layer absolute inset-0 flex flex-col gap-5 px-5 py-8 sm:gap-6 sm:px-8 sm:py-10 lg:gap-6 lg:px-14 lg:py-16 xl:px-20 xl:py-20",
                `hero-slide-layer-${i}`
              )}
            >
              <p className="font-mono text-xs text-white/50 sm:text-sm">
                0{i + 1} — 0{SLIDE_COUNT}
              </p>

              <div className="space-y-4 sm:space-y-5">
                <span className="block text-[10px] font-semibold tracking-[0.22em] text-white/60 uppercase sm:text-xs">
                  {slide.subtitle}
                </span>

                <h1 className="font-display text-[clamp(1.75rem,6vw,4.25rem)] leading-[1.08] font-medium tracking-tight text-white">
                  {slide.title}
                </h1>

                <div className="h-px w-12 bg-white/40 sm:w-16" />

                <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg">
                  {slide.description}
                </p>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-3 sm:pt-2">
                  <a
                    href={siteUrl(slideCtaTarget[i])}
                    className="inline-flex w-full touch-manipulation items-center justify-center gap-2 bg-white px-6 py-3 text-sm font-bold text-[#8e292b] sm:w-auto sm:px-8"
                  >
                    {slide.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={siteUrl("production")}
                    className="inline-flex w-full touch-manipulation items-center justify-center border border-white/40 px-6 py-3 text-sm font-bold text-white sm:w-auto sm:px-8"
                  >
                    Üretim Süreçleri
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 shrink-0 space-y-4 border-t border-white/10 px-5 py-6 sm:space-y-6 sm:px-8 sm:py-7 lg:px-14 lg:py-8 xl:px-20">
          <div className="flex gap-2 sm:gap-3" aria-hidden>
            {heroSlides.map((_, dot) => (
              <div key={dot} className="flex flex-1 flex-col gap-1.5 sm:gap-2">
                <span className="h-0.5 w-full bg-white/30" />
                <span className="text-[9px] tracking-widest text-white/40 uppercase sm:text-[10px]">
                  0{dot + 1}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 sm:gap-6">
            {[
              { v: "90+", l: "Yıl" },
              { v: "3", l: "Fabrika" },
              { v: "30K", l: "m² Alan" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display text-lg font-semibold text-white sm:text-xl">{s.v}</p>
                <p className="text-[9px] tracking-widest text-white/50 uppercase sm:text-[10px]">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
