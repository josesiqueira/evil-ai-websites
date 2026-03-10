import type { Metadata } from "next";
import { NEWS_ITEMS } from "@/lib/constants";
import NewsCard from "@/components/NewsCard";

export const metadata: Metadata = {
  title: "News & Events | EVIL-AI",
  description: "Latest news and events from the EVIL-AI research project.",
};

export default function NewsPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 bg-evil-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.06)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Stay Updated
            </span>
          </div>
          <h1 className="heading-xl text-white mb-6">
            News & <span className="gradient-text">Events</span>
          </h1>
          <p className="text-xl text-evil-text/70 max-w-3xl">
            The latest updates, announcements, and events from the EVIL-AI
            research project.
          </p>
        </div>
      </section>

      {/* News Items */}
      <section className="section-padding bg-evil-black">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {NEWS_ITEMS.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>

          {/* Upcoming Events Placeholder */}
          <div className="mt-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="red-line" />
              <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
                Upcoming Events
              </span>
            </div>

            <div className="glass-card p-12 text-center max-w-2xl">
              <div className="w-16 h-16 rounded-full bg-evil-gray border border-evil-border/50 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-evil-muted"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Upcoming Events
              </h3>
              <p className="text-evil-muted">
                Upcoming events will be published soon. Stay tuned for
                conferences, workshops, and seminars related to AI safety
                research.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
