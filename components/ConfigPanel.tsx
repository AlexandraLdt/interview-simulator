'use client'

import { QuestionType, Difficulty } from '@/lib/types'
import JobDescriptionInput from './JobDescriptionInput'

interface ConfigPanelProps {
  questionType: QuestionType
  difficulty: Difficulty
  jobDescription: string
  onTypeChange: (t: QuestionType) => void
  onDifficultyChange: (d: Difficulty) => void
  onJobDescriptionChange: (jd: string) => void
  onGenerate: () => void
  isGenerating: boolean
  disabled: boolean
}

const TYPES: { value: QuestionType; label: string; description: string }[] = [
  { value: 'behavioral', label: 'Behavioral', description: 'STAR method' },
  { value: 'case', label: 'Case / Open-ended', description: 'Analytical' },
  { value: 'situational', label: 'Situational', description: 'Judgment' },
]

const DIFFICULTIES: { value: Difficulty; label: string; color: string }[] = [
  { value: 'easy', label: 'Easy', color: 'text-emerald-400' },
  { value: 'medium', label: 'Medium', color: 'text-amber-400' },
  { value: 'hard', label: 'Hard', color: 'text-rose-400' },
]

export default function ConfigPanel({
  questionType,
  difficulty,
  jobDescription,
  onTypeChange,
  onDifficultyChange,
  onJobDescriptionChange,
  onGenerate,
  isGenerating,
  disabled,
}: ConfigPanelProps) {
  return (
    <div className="space-y-6">
      {/* Question Type */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
          Question Type
        </p>
        <div className="space-y-2">
          {TYPES.map((t) => (
            <button
              key={t.value}
              onClick={() => onTypeChange(t.value)}
              disabled={disabled}
              className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-150 ${
                questionType === t.value
                  ? 'border-indigo-500 bg-indigo-500/10 text-slate-100'
                  : 'border-slate-700 bg-slate-800/40 text-slate-400 hover:border-slate-600 hover:text-slate-300'
              } disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              <span className="font-medium text-sm">{t.label}</span>
              <span className="ml-2 text-xs opacity-60">{t.description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
          Difficulty
        </p>
        <div className="flex gap-2">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.value}
              onClick={() => onDifficultyChange(d.value)}
              disabled={disabled}
              className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all duration-150 ${
                difficulty === d.value
                  ? `border-slate-600 bg-slate-700 ${d.color}`
                  : 'border-slate-700 bg-slate-800/40 text-slate-500 hover:border-slate-600 hover:text-slate-400'
              } disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Job Description */}
      <JobDescriptionInput value={jobDescription} onChange={onJobDescriptionChange} disabled={disabled} />

      {/* Generate Button */}
      <button
        onClick={onGenerate}
        disabled={isGenerating || disabled}
        className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-150
          bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500
          text-white shadow-lg shadow-indigo-900/30
          disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
          active:scale-[0.98]"
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Generating…
          </span>
        ) : (
          'Generate Question'
        )}
      </button>
    </div>
  )
}
