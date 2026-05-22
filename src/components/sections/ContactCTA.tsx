"use client";

import { brand } from "@/lib/data";
import { sectionId } from "@/lib/site-links";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export function ContactCTA() {
  return (
    <section
      id={sectionId("contact")}
      className="relative overflow-hidden bg-[#0B0D26] py-16 sm:py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#8e292b]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#882731]/25 blur-3xl" />

      <div className="section-container relative mx-auto max-w-7xl">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionReveal>
            <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">
              İletişim
            </span>
            <h2 className="heading-section mt-3 font-display font-semibold text-white">
              Ambalaj Projenizi Birlikte Planlayalım
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/65">
              Numune, teklif ve üretim planlaması için ekibimiz size özel çözümler sunmaya hazır.
            </p>
            <Link
              href={`mailto:${brand.email}`}
              className="group mt-8 inline-flex items-center gap-2 bg-[#8e292b] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#882731]"
            >
              Teklif Talep Et
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <div className="space-y-4">
              <a
                href={`tel:${brand.phone.replace(/\s/g, "")}`}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[#8e292b]/50 hover:bg-white/10"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#8e292b]" />
                <div>
                  <p className="text-xs tracking-widest text-white/40 uppercase">Telefon</p>
                  <p className="mt-1 font-display text-lg text-white">{brand.phone}</p>
                </div>
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[#8e292b]/50 hover:bg-white/10"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#8e292b]" />
                <div>
                  <p className="text-xs tracking-widest text-white/40 uppercase">E-posta</p>
                  <p className="mt-1 font-display text-lg text-white">{brand.email}</p>
                </div>
              </a>
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8e292b]" />
                <div>
                  <p className="text-xs tracking-widest text-white/40 uppercase">Adres</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">{brand.address}</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
