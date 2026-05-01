# InterviewIQ — Project Context

## User Background
Alexandra is a Finance/Consulting professional. All AI prompts in this project should be calibrated to:
- Deal structuring, M&A, and financial analysis
- Client presentations and stakeholder management
- Hypothesis-driven, MECE problem solving
- Quantitative reasoning and data-backed recommendations
- Leadership in ambiguous, high-stakes situations
- Cross-functional and cross-cultural team collaboration

## Interview Feedback Calibration
When evaluating answers, apply consulting norms:
- Reward structured, top-down communication
- Expect measurable results and specific data points
- Flag vague or "we did" language (should be "I did")
- Prioritize clarity of recommendation over completeness of analysis

## Stack
- Next.js 16 with App Router
- TypeScript + Tailwind CSS v4
- Anthropic SDK (claude-sonnet-4-6)
- API key from `ANTHROPIC_API_KEY` environment variable (never client-side)

## Key Files
- `lib/anthropic.ts` — Anthropic client singleton + USER_BACKGROUND constant
- `lib/types.ts` — shared TypeScript interfaces
- `app/api/generate-question/route.ts` — POST: generate question + MC options
- `app/api/analyze-answer/route.ts` — POST: evaluate answer and return structured feedback
- `components/` — ConfigPanel, QuestionCard, AnswerInput, FeedbackPanel, JobDescriptionInput
- `app/page.tsx` — landing page
- `app/interview/page.tsx` — main interview interface (state machine: idle → generating → answering → submitting → feedback)

## Deployment
Deploy to Vercel. Set `ANTHROPIC_API_KEY` as an environment variable in the Vercel dashboard. No `.env.local` needed in production.
