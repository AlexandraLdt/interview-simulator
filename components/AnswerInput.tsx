'use client'

import { useState } from 'react'
import { GeneratedQuestion } from '@/lib/types'

interface AnswerInputProps {
  question: GeneratedQuestion
  onSubmit: (answer: string, isMultipleChoice: boolean) => void
  isSubmitting: boolean
}

export default function AnswerInput({ question, onSubmit, isSubmitting }: AnswerInputProps) {
  const [mode, setMode] = useState<'text' | 'mc'>('text')
  const [textAnswer, setTextAnswer] = useState('')
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)

  const canSubmit = mode === 'text' ? textAnswer.trim().length > 0 : selectedChoice !== null

  function handleSubmit() {
    if (!canSubmit) return
    if (mode === 'text') {
      onSubmit(textAnswer, false)
    } else {
      onSubmit(question.choices![selectedChoice!], true)
    }
  }

  return (
    <div className="space-y-4">
      {/* Mode toggle */}
      <div className="flex gap-1 p-1 rounded-xl bg-slate-800/60 border border-slate-700/50 w-fit">
        {(['text', 'mc'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            disabled={isSubmitting}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
              mode === m
                ? 'bg-slate-700 text-slate-100 shadow-sm'
                : 'text-slate-500 hover:text-slate-400'
            } disabled:cursor-not-allowed`}
          >
            {m === 'text' ? 'Write Answer' : 'Multiple Choice'}
          </button>
        ))}
      </div>

      {mode === 'text' ? (
        <textarea
          value={textAnswer}
          onChange={(e) => setTextAnswer(e.target.value)}
          disabled={isSubmitting}
          placeholder="Type your answer here…"
          rows={6}
          className="w-full rounded-xl border border-slate-700 bg-slate-800/40 text-slate-200 placeholder-slate-600
            text-sm px-4 py-3 resize-none focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30
            transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        />
      ) : (
        <div className="space-y-2">
          {question.choices?.map((choice, i) => (
            <button
              key={i}
              onClick={() => setSelectedChoice(i)}
              disabled={isSubmitting}
              className={`w-full text-left px-4 py-3 rounded-xl border text-sm leading-relaxed transition-all duration-150 ${
                selectedChoice === i
                  ? 'border-indigo-500 bg-indigo-500/10 text-slate-100'
                  : 'border-slate-700 bg-slate-800/40 text-slate-400 hover:border-slate-600 hover:text-slate-300'
              } disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              <span className="font-semibold text-slate-500 mr-2">{String.fromCharCode(65 + i)}.</span>
              {choice}
            </button>
          ))}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!canSubmit || isSubmitting}
        className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-150
          bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500
          text-white shadow-lg shadow-indigo-900/30
          disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none
          active:scale-[0.98]"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Analyzing…
          </span>
        ) : (
          'Submit Answer'
        )}
      </button>
    </div>
  )
}
