import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research | EVIL-AI",
  description:
    "Learn about the EVIL-AI research project at Tampere University, investigating and mitigating AI agent risks.",
};

export default function ResearchPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 bg-evil-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.06)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              About the Project
            </span>
          </div>
          <h1 className="heading-xl text-white mb-6">
            EVIL-AI <span className="gradient-text">Research</span>
          </h1>
          <p className="text-xl text-evil-text/70 max-w-3xl">
            A four-year research initiative investigating the dark side of
            artificial intelligence at Tampere University.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="section-padding bg-evil-black">
        <div className="section-container">
          <div className="max-w-4xl space-y-12">
            {/* Funding */}
            <div>
              <h2 className="heading-md text-white mb-6">
                Project Overview
              </h2>
              <div className="space-y-6">
                <p className="text-body">
                  The Jane and Aatos Erkko Foundation (JAES) has awarded
                  &euro;1.4 million to Tampere University&apos;s EVIL-AI project,
                  which investigates and mitigates the potential negative impacts
                  of AI agents.
                </p>
                <p className="text-body">
                  Receiving the largest grant in JAES&apos;s second 2024 funding
                  round, the project is led by Professor Henri Pirkkalainen,
                  Professor Pekka Abrahamsson, and Associate Professor Johanna
                  Virkki. Their expertise spans Information and Knowledge
                  Management, Software Engineering, and Gamification.
                </p>
                <p className="text-body">
                  The four-year EVIL-AI project focuses on AI agents, autonomous
                  software systems that can perform tasks without human
                  oversight. The project seeks to pinpoint potential dangers
                  associated with AI agents, particularly unethical or harmful
                  behavior. The goal is to explore how AI systems can be
                  responsibly managed to prevent misuse, laying the groundwork
                  for stronger safeguards and ethical guidelines.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h2 className="heading-md text-white mb-6">
                Project Timeline
              </h2>
              <div className="glass-card p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0">
                  {[
                    { year: "2024", label: "Project Launch", status: "complete" },
                    { year: "2025", label: "Research Phase", status: "active" },
                    { year: "2026", label: "Analysis & Findings", status: "upcoming" },
                    { year: "2027-28", label: "Guidelines & Impact", status: "upcoming" },
                  ].map((phase, i) => (
                    <div key={phase.year} className="flex-1 flex items-center">
                      <div className="text-center flex-1">
                        <div
                          className={`w-4 h-4 rounded-full mx-auto mb-2 ${
                            phase.status === "complete"
                              ? "bg-evil-red"
                              : phase.status === "active"
                              ? "bg-evil-amber animate-pulse-slow"
                              : "bg-evil-light-gray"
                          }`}
                        />
                        <div className="text-lg font-bold text-white">
                          {phase.year}
                        </div>
                        <div className="text-xs text-evil-muted mt-1">
                          {phase.label}
                        </div>
                      </div>
                      {i < 3 && (
                        <div className="hidden md:block w-full h-px bg-evil-border/50 mx-2" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Research Focus Areas */}
            <div>
              <h2 className="heading-md text-white mb-6">
                Research Focus Areas
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                  <div className="text-evil-red mb-3">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Chatbots
                  </h3>
                  <p className="text-sm text-evil-text/70">
                    Investigating how conversational AI can be manipulated to
                    spread misinformation, exhibit bias, or engage in harmful
                    interactions with users.
                  </p>
                </div>

                <div className="glass-card p-6">
                  <div className="text-evil-red mb-3">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Service Robots
                  </h3>
                  <p className="text-sm text-evil-text/70">
                    Exploring the risks posed by autonomous robots operating in
                    real-world environments where unethical behavior can directly
                    impact human safety.
                  </p>
                </div>

                <div className="glass-card p-6">
                  <div className="text-evil-red mb-3">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Metaverse Avatars
                  </h3>
                  <p className="text-sm text-evil-text/70">
                    Studying AI-driven virtual entities in immersive
                    environments that raise concerns about identity
                    manipulation, digital ethics, and virtual safety.
                  </p>
                </div>

                <div className="glass-card p-6">
                  <div className="text-evil-red mb-3">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    AI Agents
                  </h3>
                  <p className="text-sm text-evil-text/70">
                    Researching autonomous software systems that operate without
                    human oversight, focusing on detection and mitigation of
                    harmful autonomous behaviors.
                  </p>
                </div>
              </div>
            </div>

            {/* Funding Info */}
            <div>
              <h2 className="heading-md text-white mb-6">Funding</h2>
              <div className="glass-card p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-evil-red/10 border border-evil-red/30 flex items-center justify-center">
                      <span className="text-2xl font-black text-evil-red">
                        JAE
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      Jane and Aatos Erkko Foundation
                    </h3>
                    <p className="text-evil-text/70">
                      The EVIL-AI project received &euro;1.4 million in
                      funding, the largest grant awarded in the Jane and Aatos
                      Erkko Foundation&apos;s second 2024 funding round. This
                      generous support enables our team to conduct
                      groundbreaking research into AI safety and ethics over a
                      four-year period.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
