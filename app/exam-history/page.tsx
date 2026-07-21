'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import ExamHistory from '@/components/exam/ExamHistory'
import { getExamMetadata } from '@/lib/exams'

interface ExamAttempt {
  id: string
  examId: string
  examName: string
  language: string
  level: string
  score: number
  totalQuestions: number
  correctAnswers: number
  timeTaken: number
  completedAt: Date
  skillScores: Record<string, number>
}

// Sample exam history data - will be replaced with actual data from API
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
]

export default function ExamHistoryPage() {
  const router = useRouter()
  const { user, isLoading } = useAuthStore()
  const [attempts, setAttempts] = useState<ExamAttempt[]>(sampleAttempts)
  const [isLoadingData, setIsLoadingData] = useState(true)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (user) {
      fetchExamResults()
    }
  }, [user])

  const fetchExamResults = async () => {
    try {
      setIsLoadingData(true)
      const res = await fetch('/api/exams/results')
      const data = await res.json()

      if (data.success && data.results) {
        const formattedAttempts = data.results.map((result: any, idx: number) => {
          const exam = getExamMetadata(result.examId)
          return {
            id: `attempt-${idx}`,
            examId: result.examId,
            examName: exam?.name || 'Unknown Exam',
            language: exam?.language || 'Unknown',
            level: exam?.level || 'Unknown',
            score: result.score,
            totalQuestions: result.totalQuestions,
            correctAnswers: result.correctAnswers,
            timeTaken: result.timeTaken,
            completedAt: new Date(result.completedAt || Date.now()),
            skillScores: result.skillScores || {},
          }
        })
        setAttempts(formattedAttempts)
      }
    } catch (error) {
      console.error('Failed to load exam results:', error)
      // Keep sample data if API fails
    } finally {
      setIsLoadingData(false)
    }
  }

  if (isLoading || isLoadingData) {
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

  return <ExamHistory attempts={attempts} />
}
