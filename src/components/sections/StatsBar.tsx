import { highlightStats } from "@/lib/data";

export function StatsBar() {
  return (
    <section
      id="stats-bar"
      className="relative overflow-hidden bg-[#0B0D26] py-10 sm:py-14 md:py-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(142,41,43,0.35)_0%,transparent_60%)]" />
      <div className="section-container relative mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:gap-10 md:grid-cols-4 md:gap-8">
        {highlightStats.map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <span className="font-display text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
              {stat.value}
              {stat.suffix}
            </span>
            <p className="mt-2 text-xs tracking-[0.2em] text-white/45 uppercase">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
