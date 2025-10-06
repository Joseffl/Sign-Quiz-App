export interface Question {
  id: number
  type: 'multiple_choice' | 'true_false'
  question: string
  options?: string[]
  correct_answer: string | boolean
  explanation: string
  source: string
}
