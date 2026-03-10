export default function MissionSection() {
  const focusAreas = [
    {
      title: "AI Agents",
      description:
        "Autonomous software systems that can perform tasks without human oversight, and the risks they pose when acting unethically.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: "Chatbots",
      description:
        "Conversational AI systems that can manipulate, deceive, or spread misinformation when poorly designed or intentionally misused.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
    },
    {
      title: "Service Robots",
      description:
        "Physical AI systems operating in real-world environments where unethical behavior can directly impact human safety and well-being.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: "Metaverse Avatars",
      description:
        "AI-driven virtual entities in immersive environments that raise new concerns about identity, manipulation, and digital ethics.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative section-padding bg-evil-dark overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_left,rgba(245,158,11,0.03)_0%,transparent_60%)]" />

      <div className="section-container relative z-10">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="red-line" />
          <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
            What We Do
          </span>
        </div>

        {/* Heading */}
        <h2 className="heading-lg text-white mb-6 max-w-4xl">
          Understanding AI risks.{" "}
          <span className="gradient-text">Building responsible safeguards.</span>
        </h2>

        <p className="text-body max-w-3xl mb-6">
          The EVIL-AI project seeks to pinpoint potential dangers associated with
          AI agents, particularly unethical or harmful behavior. Our goal is to
          explore how AI systems can be responsibly managed to prevent misuse,
          laying the groundwork for stronger safeguards and ethical guidelines.
        </p>

        <p className="text-body max-w-3xl mb-12">
          Our research investigates how to develop AI responsibly, examining the
          ethical, legal, and societal implications of artificial intelligence
          systems. By studying AI agents, chatbots, service robots, and metaverse
          avatars, we aim to produce actionable frameworks and tools that help
          organizations deploy AI in ways that are transparent, fair, and
          accountable.
        </p>

        {/* Focus Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {focusAreas.map((area) => (
            <div
              key={area.title}
              className="glass-card p-8 hover:border-evil-red/30 transition-all duration-300 group"
            >
              <div className="text-evil-red mb-4 group-hover:scale-110 transition-transform duration-300">
                {area.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {area.title}
              </h3>
              <p className="text-evil-text/70 leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        {/* Funding Acknowledgement */}
        <div className="mt-16 glass-card p-8 text-center">
          <p className="text-evil-muted text-sm uppercase tracking-wider mb-3">
            Funded by
          </p>
          <p className="text-lg text-white font-semibold">
            Jane and Aatos Erkko Foundation (JAES)
          </p>
          <p className="text-evil-muted mt-2">
            Largest grant in JAES&apos;s second 2024 funding round
          </p>
        </div>
      </div>
    </section>
  );
}
