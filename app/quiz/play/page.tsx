'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import QuizCard from '@/components/QuizCard'
import ProgressBar from '@/components/ProgressBar'
import Timer from '@/components/Timer'
import { Question } from '@/types/quiz'

interface UserAnswer {
  questionId: number
  selected: string | boolean
  correct: string | boolean
  isCorrect: boolean
}

export default function PlayPage() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<UserAnswer[]>([])
  const [timeLeft, setTimeLeft] = useState(60)
  const router = useRouter()

  // Fetch and shuffle questions
  useEffect(() => {
    fetch('/api/questions')
      .then((res) => res.json())
      .then((data) => {
        const shuffledData = data.map((q: Question) => {
          if (q.type === 'multiple_choice' && Array.isArray(q.options)) {
            // Shuffle options
            const shuffled = [...q.options].sort(() => Math.random() - 0.5)
            const relabeled = shuffled.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx)
              const text = opt.includes(')') ? opt.split(') ')[1] : opt
              return `${letter}) ${text}`
            })
            return { ...q, options: relabeled }
          }
          return q
        })
        setQuestions(shuffledData)
      })
  }, [])

  // Timer logic
  useEffect(() => {
    if (timeLeft <= 0) endGame()
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearTimeout(timer)
  }, [timeLeft])

  // Handle answer selection
  const handleAnswer = (selected: string | boolean) => {
    const currentQuestion = questions[currentIndex]
    let isCorrect = false

    if (currentQuestion.type === 'multiple_choice') {
      const selectedText =
        typeof selected === 'string'
          ? selected.includes(') ')
            ? selected.split(') ')[1]
            : selected
          : selected

      const correctText = currentQuestion.correct_answer

      isCorrect =
        typeof selectedText === 'string' &&
        typeof correctText === 'string' &&
        selectedText.trim().toLowerCase() === correctText.trim().toLowerCase()
    } else {
      // True/False question
      isCorrect = selected === currentQuestion.correct_answer
    }

    const newAnswer = {
      questionId: currentQuestion.id,
      selected,
      correct: currentQuestion.correct_answer,
      isCorrect,
    }

    const updatedAnswers = [...answers, newAnswer]
    setAnswers(updatedAnswers)

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1)
    } else {
      endGame(updatedAnswers)
    }
  }

  const endGame = (finalAnswers = answers) => {
    // ✅ Calculate final score from answers array (accurate even on last question)
    const finalScore = finalAnswers.filter((a) => a.isCorrect).length

    localStorage.setItem('quizAnswers', JSON.stringify(finalAnswers))
    router.push(`/quiz/result?score=${finalScore}`)
  }

  if (!questions.length)
    return <p className="text-white text-lg">Loading questions...</p>

  return (
    <motion.div
      className="w-full max-w-2xl space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex justify-between items-center">
        <ProgressBar current={currentIndex + 1} total={questions.length} />
        <Timer timeLeft={timeLeft} />
      </div>

      <QuizCard
        key={questions[currentIndex].id}
        question={questions[currentIndex]}
        onAnswer={handleAnswer}
      />
    </motion.div>
  )
}
