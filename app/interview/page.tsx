'use client'

import { useState } from 'react'
import Link from 'next/link'
import ConfigPanel from '@/components/ConfigPanel'
import QuestionCard from '@/components/QuestionCard'
import AnswerInput from '@/components/AnswerInput'
import FeedbackPanel from '@/components/FeedbackPanel'
import type { QuestionType, Difficulty, GeneratedQuestion, FeedbackResult } from '@/lib/types'

type Stage = 'idle' | 'generating' | 'answering' | 'submitting' | 'feedback'

export default function InterviewPage() {
  const [stage, setStage] = useState<Stage>('idle')
  const [questionType, setQuestionType] = useState<QuestionType>('behavioral')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [jobDescription, setJobDescription] = useState('')
  const [question, setQuestion] = useState<GeneratedQuestion | null>(null)
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleGenerate() {
    setError(null)
    setStage('generating')
    setQuestion(null)
    setFeedback(null)

    try {
      const res = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: questionType, difficulty, jobDescription }),
      })
      if (!res.ok) throw new Error('Failed to generate question')
      const data: GeneratedQuestion = await res.json()
      setQuestion(data)
      setStage('answering')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setStage('idle')
    }
  }

  async function handleSubmitAnswer(answer: string, isMultipleChoice: boolean) {
    if (!question) return
    setError(null)
    setStage('submitting')

    try {
      const res = await fetch('/api/analyze-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question.text,
          questionType: question.type,
          answer,
          isMultipleChoice,
        }),
      })
      if (!res.ok) throw new Error('Failed to analyze answer')
      const data: FeedbackResult = await res.json()
      setFeedback(data)
      setStage('feedback')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setStage('answering')
    }
  }

  function handleNext() {
    setQuestion(null)
    setFeedback(null)
    setError(null)
    setStage('idle')
  }

  const isConfigDisabled = stage === 'generating' || stage === 'submitting' || stage === 'answering' || stage === 'feedback'

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Nav */}
      <nav className="border-b border-slate-800/60 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="font-semibold text-slate-200 tracking-tight">InterviewIQ</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Finance &amp; Consulting Mode
        </div>
      </nav>

      {/* Main layout */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-[320px_1fr] gap-6">
          {/* Left: Config */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h2 className="text-sm font-semibold text-slate-300 mb-5">Configure Session</h2>
              <ConfigPanel
                questionType={questionType}
                difficulty={difficulty}
                jobDescription={jobDescription}
                onTypeChange={setQuestionType}
                onDifficultyChange={setDifficulty}
                onJobDescriptionChange={setJobDescription}
                onGenerate={handleGenerate}
                isGenerating={stage === 'generating'}
                disabled={isConfigDisabled}
              />
            </div>
          </aside>

          {/* Right: Interview area */}
          <main className="space-y-4">
            {/* Error */}
            {error && (
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-sm text-rose-400">
                {error}
              </div>
            )}

            {/* Idle state */}
            {stage === 'idle' && !error && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <p className="text-slate-400 font-medium mb-2">Ready when you are</p>
                <p className="text-slate-600 text-sm">
                  Configure your session on the left, then click <span className="text-slate-500 font-medium">Generate Question</span> to begin.
                </p>
              </div>
            )}

            {/* Generating skeleton */}
            {stage === 'generating' && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 space-y-4 animate-pulse">
                <div className="h-4 bg-slate-800 rounded-full w-24" />
                <div className="space-y-2">
                  <div className="h-5 bg-slate-800 rounded-full w-full" />
                  <div className="h-5 bg-slate-800 rounded-full w-4/5" />
                  <div className="h-5 bg-slate-800 rounded-full w-3/5" />
                </div>
                <div className="h-12 bg-slate-800/60 rounded-xl w-full" />
              </div>
            )}

            {/* Question + Answer */}
            {question && (stage === 'answering' || stage === 'submitting') && (
              <>
                <QuestionCard question={question} />
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                  <h3 className="text-sm font-semibold text-slate-300 mb-4">Your Answer</h3>
                  <AnswerInput
                    question={question}
                    onSubmit={handleSubmitAnswer}
                    isSubmitting={stage === 'submitting'}
                  />
                </div>
              </>
            )}

            {/* Feedback */}
            {question && stage === 'feedback' && feedback && (
              <>
                <QuestionCard question={question} />
                <FeedbackPanel feedback={feedback} onNext={handleNext} />
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
