'use client'

import { Question } from '@/types/quiz'
import { motion } from 'framer-motion'

interface QuizCardProps {
  question: Question
  onAnswer: (selected: string | boolean) => void
}

export default function QuizCard({ question, onAnswer }: QuizCardProps) {
  const handleOptionClick = (option: string | boolean) => {
    onAnswer(option)
  }

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl text-white space-y-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Question text */}
      <h2 className="text-xl md:text-2xl font-semibold leading-relaxed">
        {question.question}
      </h2>

      {/* Multiple Choice Questions */}
      {question.type === 'multiple_choice' ? (
        <div className="grid gap-3">
          {question.options?.map((opt, i) => {
            const [label, text] = opt.split(') ')
            return (
              <button
                key={i}
                onClick={() => handleOptionClick(opt)}
                className="bg-white text-orange-600 font-medium py-3 px-4 rounded-xl hover:bg-orange-100 transition-all text-left"
              >
                <span className="font-bold">{label})</span> {text}
              </button>
            )
          })}
        </div>
      ) : (
        // True/False Questions
        <div className="flex justify-around mt-4">
          <button
            onClick={() => handleOptionClick(true)}
            className="bg-green-100 text-green-700 font-semibold px-6 py-3 rounded-xl hover:bg-green-200"
          >
            True
          </button>
          <button
            onClick={() => handleOptionClick(false)}
            className="bg-red-100 text-red-700 font-semibold px-6 py-3 rounded-xl hover:bg-red-200"
          >
            False
          </button>
        </div>
      )}
    </motion.div>
  )
}
