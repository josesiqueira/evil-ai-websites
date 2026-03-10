"use client";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-evil-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.08)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.04)_0%,transparent_50%)]" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating Accent Elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-evil-red/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-evil-amber/5 rounded-full blur-3xl animate-pulse-slow animate-delay-500" />

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        {/* Overline */}
        <div className="animate-fade-in mb-6">
          <span className="inline-block px-4 py-1.5 text-xs font-mono font-medium tracking-widest uppercase text-evil-red border border-evil-red/30 rounded-full">
            Tampere University Research Project
          </span>
        </div>

        {/* Main Title */}
        <h1 className="animate-fade-in animate-delay-200">
          <span className="block heading-xl text-white mb-2">EVIL</span>
          <span className="block heading-xl gradient-text">-AI</span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-in animate-delay-300 mt-8 max-w-3xl mx-auto text-lg sm:text-xl md:text-2xl text-evil-text/70 font-light leading-relaxed">
          Where we investigate the dark side of AI to understand and mitigate its
          risks for responsible use.
        </p>

        {/* CTA */}
        <div className="animate-fade-in animate-delay-500 mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#problem" className="btn-primary text-lg px-8 py-4">
            Explore Our Mission
          </a>
          <a href="#chat" className="btn-secondary text-lg px-8 py-4">
            Ask Our AI Assistant
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-fade-in animate-delay-700 mt-20">
          <a
            href="#stats"
            className="inline-flex flex-col items-center text-evil-muted hover:text-evil-red transition-colors"
          >
            <span className="text-xs font-mono tracking-widest uppercase mb-2">
              Scroll
            </span>
            <svg
              className="w-5 h-5 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
