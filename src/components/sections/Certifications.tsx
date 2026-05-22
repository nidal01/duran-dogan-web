import { certifications } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function Certifications() {
  return (
    <section className="border-y border-[#D3DCE0] bg-white py-16 md:py-20">
      <div className="section-container mx-auto max-w-7xl">
        <SectionReveal className="text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-[#8e292b] uppercase">
            Kalite & Sertifikalar
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#181D4E] md:text-3xl">
            Uluslararası Standartlarda Üretim
          </h2>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {certifications.map((cert, i) => (
            <SectionReveal key={cert.name} delay={i * 0.05}>
              <div className="flex flex-col items-center rounded-xl border border-[#D3DCE0] bg-[#F9F9F9] px-4 py-6 text-center transition hover:border-[#8e292b] hover:bg-white">
                <span className="font-display text-lg font-bold text-[#8e292b]">{cert.name}</span>
                <span className="mt-1 text-[10px] tracking-wider text-[#898A8E] uppercase">
                  {cert.desc}
                </span>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
