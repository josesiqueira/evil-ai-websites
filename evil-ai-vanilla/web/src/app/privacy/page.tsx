import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | EVIL-AI",
  description:
    "Privacy policy for the EVIL-AI research project website at Tampere University.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 bg-evil-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.06)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Legal
            </span>
          </div>
          <h1 className="heading-xl text-white mb-6">
            <span className="gradient-text">Privacy</span> Policy
          </h1>
          <p className="text-xl text-evil-text/70 max-w-3xl">
            How we collect, use, and protect your personal data in compliance
            with the EU General Data Protection Regulation (GDPR).
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-evil-black">
        <div className="section-container">
          <div className="max-w-4xl space-y-12">
            {/* Data Controller */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">1. Data Controller</h2>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                The data controller for this website is:
              </p>
              <div className="text-evil-text/70 leading-relaxed space-y-1">
                <p className="font-semibold text-white">
                  Tampere University (Tampereen yliopisto)
                </p>
                <p>Kalevantie 4, 33100 Tampere, Finland</p>
                <p>
                  Website:{" "}
                  <a
                    href="https://www.tuni.fi/en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-evil-red hover:text-evil-amber transition-colors"
                  >
                    www.tuni.fi
                  </a>
                </p>
              </div>
            </div>

            {/* Data Collection */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">
                2. Data We Collect
              </h2>
              <p className="text-evil-text/70 leading-relaxed mb-6">
                We collect personal data only when necessary for the operation of
                this website and our research communication purposes.
              </p>

              <h3 className="text-lg font-semibold text-white mb-3">
                2.1 Contact Form Submissions
              </h3>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                When you submit a message through our contact form, we collect:
              </p>
              <ul className="list-disc list-inside text-evil-text/70 leading-relaxed space-y-2 mb-6 ml-4">
                <li>Your name</li>
                <li>Your email address</li>
                <li>The content of your message</li>
              </ul>
              <p className="text-evil-text/70 leading-relaxed mb-6">
                This data is used solely to respond to your inquiry and is not
                shared with third parties beyond the research team.
              </p>

              <h3 className="text-lg font-semibold text-white mb-3">
                2.2 Chat Assistant Interactions
              </h3>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                When you interact with our AI research assistant, we may process
                the questions you submit in order to provide relevant answers
                based on our published research. Chat messages are processed in
                real time and are not stored persistently or linked to any
                identifying information.
              </p>

              <h3 className="text-lg font-semibold text-white mb-3">
                2.3 Server Logs
              </h3>
              <p className="text-evil-text/70 leading-relaxed">
                Our web servers may automatically collect technical information
                such as IP addresses, browser type, and access timestamps for
                security and operational purposes. These logs are retained for a
                limited period and are not used to identify individual users.
              </p>
            </div>

            {/* Cookies */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">3. Cookies</h2>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                This website uses only essential cookies that are strictly
                necessary for the website to function. We do not use tracking
                cookies, advertising cookies, or third-party analytics cookies.
              </p>
              <p className="text-evil-text/70 leading-relaxed">
                No personal data is sent to third-party services through
                cookies. All fonts and assets are self-hosted to prevent
                unauthorized data transfers.
              </p>
            </div>

            {/* Legal Basis */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">
                4. Legal Basis for Processing
              </h2>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                We process personal data on the following legal bases under the
                GDPR:
              </p>
              <ul className="list-disc list-inside text-evil-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <span className="font-semibold text-white">
                    Legitimate interest
                  </span>{" "}
                  (Article 6(1)(f)) -- for server logs and security monitoring
                </li>
                <li>
                  <span className="font-semibold text-white">Consent</span>{" "}
                  (Article 6(1)(a)) -- when you voluntarily submit information
                  through our contact form
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Public interest / scientific research
                  </span>{" "}
                  (Article 6(1)(e)) -- for academic research purposes where
                  applicable
                </li>
              </ul>
            </div>

            {/* Data Processors */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">
                5. Data Processors and Hosting
              </h2>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                This website and its associated services are hosted and operated
                in collaboration with:
              </p>
              <ul className="list-disc list-inside text-evil-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <span className="font-semibold text-white">
                    Tampere University
                  </span>{" "}
                  -- data controller and primary research institution
                </li>
                <li>
                  <span className="font-semibold text-white">
                    CSC -- IT Center for Science
                  </span>{" "}
                  -- Finnish national research infrastructure provider, hosting
                  compute and storage services within the EU/EEA
                </li>
              </ul>
              <p className="text-evil-text/70 leading-relaxed mt-4">
                All data processing takes place within the European Union /
                European Economic Area (EU/EEA). No personal data is transferred
                outside the EU/EEA.
              </p>
            </div>

            {/* Data Retention */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">
                6. Data Retention
              </h2>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                Contact form submissions are retained only as long as necessary
                to respond to your inquiry, after which they are deleted.
              </p>
              <p className="text-evil-text/70 leading-relaxed">
                Server logs are retained for a maximum of 90 days for security
                purposes and are then automatically purged.
              </p>
            </div>

            {/* GDPR Rights */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">
                7. Your Rights Under the GDPR
              </h2>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                Under the General Data Protection Regulation, you have the
                following rights regarding your personal data:
              </p>
              <ul className="list-disc list-inside text-evil-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <span className="font-semibold text-white">
                    Right of access
                  </span>{" "}
                  -- you may request a copy of the personal data we hold about
                  you
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Right to rectification
                  </span>{" "}
                  -- you may request correction of inaccurate data
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Right to erasure
                  </span>{" "}
                  -- you may request deletion of your personal data
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Right to restrict processing
                  </span>{" "}
                  -- you may request that we limit how your data is processed
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Right to data portability
                  </span>{" "}
                  -- you may request your data in a structured,
                  machine-readable format
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Right to object
                  </span>{" "}
                  -- you may object to data processing based on legitimate
                  interest
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Right to withdraw consent
                  </span>{" "}
                  -- where processing is based on consent, you may withdraw it
                  at any time
                </li>
              </ul>
              <p className="text-evil-text/70 leading-relaxed mt-4">
                To exercise any of these rights, please contact us using the
                information provided below.
              </p>
            </div>

            {/* Contact for Data Protection */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">
                8. Data Protection Inquiries
              </h2>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                For questions about this privacy policy, data protection
                practices, or to exercise your GDPR rights, please contact:
              </p>
              <div className="text-evil-text/70 leading-relaxed space-y-1 mb-6">
                <p className="font-semibold text-white">EVIL-AI Research Team</p>
                <p>Tampere University</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:henri.pirkkalainen@tuni.fi"
                    className="text-evil-red hover:text-evil-amber transition-colors"
                  >
                    henri.pirkkalainen@tuni.fi
                  </a>
                </p>
              </div>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                You may also contact Tampere University&apos;s Data Protection
                Officer:
              </p>
              <div className="text-evil-text/70 leading-relaxed space-y-1">
                <p className="font-semibold text-white">
                  Data Protection Officer
                </p>
                <p>Tampere University</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:dpo@tuni.fi"
                    className="text-evil-red hover:text-evil-amber transition-colors"
                  >
                    dpo@tuni.fi
                  </a>
                </p>
              </div>
            </div>

            {/* Supervisory Authority */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">
                9. Supervisory Authority
              </h2>
              <p className="text-evil-text/70 leading-relaxed mb-4">
                If you believe your data protection rights have been violated,
                you have the right to lodge a complaint with the Finnish data
                protection authority:
              </p>
              <div className="text-evil-text/70 leading-relaxed space-y-1">
                <p className="font-semibold text-white">
                  Office of the Data Protection Ombudsman
                  (Tietosuojavaltuutetun toimisto)
                </p>
                <p>Lintulahdenkuja 4, 00530 Helsinki, Finland</p>
                <p>
                  Website:{" "}
                  <a
                    href="https://tietosuoja.fi/en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-evil-red hover:text-evil-amber transition-colors"
                  >
                    tietosuoja.fi
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:tietosuoja@om.fi"
                    className="text-evil-red hover:text-evil-amber transition-colors"
                  >
                    tietosuoja@om.fi
                  </a>
                </p>
              </div>
            </div>

            {/* Updates */}
            <div className="glass-card p-8">
              <h2 className="heading-md text-white mb-4">
                10. Changes to This Policy
              </h2>
              <p className="text-evil-text/70 leading-relaxed">
                We may update this privacy policy from time to time to reflect
                changes in our practices or legal requirements. Any significant
                changes will be communicated on this page. We encourage you to
                review this policy periodically.
              </p>
              <p className="text-evil-muted text-sm mt-4">
                Last updated: March 2026
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
