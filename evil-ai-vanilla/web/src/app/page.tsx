import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import ProblemSection from "@/components/ProblemSection";
import MissionSection from "@/components/MissionSection";
import TeamPreview from "@/components/TeamPreview";
import ChatInline from "@/components/ChatInline";
import VideoSection from "@/components/VideoSection";
import NewsCard from "@/components/NewsCard";
import { NEWS_ITEMS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <HeroSection />

      {/* 2. STATS BAR */}
      <StatsBar />

      {/* 3. THE PROBLEM */}
      <ProblemSection />

      {/* 4. WHAT WE DO */}
      <MissionSection />

      {/* 5. THE TEAM */}
      <TeamPreview />

      {/* 6. RESEARCH CHAT */}
      <section id="chat" className="relative section-padding bg-evil-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.04)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          {/* Section Label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Research Assistant
            </span>
          </div>

          <h2 className="heading-lg text-white mb-4 text-center">
            Ask our <span className="gradient-text">AI Research Assistant</span>
          </h2>

          <p className="text-body text-center max-w-2xl mx-auto mb-12">
            Ask our AI research assistant anything about the project&apos;s
            publications. Powered by our RAG system grounded in EVIL-AI research
            papers.
          </p>

          <ChatInline />
        </div>
      </section>

      {/* 7. VIDEOS */}
      <VideoSection />

      {/* 8. NEWS */}
      <section className="relative section-padding bg-evil-black overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,158,11,0.03)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          {/* Section Label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              News & Events
            </span>
          </div>

          <h2 className="heading-lg text-white mb-12">
            Latest <span className="gradient-text">Updates</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {NEWS_ITEMS.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
