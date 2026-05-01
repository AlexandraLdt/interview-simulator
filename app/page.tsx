import Link from 'next/link'

const FEATURES = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Smart Question Generation',
    description:
      'AI-crafted behavioral, case, and situational questions tailored to your industry and target role. Paste a job description for hyper-relevant prep.',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-3 3-3-3z" />
      </svg>
    ),
    title: 'Dual Answer Mode',
    description:
      'Write a free-form response to practice articulation, or choose from multiple-choice options to benchmark your judgment against model answers.',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Expert AI Feedback',
    description:
      'Get scored and evaluated against the STAR framework for behavioral questions, or against consulting norms for case and situational questions.',
  },
]

const QUESTION_TYPES = [
  { label: 'Behavioral · STAR', color: 'text-indigo-400', bg: 'bg-indigo-400/10 border-indigo-400/20' },
  { label: 'Case / Analytical', color: 'text-violet-400', bg: 'bg-violet-400/10 border-violet-400/20' },
  { label: 'Situational Judgment', color: 'text-cyan-400', bg: 'bg-cyan-400/10 border-cyan-400/20' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Nav */}
      <nav className="border-b border-slate-800/60 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="font-semibold text-slate-200 tracking-tight">InterviewIQ</span>
        </div>
        <Link
          href="/interview"
          className="text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors"
        >
          Start Practice →
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-28 text-center max-w-4xl mx-auto">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />
        </div>

        <div className="relative space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-1.5 text-xs font-medium text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Personalized for Finance &amp; Consulting
          </div>

          <h1 className="text-5xl font-bold tracking-tight text-slate-100 leading-tight">
            Ace your next
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              {' '}interview
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
            AI-powered interview prep calibrated to consulting and finance standards.
            Practice STAR responses, case questions, and situational judgment — then get
            expert feedback instantly.
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/interview"
              className="px-6 py-3 rounded-xl font-semibold text-sm
                bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500
                text-white shadow-lg shadow-indigo-900/40 transition-all duration-150 active:scale-[0.98]"
            >
              Start Practice Session
            </Link>
            <span className="text-slate-600 text-sm">Free · No account needed</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {QUESTION_TYPES.map((q) => (
              <span
                key={q.label}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${q.bg} ${q.color}`}
              >
                {q.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-24 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-3 hover:border-slate-700 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-indigo-400">
                {f.icon}
              </div>
              <h3 className="font-semibold text-slate-200">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="border-t border-slate-800/60 px-6 py-16 text-center">
        <p className="text-slate-500 text-sm mb-4">Ready to sharpen your answers?</p>
        <Link
          href="/interview"
          className="px-6 py-3 rounded-xl font-semibold text-sm
            bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500
            text-white shadow-lg shadow-indigo-900/40 transition-all duration-150 active:scale-[0.98]"
        >
          Start Now →
        </Link>
      </section>
    </div>
  )
}
