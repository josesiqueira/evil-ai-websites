import type { Metadata } from "next";
import PlaceholderSection from "@/components/PlaceholderSection";

export const metadata: Metadata = {
  title: "Publications | EVIL-AI",
  description: "Research publications from the EVIL-AI project at Tampere University.",
};

export default function PublicationsPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 bg-evil-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.06)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Academic Output
            </span>
          </div>
          <h1 className="heading-xl text-white mb-6">
            <span className="gradient-text">Publications</span>
          </h1>
          <p className="text-xl text-evil-text/70 max-w-3xl">
            Peer-reviewed research papers and publications from the EVIL-AI
            research team.
          </p>
        </div>
      </section>

      {/* Placeholder */}
      <section className="section-padding bg-evil-black">
        <div className="section-container">
          <PlaceholderSection
            title="Publications"
            subtitle="Coming Soon"
            message="Research papers will be published here. Our team is actively conducting research and preparing publications on AI safety, ethics, and the risks posed by autonomous AI agents."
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
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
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
