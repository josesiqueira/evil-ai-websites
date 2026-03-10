import Link from "next/link";
import { PIS } from "@/lib/constants";
import TeamCard from "./TeamCard";

export default function TeamPreview() {
  return (
    <section className="relative section-padding bg-evil-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(220,38,38,0.04)_0%,transparent_60%)]" />

      <div className="section-container relative z-10">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="red-line" />
          <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
            The Team
          </span>
        </div>

        <h2 className="heading-lg text-white mb-4">
          Led by <span className="gradient-text">world-class researchers.</span>
        </h2>

        <p className="text-body max-w-2xl mb-12">
          A multidisciplinary team of 15 researchers across Information
          Management, Software Engineering, and Gamification.
        </p>

        {/* Principal Investigators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
          {PIS.map((member) => (
            <TeamCard key={member.name} member={member} featured />
          ))}
        </div>

        {/* CTA to full team page */}
        <div className="text-center">
          <Link href="/team" className="btn-secondary">
            Meet the Full Team
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
