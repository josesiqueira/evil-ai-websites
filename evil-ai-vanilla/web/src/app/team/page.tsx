import type { Metadata } from "next";
import { PIS, RESEARCHERS } from "@/lib/constants";
import TeamCard from "@/components/TeamCard";

export const metadata: Metadata = {
  title: "Team | EVIL-AI",
  description:
    "Meet the 15 researchers behind the EVIL-AI project at Tampere University.",
};

export default function TeamPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 bg-evil-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.06)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Our People
            </span>
          </div>
          <h1 className="heading-xl text-white mb-6">
            The <span className="gradient-text">Team</span>
          </h1>
          <p className="text-xl text-evil-text/70 max-w-3xl">
            A multidisciplinary team of 15 researchers from Tampere University,
            combining expertise in Information and Knowledge Management,
            Software Engineering, and Gamification.
          </p>
        </div>
      </section>

      {/* Principal Investigators */}
      <section className="section-padding bg-evil-black">
        <div className="section-container">
          <div className="flex items-center gap-4 mb-8">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Principal Investigators
            </span>
          </div>

          <p className="text-body max-w-3xl mb-10">
            The project is led by three principal investigators whose combined
            expertise spans Information and Knowledge Management, Software
            Engineering, and Gamification.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl">
            {PIS.map((member) => (
              <TeamCard key={member.name} member={member} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Researchers */}
      <section className="section-padding bg-evil-dark">
        <div className="section-container">
          <div className="flex items-center gap-4 mb-8">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Researchers
            </span>
          </div>

          <p className="text-body max-w-3xl mb-10">
            Our dedicated team of researchers brings diverse backgrounds and
            perspectives to the study of AI risks and ethics.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {RESEARCHERS.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Join / Collaborate CTA */}
      <section className="py-20 bg-evil-black">
        <div className="section-container">
          <div className="glass-card p-12 text-center max-w-3xl mx-auto">
            <h2 className="heading-md text-white mb-4">
              Interested in collaborating?
            </h2>
            <p className="text-body text-evil-muted mb-8">
              We welcome collaboration with researchers, institutions, and
              industry partners who share our commitment to responsible AI.
            </p>
            <a href="/contact" className="btn-primary">
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
