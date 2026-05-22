"use client";

import { regions } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { siteUrl } from "@/lib/site-links";
import { motion } from "framer-motion";

export function GlobalReach() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24 md:py-32">
      <div className="section-container mx-auto grid max-w-7xl items-center gap-10 sm:gap-16 lg:grid-cols-2">
        <SectionReveal>
          <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">
            Dünyaya Açılan Üretim
          </span>
          <h2 className="heading-section mt-3 font-display font-semibold text-[#181D4E]">
            İstanbul&apos;dan Dünyaya Ambalaj İhracatı
          </h2>
          <p className="mt-6 text-[#898A8E] leading-relaxed">
            Güçlü üretim altyapımız ve kalite standartlarımızla ambalaj çözümlerimizi farklı
            kıtalara ulaştırıyoruz. Zamanında teslimat ve güvenilir iş ortaklığıyla global
            markaların yanında yer alıyoruz.
          </p>
          <a
            href={siteUrl("portfolio")}
            className="mt-8 inline-flex rounded-lg bg-[#882731] px-8 py-3.5 text-sm font-bold text-white hover:bg-[#6e1f27]"
          >
            Portföyümüz
          </a>
        </SectionReveal>

        <SectionReveal delay={0.2} className="relative min-h-[240px] w-full aspect-[4/3] sm:aspect-[925/553]">
          <div className="absolute inset-0 rounded-2xl bg-[#E8EAED] sm:rounded-3xl">
            <div
              className="absolute inset-0 rounded-2xl bg-contain bg-center bg-no-repeat opacity-90 sm:rounded-3xl"
              style={{
                backgroundImage:
                  "url(https://dd.wordpressajansi.tr/wp-content/uploads/2023/01/global-map.png)",
              }}
            />
          </div>
          {regions.map((r, i) => (
            <motion.div
              key={r.name}
              className="absolute"
              style={{ left: `${r.x}%`, top: `${r.y}%` }}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="relative flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8e292b] opacity-60" />
                <span className="relative inline-flex h-4 w-4 rounded-full bg-[#8e292b] ring-4 ring-[#8e292b]/30" />
              </span>
              <span className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#0B0D26] px-2 py-1 text-[10px] font-medium text-white opacity-0 transition group-hover:opacity-100">
                {r.name}
              </span>
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
