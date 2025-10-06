'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function SetupPage() {
  const [name, setName] = useState('')
  const router = useRouter()

  const handleStart = () => {
    if (name.trim()) {
      localStorage.setItem('playerName', name)
      router.push('/quiz/play')
    }
  }

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-md w-full text-center space-y-6"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl font-bold text-white">Enter your name</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name..."
        className="w-full p-3 rounded-xl text-gray-800 outline-none focus:ring-2 focus:ring-orange-300"
      />

      <button
        onClick={handleStart}
        className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-xl shadow-lg hover:bg-orange-100 hover:scale-105 transition-all w-full"
      >
        Start Quiz
      </button>
    </motion.div>
  )
}
