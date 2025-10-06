'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Question } from '@/types/quiz'
import { questions } from '@/lib/questions'

interface UserAnswer {
  questionId: number
  selected: string | boolean
  correct: string | boolean
  isCorrect: boolean
}

export default function ReviewPage() {
  const [answers, setAnswers] = useState<UserAnswer[]>([])
  const router = useRouter()

  useEffect(() => {
    const savedAnswers = localStorage.getItem('quizAnswers')
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers))
    } else {
      router.push('/')
    }
  }, [router])

  const getQuestionById = (id: number): Question | undefined =>
    questions.find((q) => q.id === id)

  if (!answers.length)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600">
        <p className="text-white text-lg font-semibold animate-pulse">
          Loading answers...
        </p>
      </div>
    )

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 p-6">
      <motion.div
        className="max-w-3xl w-full bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl space-y-6 text-white overflow-y-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h2 className="text-3xl font-bold text-center mb-4">
          📋 Review Your Answers
        </h2>

        {answers.map((ans, i) => {
          const question = getQuestionById(ans.questionId)
          if (!question) return null

          // --- Format answers properly ---
          let userAnswerText = ''
          let correctAnswerText = ''

          if (question.type === 'multiple_choice') {
            const selectedText =
              typeof ans.selected === 'string' && ans.selected.includes(') ')
                ? ans.selected.split(') ')[1]
                : String(ans.selected)
            userAnswerText = selectedText
            correctAnswerText = String(ans.correct)
          } else if (question.type === 'true_false') {
            userAnswerText =
              ans.selected === true || ans.selected === 'true' ? 'True' : 'False'
            correctAnswerText =
              ans.correct === true || ans.correct === 'true' ? 'True' : 'False'
          }

          return (
            <div
              key={i}
              className={`p-5 rounded-xl transition-all duration-200 border ${
                ans.isCorrect
                  ? 'bg-green-600/20 border-green-400/50'
                  : 'bg-red-600/20 border-red-400/50'
              }`}
            >
              <h3 className="font-semibold text-lg mb-2">
                {i + 1}. {question.question}
              </h3>

              <p className="text-sm mb-1">
                <span className="font-bold">Your answer:</span>{' '}
                <span
                  className={
                    ans.isCorrect ? 'text-green-300' : 'text-red-300'
                  }
                >
                  {userAnswerText}
                </span>
              </p>

              {!ans.isCorrect && (
                <p className="text-sm mb-1">
                  <span className="font-bold">Correct answer:</span>{' '}
                  <span className="text-green-300">{correctAnswerText}</span>
                </p>
              )}

              {question.explanation && (
                <p className="text-xs text-white/80 italic mt-2">
                  {question.explanation}
                </p>
              )}
            </div>
          )
        })}

        <div className="flex justify-center mt-8">
          <button
            onClick={() => router.push('/')}
            className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-orange-300/30 transition-all duration-300"
          >
            Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  )
}
