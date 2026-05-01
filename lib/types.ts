export type QuestionType = 'behavioral' | 'case' | 'situational'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface GeneratedQuestion {
  text: string
  type: QuestionType
  hint?: string
  choices?: string[]
}

export interface StarBreakdown {
  situation: string
  task: string
  action: string
  result: string
}

export interface FeedbackResult {
  overallScore: number
  strengths: string[]
  improvements: string[]
  starBreakdown?: StarBreakdown
  suggestedResponse: string
}

export interface GenerateQuestionRequest {
  type: QuestionType
  difficulty: Difficulty
  jobDescription?: string
}

export interface AnalyzeAnswerRequest {
  question: string
  questionType: QuestionType
  answer: string
  isMultipleChoice?: boolean
}
