'use client'

interface JobDescriptionInputProps {
  value: string
  onChange: (v: string) => void
  disabled: boolean
}

export default function JobDescriptionInput({ value, onChange, disabled }: JobDescriptionInputProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
        Job Description{' '}
        <span className="normal-case font-normal text-slate-600 tracking-normal">(optional)</span>
      </p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Paste a job description or URL to tailor questions to the role…"
        rows={4}
        className="w-full rounded-xl border border-slate-700 bg-slate-800/40 text-slate-300 placeholder-slate-600
          text-sm px-4 py-3 resize-none focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30
          transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      />
    </div>
  )
}
