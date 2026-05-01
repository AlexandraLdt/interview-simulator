import Anthropic from '@anthropic-ai/sdk'

let client: Anthropic | null = null

export function getAnthropicClient(): Anthropic {
  if (!client) {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY environment variable is not set')
    }
    client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  }
  return client
}

export const USER_BACKGROUND = `The user is an experienced Finance/Consulting professional.
Calibrate all questions and feedback to: deal structuring and M&A, client presentations,
hypothesis-driven problem solving, quantitative and financial analysis, team leadership in
ambiguous situations, stakeholder management, and cross-functional collaboration.
Feedback should apply consulting norms: reward structured thinking, MECE framing,
data-backed insights, clear recommendations, and executive-level communication.`
