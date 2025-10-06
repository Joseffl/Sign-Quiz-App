import { NextResponse } from 'next/server'
import questionsData from '@/lib/questions.json'

export async function GET() {
  const shuffled = questionsData.questions.sort(() => 0.5 - Math.random())
  const selected = shuffled.slice(0, 20)
  return NextResponse.json(selected)
}
