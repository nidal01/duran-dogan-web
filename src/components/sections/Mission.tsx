"use client";

import { services, stats } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { useEffect, useState } from "react";

const typedWords = ["gelecek", "güven", "büyüme", "başarı", "itibar"];

export function Mission() {
  const [wordIndex, setWordIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = typedWords[wordIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (display.length < word.length) {
            setDisplay(word.slice(0, display.length + 1));
          } else {
            setTimeout(() => setDeleting(true), 1800);
          }
        } else if (display.length > 0) {
          setDisplay(display.slice(0, -1));
        } else {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % typedWords.length);
        }
      },
      deleting ? 60 : 120
    );
    return () => clearTimeout(timeout);
  }, [display, deleting, wordIndex]);

  return (
    <section id="misyon" className="relative overflow-hidden bg-[#882731] py-16 text-white sm:py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:url('https://dd.wordpressajansi.tr/wp-content/uploads/2023/01/oil-back-stroke-on-dark.png')] bg-cover bg-center" />

      <div className="section-container relative mx-auto max-w-7xl">
        <SectionReveal className="text-center">
          <span className="text-xs font-bold tracking-[0.3em] text-white/50 uppercase">Misyonumuz</span>
          <h2 className="mx-auto mt-4 max-w-3xl px-1 font-display text-2xl leading-tight font-medium sm:mt-6 sm:text-3xl md:text-5xl">
            Kalite odaklı üretimimizle markalara değer katar,{" "}
            <span className="border-b-2 border-white/40 text-white">{display}</span>
            <span className="animate-pulse">|</span> inşa ederiz
          </h2>
          <p className="mt-4 text-sm tracking-[0.2em] text-white/40 uppercase">Duran Doğan</p>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 0.08}>
              <div
                className="group relative min-h-[220px] overflow-hidden rounded-2xl bg-[#6e1f27] bg-cover bg-center sm:min-h-[280px]"
                style={{
                  backgroundImage: `url(https://dd.wordpressajansi.tr/wp-content/uploads/2023/02/ambalaj-tasarimi-840x458.png)`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition group-hover:from-[#8e292b]/90" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="text-4xl font-light text-white/30">0{i + 1}.</span>
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-10 sm:mt-20 sm:gap-8 sm:pt-16 md:grid-cols-4">
          {stats.map((stat) => (
            <SectionReveal key={stat.label} className="text-center">
              <p className="font-display text-3xl font-semibold sm:text-5xl md:text-6xl">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-2 text-sm tracking-widest text-white/50 uppercase">{stat.label}</p>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
