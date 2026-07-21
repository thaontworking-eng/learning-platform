'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import ExamHistory from '@/components/exam/ExamHistory'

// Sample exam history data - will be replaced with actual data from database
const sampleAttempts = [
  {
    id: 'attempt-1',
    examId: 'dele-a1',
    examName: 'DELE A1 Mock Exam',
    language: 'Spanish',
    level: 'A1',
    score: 85,
    totalQuestions: 5,
    correctAnswers: 4,
    timeTaken: 45,
    completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    skillScores: {
      Reading: 90,
      Listening: 80,
      Writing: 75,
      Speaking: 80,
    },
  },
  {
    id: 'attempt-2',
    examId: 'toefl-a2',
    examName: 'TOEFL Practice Exam A2',
    language: 'English',
    level: 'A2',
    score: 72,
    totalQuestions: 4,
    correctAnswers: 3,
    timeTaken: 60,
    completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    skillScores: {
      Reading: 100,
      Listening: 50,
      Writing: 50,
      Speaking: 80,
    },
  },
  {
    id: 'attempt-3',
    examId: 'dele-a1',
    examName: 'DELE A1 Mock Exam',
    language: 'Spanish',
    level: 'A1',
    score: 92,
    totalQuestions: 5,
    correctAnswers: 5,
    timeTaken: 40,
    completedAt: new Date(),
    skillScores: {
      Reading: 100,
      Listening: 100,
      Writing: 80,
      Speaking: 90,
    },
  },
]

export default function ExamHistoryPage() {
  const router = useRouter()
  const { user, isLoading } = useAuthStore()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return <ExamHistory attempts={sampleAttempts} />
}
