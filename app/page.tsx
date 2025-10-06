'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function HomePage() {
  return (
    <motion.div
      className="text-center space-y-6"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold drop-shadow-lg text-white"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        🧠 Sign Quiz
      </motion.h1>
      <p className="text-lg md:text-xl text-white/90 font-medium">
        Test your knowledge about the Sign Protocol in 60 seconds!
      </p>

      <Link
        href="/quiz/setup"
        className="inline-block bg-white text-orange-600 font-semibold px-8 py-3 rounded-2xl shadow-lg hover:bg-orange-100 hover:scale-105 transition-transform duration-200"
      >
        Start Quiz
      </Link>
    </motion.div>
  )
}
