import data from './questions.json'
import { Question } from '@/types/quiz'

// Explicitly type and export your question list
export const questions: Question[] = data.questions as Question[]
