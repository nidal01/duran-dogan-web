"use client";

import { SectionReveal } from "@/components/ui/SectionReveal";
import { siteUrl } from "@/lib/site-links";
import { cn } from "@/lib/utils";

function IntroContent({ className }: { className?: string }) {
  return (
    <>
      <h2 className="font-display text-2xl font-semibold sm:text-3xl md:text-4xl">
        Duran Doğan&apos;a Hoş Geldiniz
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:mt-4 sm:text-base">
        Yarım asrı aşan tecrübemizle, markanıza değer katan yenilikçi ve sürdürülebilir ambalaj
        çözümleri üretiyoruz. Kalite ve güvenin buluştuğu nokta.
      </p>
      <a
        href={siteUrl("about")}
        className={cn(
          "mt-6 inline-flex w-full items-center justify-center border-2 border-white px-6 py-3 text-sm font-bold transition hover:bg-white hover:text-[#8e292b] sm:mt-8 sm:w-fit sm:px-7",
          className
        )}
      >
        Bizi Tanıyın
      </a>
    </>
  );
}

const introImage =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop";

export function SplitIntro() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-24">
      <div className="section-container mx-auto max-w-7xl">
        <SectionReveal>
          {/* Mobil / tablet */}
          <div className="flex flex-col gap-3 md:hidden">
            <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-[#D3DCE0] sm:min-h-[280px]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${introImage})` }}
              />
              <div className="absolute inset-0 bg-[#882731]/25 mix-blend-multiply" />
            </div>
            <div className="rounded-2xl bg-[#8e292b] p-6 text-white sm:p-8">
              <IntroContent />
            </div>
          </div>

          {/* Masaüstü */}
          <div className="hidden items-stretch gap-2 md:flex">
            <div
              className="relative flex min-h-[420px] flex-1 flex-col justify-center bg-[#8e292b] p-10 text-white md:p-14"
              style={{ clipPath: "polygon(0 0, 100% 0, 88% 100%, 0 100%)" }}
            >
              <IntroContent />
            </div>
            <div
              className="relative min-h-[420px] flex-1 overflow-hidden bg-[#D3DCE0]"
              style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0 100%)" }}
            >
              <div
                className="absolute inset-0 scale-105 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                style={{ backgroundImage: `url(${introImage})` }}
              />
              <div className="absolute inset-0 bg-[#882731]/20 mix-blend-multiply" />
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
