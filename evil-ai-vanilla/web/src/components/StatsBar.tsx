import { STATS } from "@/lib/constants";

export default function StatsBar() {
  return (
    <section id="stats" className="relative py-12 md:py-16 bg-evil-dark border-y border-evil-border/30">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.03)_0%,transparent_70%)]" />
      <div className="section-container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-evil-muted font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
