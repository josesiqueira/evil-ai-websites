"use client";

import { useState } from "react";
import { PI_EMAILS } from "@/lib/constants";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setSuccessMessage(
        data.message || "Your message has been sent successfully. We will get back to you soon."
      );
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to send message"
      );
    }
  };

  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 bg-evil-dark overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.06)_0%,transparent_60%)]" />
        <div className="section-container relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              Reach Out
            </span>
          </div>
          <h1 className="heading-xl text-white mb-6">
            <span className="gradient-text">Contact</span> Us
          </h1>
          <p className="text-xl text-evil-text/70 max-w-3xl">
            Have questions about the EVIL-AI project? Interested in
            collaboration? Get in touch with our team.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-evil-black">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl">
            {/* Contact Information */}
            <div>
              <h2 className="heading-md text-white mb-6">
                Principal Investigators
              </h2>
              <p className="text-body text-evil-muted mb-8">
                Reach out directly to our principal investigators for inquiries
                about the EVIL-AI project, collaboration opportunities, or media
                requests.
              </p>

              <div className="space-y-6">
                {PI_EMAILS.map((pi) => (
                  <div
                    key={pi.email}
                    className="glass-card p-6 hover:border-evil-red/30 transition-colors"
                  >
                    <h3 className="text-white font-semibold mb-1">
                      {pi.name}
                    </h3>
                    <a
                      href={`mailto:${pi.email}`}
                      className="text-evil-red hover:text-evil-amber transition-colors text-sm flex items-center gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      {pi.email}
                    </a>
                  </div>
                ))}
              </div>

              {/* University Info */}
              <div className="mt-10 glass-card p-6">
                <h3 className="text-white font-semibold mb-2">
                  Tampere University
                </h3>
                <p className="text-sm text-evil-muted">
                  Kalevantie 4, 33100 Tampere, Finland
                </p>
                <a
                  href="https://www.tuni.fi/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-sm text-evil-red hover:text-evil-amber transition-colors"
                >
                  Visit University Website
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="heading-md text-white mb-6">Send a Message</h2>
              <p className="text-body text-evil-muted mb-8">
                Fill out the form below and we will get back to you as soon as
                possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-evil-text mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full bg-evil-gray/50 border border-evil-border/50 rounded-lg px-4 py-3 text-white placeholder-evil-muted focus:outline-none focus:border-evil-red/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-evil-text mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="w-full bg-evil-gray/50 border border-evil-border/50 rounded-lg px-4 py-3 text-white placeholder-evil-muted focus:outline-none focus:border-evil-red/50 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-evil-text mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    className="w-full bg-evil-gray/50 border border-evil-border/50 rounded-lg px-4 py-3 text-white placeholder-evil-muted focus:outline-none focus:border-evil-red/50 transition-colors resize-none"
                    placeholder="Tell us about your inquiry..."
                  />
                </div>

                {/* Status Messages */}
                {status === "success" && (
                  <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
                    <p className="text-sm text-green-400">
                      {successMessage}
                    </p>
                  </div>
                )}

                {status === "error" && (
                  <div className="p-4 bg-evil-red/10 border border-evil-red/30 rounded-lg">
                    <p className="text-sm text-evil-red">
                      {errorMessage || "Failed to send message. Please try again."}
                    </p>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
