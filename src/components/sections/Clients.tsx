import { clients } from "@/lib/data";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function Clients() {
  return (
    <section className="border-y border-[#D3DCE0] bg-white py-16">
      <div className="section-container mx-auto max-w-7xl">
        <SectionReveal>
          <p className="mb-10 text-center text-xs font-bold tracking-[0.3em] text-[#898A8E] uppercase">
            Güvenen Markalar
          </p>
          <div className="grid grid-cols-2 gap-px bg-[#D3DCE0] md:grid-cols-3 lg:grid-cols-6">
            {clients.map((name) => (
              <div
                key={name}
                className="flex min-h-[100px] items-center justify-center bg-white px-6 py-8 text-center text-sm font-semibold text-[#181D4E]/25 transition hover:text-[#8e292b]"
              >
                {name}
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
