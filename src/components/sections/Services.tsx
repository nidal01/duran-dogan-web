"use client";

import { services } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { sectionId } from "@/lib/site-links";
import { cn } from "@/lib/utils";
import { Leaf, Package, Shield, Sparkles } from "lucide-react";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const icons = { package: Package, sparkles: Sparkles, leaf: Leaf, shield: Shield };

function ServiceCard({
  service,
  index,
  className,
}: {
  service: (typeof services)[number];
  index: number;
  className?: string;
}) {
  const Icon = icons[service.icon as keyof typeof icons];
  return (
    <article
      className={cn(
        "group shrink-0 snap-center rounded-2xl border border-[#D3DCE0] bg-white p-6 transition-all duration-300 sm:p-8",
        "hover:border-[#8e292b] hover:bg-[#8e292b] hover:shadow-xl hover:shadow-[#8e292b]/20",
        "w-[min(88vw,320px)] md:w-[min(85vw,340px)]",
        className
      )}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8e292b]/10 text-[#8e292b] transition group-hover:bg-white/20 group-hover:text-white sm:mb-6 sm:h-14 sm:w-14">
        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
      </div>
      <h3 className="font-display text-lg font-semibold text-[#181D4E] transition group-hover:text-white sm:text-xl">
        {service.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#898A8E] transition group-hover:text-[#f4f4f4] sm:mt-3">
        {service.description}
      </p>
      <span className="mt-4 inline-block text-xs font-bold tracking-wider text-[#8e292b] uppercase transition group-hover:text-white sm:mt-6">
        0{index + 1} — Detay
      </span>
    </article>
  );
}

export function Services() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0.2, 0.8], ["2%", "-35%"]);

  return (
    <section id={sectionId("glossGreen")} className="bg-[#F9F9F9] py-16 sm:py-24 md:py-32">
      <div className="section-container mx-auto max-w-7xl">
        <SectionReveal className="mb-10 flex flex-col gap-4 sm:mb-14 sm:gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">
              Biz Ne Yapıyoruz
            </span>
            <h2 className="heading-section mt-2 font-display font-semibold text-[#181D4E]">
              Üretimde Güven
              <br />
              Ambalajda Etki
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#898A8E] sm:text-base">
            Ambalajı yalnızca koruma aracı değil, marka algısını güçlendiren bir iletişim yüzeyi
            olarak ele alıyoruz.
          </p>
        </SectionReveal>

        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        <div ref={scrollRef} className="hidden overflow-hidden md:block">
          <motion.div style={{ x }} className="flex gap-6 pb-4">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
