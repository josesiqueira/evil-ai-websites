import type { Metadata } from "next";
import PlaceholderSection from "@/components/PlaceholderSection";

export const metadata: Metadata = {
  title: "Videos | EVIL-AI",
  description: "Video content from the EVIL-AI research team at Tampere University.",
};

export default function VideosPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 bg-evil-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.06)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Media
            </span>
          </div>
          <h1 className="heading-xl text-white mb-6">
            <span className="gradient-text">Videos</span>
          </h1>
          <p className="text-xl text-evil-text/70 max-w-3xl">
            Presentations, interviews, and educational content about AI risks
            and safety from the EVIL-AI team.
          </p>
        </div>
      </section>

      {/* Placeholder */}
      <section className="section-padding bg-evil-black">
        <div className="section-container">
          <PlaceholderSection
            title="Video Content"
            subtitle="Coming Soon"
            message="Video content from the team will appear here. Look out for the Yle Areena interview with Prof. Pirkkalainen discussing the risks of artificial intelligence."
            icon={
              <div className="w-20 h-20 rounded-full bg-evil-gray border border-evil-border/50 flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-evil-muted"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
            }
          />
        </div>
      </section>
    </div>
  );
}
