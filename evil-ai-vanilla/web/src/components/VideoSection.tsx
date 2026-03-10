export default function VideoSection() {
  return (
    <section className="relative section-padding bg-evil-dark overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.03)_0%,transparent_60%)]" />

      <div className="section-container relative z-10">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="red-line" />
          <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
            Videos
          </span>
        </div>

        <h2 className="heading-lg text-white mb-6">
          Watch. <span className="gradient-text">Learn. Act.</span>
        </h2>

        <p className="text-body max-w-2xl mb-12">
          Video content from the EVIL-AI team will appear here, including
          research presentations, interviews, and educational content about AI
          risks and safety.
        </p>

        {/* Placeholder Video Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {/* Yle Areena Interview Placeholder */}
          <div className="glass-card overflow-hidden group">
            <div className="aspect-video bg-evil-light-gray/30 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-evil-red/5 to-evil-amber/5" />
              <div className="relative text-center">
                <svg
                  className="w-16 h-16 mx-auto text-evil-muted group-hover:text-evil-red transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-xs text-evil-muted mt-2">Coming Soon</p>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-white">
                Yle Areena Interview
              </h3>
              <p className="text-xs text-evil-muted mt-1">
                Prof. Pirkkalainen discusses AI risks on Finnish national
                television
              </p>
            </div>
          </div>

          {/* Generic Video Placeholder */}
          <div className="glass-card overflow-hidden group">
            <div className="aspect-video bg-evil-light-gray/30 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-evil-amber/5 to-evil-red/5" />
              <div className="relative text-center">
                <svg
                  className="w-16 h-16 mx-auto text-evil-muted group-hover:text-evil-red transition-colors"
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
                <p className="text-xs text-evil-muted mt-2">Coming Soon</p>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-white">
                Research Presentations
              </h3>
              <p className="text-xs text-evil-muted mt-1">
                Team presentations and talks about EVIL-AI findings
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
