'use client'

import { FeedbackResult } from '@/lib/types'

interface FeedbackPanelProps {
  feedback: FeedbackResult
  onNext: () => void
}

function ScorePill({ score }: { score: number }) {
  const color =
    score >= 8
      ? 'from-emerald-500 to-teal-500'
      : score >= 5
      ? 'from-amber-500 to-orange-500'
      : 'from-rose-500 to-red-600'
  const label = score >= 8 ? 'Strong' : score >= 5 ? 'Developing' : 'Needs Work'
  return (
    <div className="flex items-center gap-3">
      <div className={`bg-gradient-to-r ${color} text-white text-2xl font-bold w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg`}>
        {score}
      </div>
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-widest">Overall Score</p>
        <p className="text-slate-300 font-semibold">{label}</p>
      </div>
    </div>
  )
}

const STAR_LABELS: Record<string, string> = {
  situation: 'Situation',
  task: 'Task',
  action: 'Action',
  result: 'Result',
}

export default function FeedbackPanel({ feedback, onNext }: FeedbackPanelProps) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-slate-200 font-semibold">AI Feedback</h3>
        <ScorePill score={feedback.overallScore} />
      </div>

      {/* STAR Breakdown */}
      {feedback.starBreakdown && (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">STAR Breakdown</p>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(feedback.starBreakdown).map(([key, val]) => (
              <div key={key} className="rounded-xl bg-slate-900/60 border border-slate-700/60 px-3 py-2.5">
                <p className="text-xs font-semibold text-indigo-400 mb-1">{STAR_LABELS[key]}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strengths */}
      {feedback.strengths.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Strengths</p>
          <div className="space-y-2">
            {feedback.strengths.map((s, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm">
                <svg className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-emerald-300 leading-relaxed">{s}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Improvements */}
      {feedback.improvements.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Areas for Improvement</p>
          <div className="space-y-2">
            {feedback.improvements.map((imp, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm">
                <svg className="mt-0.5 h-4 w-4 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 3a9 9 0 100 18A9 9 0 0012 3z" />
                </svg>
                <span className="text-amber-300 leading-relaxed">{imp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Response */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Model Answer</p>
        <div className="rounded-xl bg-slate-900/60 border border-slate-700/60 px-4 py-3">
          <p className="text-sm text-slate-300 leading-relaxed italic">&ldquo;{feedback.suggestedResponse}&rdquo;</p>
        </div>
      </div>

      {/* Next */}
      <button
        onClick={onNext}
        className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-150
          border border-slate-600 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-slate-100
          active:scale-[0.98]"
      >
        Next Question →
      </button>
    </div>
  )
}
