import { NextRequest } from 'next/server'
import { getAnthropicClient, USER_BACKGROUND } from '@/lib/anthropic'
import type { AnalyzeAnswerRequest, FeedbackResult } from '@/lib/types'

const TYPE_RUBRIC = {
  behavioral: `Evaluate strictly against the STAR framework:
- Situation: Was context set clearly and concisely?
- Task: Did the candidate define their specific responsibility?
- Action: Were concrete, personal actions described (not "we")? Were they structured and decisive?
- Result: Was a measurable or clearly described outcome provided?
Also evaluate consulting norms: structured delivery, data-backed insights, executive-level communication.`,
  case: `Evaluate against case interview norms:
- Structure: Did the candidate define the problem and set a clear framework?
- Hypothesis: Was a clear hypothesis stated early?
- Quantitative reasoning: Were numbers used effectively?
- Recommendation: Was a clear, actionable conclusion given?
- Communication: Was the answer MECE and easy to follow?`,
  situational: `Evaluate against situational judgment norms:
- Judgment: Was the response pragmatic and appropriate to the stakes?
- Stakeholder awareness: Did the candidate consider all affected parties?
- Process: Was a clear course of action outlined?
- Outcome focus: Did the candidate articulate the desired result?`,
}

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeAnswerRequest = await request.json()
    const { question, questionType, answer, isMultipleChoice } = body

    const answerContext = isMultipleChoice
      ? `The candidate selected a multiple-choice option. Their chosen answer: "${answer}"`
      : `The candidate wrote a free-form answer: "${answer}"`

    const starSection =
      questionType === 'behavioral'
        ? `"starBreakdown": {
    "situation": "<1-sentence assessment of the Situation component>",
    "task": "<1-sentence assessment of the Task component>",
    "action": "<1-sentence assessment of the Action component>",
    "result": "<1-sentence assessment of the Result component>"
  },`
        : `"starBreakdown": null,`

    const prompt = `You are a senior interviewer from a top-tier consulting or investment banking firm.

${USER_BACKGROUND}

Interview question asked: "${question}"
Question type: ${questionType}

${answerContext}

${TYPE_RUBRIC[questionType]}

Provide detailed, candid, actionable feedback. Be honest — if the answer is weak, say so clearly but constructively.

Return ONLY valid JSON (no markdown, no explanation) in this exact shape:
{
  "overallScore": <integer 1-10>,
  "strengths": [
    "<specific strength 1>",
    "<specific strength 2>"
  ],
  "improvements": [
    "<specific gap or missed point 1>",
    "<specific gap or missed point 2>",
    "<specific gap or missed point 3>"
  ],
  ${starSection}
  "suggestedResponse": "<2-4 sentence model answer showing what an ideal response looks like>"
}`

    const anthropic = getAnthropicClient()
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }],
    })

    const content = message.content[0]
    if (content.type !== 'text') {
      return Response.json({ error: 'Unexpected response type' }, { status: 500 })
    }

    const raw = content.text.trim().replace(/^```json\s*/i, '').replace(/```\s*$/, '')
    const feedback: FeedbackResult = JSON.parse(raw)

    return Response.json(feedback)
  } catch (err) {
    console.error('analyze-answer error:', err)
    return Response.json({ error: 'Failed to analyze answer' }, { status: 500 })
  }
}
