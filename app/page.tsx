export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Prompt Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Alert When AI Prompts<br />
          <span className="text-[#58a6ff]">Start Degrading Performance</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Continuously monitor your AI prompt outputs against baseline quality metrics.
          Get instant alerts via email or Slack before users notice the drop.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $29/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">No credit card required for 7-day trial</p>

        <div className="grid grid-cols-3 gap-6 mt-14 text-center">
          {[
            ['Webhook Ingestion', 'Capture every prompt execution automatically'],
            ['Drift Detection', 'Compare outputs against your quality baseline'],
            ['Instant Alerts', 'Email & Slack notifications when thresholds breach'],
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold text-sm mb-1">{title}</p>
              <p className="text-[#8b949e] text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$29</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited prompt monitors',
              'Webhook integrations',
              'Historical performance dashboard',
              'Email & Slack alerts',
              'Baseline snapshot management',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            [
              'How does drift detection work?',
              'You send prompt executions to our webhook endpoint. We score each output against your saved baseline using configurable quality metrics (semantic similarity, length, keyword presence) and flag deviations beyond your threshold.'
            ],
            [
              'What AI providers are supported?',
              'Any provider you can call from code — OpenAI, Anthropic, Mistral, Cohere, and self-hosted models. You control the integration via our simple webhook API.'
            ],
            [
              'Can I set custom alert thresholds?',
              'Yes. Each prompt monitor has its own sensitivity settings. You choose the metric weights and the degradation percentage that triggers an alert.'
            ],
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="text-white font-semibold mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Prompt Drift Detector. All rights reserved.
      </footer>
    </main>
  )
}
