'use client'

import { GeneratedQuestion } from '@/lib/types'

const TYPE_LABELS = {
  behavioral: { label: 'Behavioral · STAR', color: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20' },
  case: { label: 'Case / Open-ended', color: 'text-violet-400 bg-violet-400/10 border-violet-400/20' },
  situational: { label: 'Situational Judgment', color: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20' },
}

interface QuestionCardProps {
  question: GeneratedQuestion
}

export default function QuestionCard({ question }: QuestionCardProps) {
  const meta = TYPE_LABELS[question.type]
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 space-y-4">
      <div className="flex items-center gap-3">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${meta.color}`}>
          {meta.label}
        </span>
      </div>

      <p className="text-slate-100 text-lg leading-relaxed font-medium">{question.text}</p>

      {question.hint && question.type === 'behavioral' && (
        <div className="flex items-start gap-2.5 rounded-xl bg-indigo-500/5 border border-indigo-500/15 px-4 py-3">
          <svg className="mt-0.5 h-4 w-4 text-indigo-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z" />
          </svg>
          <p className="text-xs text-indigo-300 leading-relaxed">{question.hint}</p>
        </div>
      )}
    </div>
  )
}
