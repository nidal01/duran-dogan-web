import { StickyBar } from "@/components/layout/StickyBar";
import { Hero } from "@/components/sections/Hero";
import { SplitIntro } from "@/components/sections/SplitIntro";
import { StatsBar } from "@/components/sections/StatsBar";
import { About } from "@/components/sections/About";
import { ProductionProcess } from "@/components/sections/ProductionProcess";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Sustainability } from "@/components/sections/Sustainability";
import { GlobalReach } from "@/components/sections/GlobalReach";
import { Factories } from "@/components/sections/Factories";
import { Mission } from "@/components/sections/Mission";
import { Testimonials } from "@/components/sections/Testimonials";
import { Certifications } from "@/components/sections/Certifications";
import { Clients } from "@/components/sections/Clients";
import { News } from "@/components/sections/News";
import { ContactCTA } from "@/components/sections/ContactCTA";

/** Anasayfa bölümleri — Next ve WordPress embed ortak */
export function HomePage({ showStickyBar = true }: { showStickyBar?: boolean }) {
  return (
    <>
      <main className="dd-home-main">
        <Hero />
        <SplitIntro />
        <StatsBar />
        <About />
        <ProductionProcess />
        <Services />
        <Portfolio />
        <Sustainability />
        <GlobalReach />
        <Factories />
        <Mission />
        <Testimonials />
        <Certifications />
        <Clients />
        <News />
        <ContactCTA />
      </main>
      {showStickyBar ? <StickyBar /> : null}
    </>
  );
}
