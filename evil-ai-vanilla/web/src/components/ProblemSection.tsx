export default function ProblemSection() {
  return (
    <section id="problem" className="relative section-padding bg-evil-black overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_right,rgba(220,38,38,0.04)_0%,transparent_60%)]" />

      <div className="section-container relative z-10">
        <div className="max-w-4xl">
          {/* Section Label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="red-line" />
            <span className="text-sm font-mono font-medium tracking-widest uppercase text-evil-red">
              The Problem
            </span>
          </div>

          {/* Heading */}
          <h2 className="heading-lg text-white mb-8">
            AI is powerful.{" "}
            <span className="gradient-text">But power without oversight is dangerous.</span>
          </h2>

          {/* Body */}
          <div className="space-y-6">
            <p className="text-body text-lg md:text-xl leading-relaxed">
              This initiative is focused on addressing the dark side of
              artificial intelligence, where advanced AI systems pose risks such
              as bias, lack of transparency, and potential threats to privacy and
              security.
            </p>

            <p className="text-body">
              As AI agents become more autonomous, capable of performing complex
              tasks without human oversight, the potential for misuse grows
              exponentially. From biased decision-making to privacy violations,
              from manipulative chatbots to unethical service robots, the threats
              are real and multiplying.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
              {[
                {
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  ),
                  title: "Bias & Discrimination",
                  desc: "AI systems can perpetuate and amplify societal biases at scale.",
                },
                {
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ),
                  title: "Lack of Transparency",
                  desc: "Black-box models make decisions that cannot be explained or audited.",
                },
                {
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  ),
                  title: "Privacy Threats",
                  desc: "Autonomous AI agents can collect and exploit personal data.",
                },
                {
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  title: "Autonomous Misuse",
                  desc: "AI agents acting without oversight can cause cascading harm.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="glass-card p-5 hover:border-evil-red/30 transition-colors duration-300"
                >
                  <div className="text-evil-red mb-3">{item.icon}</div>
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-evil-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
