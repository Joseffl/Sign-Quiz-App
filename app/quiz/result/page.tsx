'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

interface QuizAnswer {
  question: string
  selectedOption: string
  correctOption: string
  isCorrect: boolean
}

export default function ResultPage() {
  const router = useRouter()
  const [score, setScore] = useState<number>(0)
  const [total, setTotal] = useState<number>(0)
  const [name, setName] = useState<string>('')

  useEffect(() => {
    if (typeof window === 'undefined') return

    const storedAnswers = localStorage.getItem('quizAnswers')
    const storedName = localStorage.getItem('playerName') || ''
    setName(storedName)

    if (storedAnswers) {
      try {
        const answers: QuizAnswer[] = JSON.parse(storedAnswers)
        const correctCount = answers.filter(a => a.isCorrect).length
        setScore(correctCount)
        setTotal(answers.length)
      } catch (error) {
        console.error('Error parsing stored answers:', error)
      }
    }
  }, [])

  return (
    <motion.div
      className="text-center space-y-6 bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-md w-full"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-4xl font-bold text-white">
        🎉 Great job, {name || 'Player'}!
      </h2>

      <p className="text-xl text-white/90">
        Your Score: <span className="font-bold">{score}</span> / {total}
      </p>

      <div className="flex flex-col gap-4 mt-6">
        <button
          onClick={() => router.push('/quiz/review')}
          className="bg-white text-orange-600 font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Check Answers
        </button>

        <button
          onClick={() => {
            localStorage.removeItem('quizAnswers')
            router.push('/')
          }}
          className="bg-orange-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-orange-800 transition"
        >
          Play Again
        </button>
      </div>
    </motion.div>
  )
}
