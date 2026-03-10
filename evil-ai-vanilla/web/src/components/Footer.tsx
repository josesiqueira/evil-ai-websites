import Link from "next/link";
import { PI_EMAILS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-evil-dark border-t border-evil-border/50">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-black tracking-tighter text-white">
                EVIL
              </span>
              <span className="text-2xl font-black tracking-tighter text-evil-red">
                -AI
              </span>
            </div>
            <p className="text-sm text-evil-muted leading-relaxed mb-4">
              Investigating the dark side of AI to understand and mitigate its
              risks for responsible use.
            </p>
            <p className="text-xs text-evil-muted">
              A research project at{" "}
              <a
                href="https://www.tuni.fi/en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-evil-text/70 hover:text-evil-red transition-colors"
              >
                Tampere University
              </a>
            </p>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Principal Investigators
            </h3>
            <ul className="space-y-3">
              {PI_EMAILS.map((pi) => (
                <li key={pi.email}>
                  <p className="text-sm text-evil-text/80">{pi.name}</p>
                  <a
                    href={`mailto:${pi.email}`}
                    className="text-sm text-evil-muted hover:text-evil-red transition-colors"
                  >
                    {pi.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/research"
                  className="text-sm text-evil-muted hover:text-evil-red transition-colors"
                >
                  Research
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="text-sm text-evil-muted hover:text-evil-red transition-colors"
                >
                  Team
                </Link>
              </li>
              <li>
                <Link
                  href="/publications"
                  className="text-sm text-evil-muted hover:text-evil-red transition-colors"
                >
                  Publications
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-evil-muted hover:text-evil-red transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">
                Funding
              </h3>
              <p className="text-sm text-evil-muted">
                Funded by the Jane and Aatos Erkko Foundation (JAES)
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-evil-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-evil-muted">
            &copy; {new Date().getFullYear()} EVIL-AI Research Project, Tampere
            University. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-evil-muted hover:text-evil-red transition-colors"
            >
              Privacy Policy
            </Link>
            <a
              href="https://www.tuni.fi/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-evil-muted hover:text-evil-red transition-colors"
            >
              Tampere University
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
