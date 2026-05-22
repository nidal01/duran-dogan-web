"use client";

import { brand } from "@/lib/data";
import { siteUrl } from "@/lib/site-links";
import { cn } from "@/lib/utils";
import { ArrowRight, Mail, Phone, Printer } from "lucide-react";
import { useEffect, useState } from "react";

export function StickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-4 left-1/2 z-[60] flex w-[min(94vw,1100px)] -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-white/15 bg-[#8A1538]/95 px-3 py-2.5 text-white shadow-2xl backdrop-blur-xl transition-all duration-500 sm:bottom-6 sm:gap-4 sm:px-4 sm:py-3 md:px-8",
        "max-md:mb-[env(safe-area-inset-bottom)]",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      )}
    >
      <div className="hidden flex-wrap items-center gap-6 text-sm md:flex">
        <span className="flex items-center gap-2">
          <Mail className="h-4 w-4 opacity-80" />
          {brand.email}
        </span>
        <span className="flex items-center gap-2">
          <Phone className="h-4 w-4 opacity-80" />
          {brand.phone}
        </span>
        <span className="hidden items-center gap-2 lg:flex">
          <Printer className="h-4 w-4 opacity-80" />
          Fax: {brand.fax}
        </span>
      </div>
      <a
        href={siteUrl("contact")}
        className="ml-auto flex w-full items-center justify-center gap-2 rounded-full border border-white/50 px-6 py-2.5 text-sm font-bold tracking-wide transition hover:bg-white hover:text-[#8A1538] md:ml-0 md:w-auto"
      >
        TEKLİF ALIN
        <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}
