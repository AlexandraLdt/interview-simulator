import { NextRequest } from 'next/server'
import { getAnthropicClient, USER_BACKGROUND } from '@/lib/anthropic'
import type { GenerateQuestionRequest, GeneratedQuestion } from '@/lib/types'

const DIFFICULTY_GUIDANCE = {
  easy: 'straightforward situations from everyday professional experience, with a clear positive outcome',
  medium: 'nuanced trade-offs, competing priorities, or cross-functional complexity',
  hard: 'high-stakes ambiguity, leadership under pressure, organizational crises, or transformational change',
}

const TYPE_GUIDANCE = {
  behavioral:
    'a behavioral interview question using the STAR method (Situation, Task, Action, Result). The question should start with "Tell me about a time when..." or "Describe a situation where..." Also produce a short STAR hint reminding the candidate what to cover.',
  case:
    'an open-ended case or analytical question that tests structured problem solving, quantitative reasoning, or business judgment. Do NOT use STAR format.',
  situational:
    'a situational judgment question describing a hypothetical scenario the candidate has not faced yet. It should start with "Imagine you are..." or "How would you handle...". Do NOT use STAR format.',
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateQuestionRequest = await request.json()
    const { type, difficulty, jobDescription } = body

    const jobContext = jobDescription
      ? `\nThe candidate is interviewing for a role described as follows:\n${jobDescription.slice(0, 1500)}\nTailor the question to this specific role and its key responsibilities.`
      : ''

    const prompt = `You are an expert interviewer preparing ${type} interview questions.

${USER_BACKGROUND}
${jobContext}

Generate ${TYPE_GUIDANCE[type]}

Difficulty level: ${DIFFICULTY_GUIDANCE[difficulty]}

Return ONLY valid JSON (no markdown, no explanation) in this exact shape:
{
  "text": "<the interview question>",
  "type": "${type}",
  "hint": "<for behavioral only: one sentence STAR reminder, e.g. Cover: Situation → Task → Action → Result. Leave empty string for other types>",
  "choices": [
    "<option A — a strong, well-structured answer>",
    "<option B — a decent answer that misses one key element>",
    "<option C — a weak answer that lacks structure or specifics>",
    "<option D — an answer that misunderstands the question>"
  ]
}`

    const anthropic = getAnthropicClient()
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    })

    const content = message.content[0]
    if (content.type !== 'text') {
      return Response.json({ error: 'Unexpected response type' }, { status: 500 })
    }

    const raw = content.text.trim().replace(/^```json\s*/i, '').replace(/```\s*$/, '')
    const question: GeneratedQuestion = JSON.parse(raw)

    return Response.json(question)
  } catch (err) {
    console.error('generate-question error:', err)
    return Response.json({ error: 'Failed to generate question' }, { status: 500 })
  }
}
