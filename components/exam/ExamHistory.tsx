'use client'

import Link from 'next/link'
import { useMemo } from 'react'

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

interface ExamHistoryProps {
  attempts: ExamAttempt[]
}

export default function ExamHistory({ attempts }: ExamHistoryProps) {
  const stats = useMemo(() => {
    if (attempts.length === 0) {
      return { averageScore: 0, totalAttempts: 0, bestScore: 0, languages: new Set<string>() }
    }

    const averageScore = (attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length).toFixed(1)
    const bestScore = Math.max(...attempts.map((a) => a.score))
    const languages = new Set(attempts.map((a) => a.language))

    return {
      averageScore: parseFloat(averageScore),
      totalAttempts: attempts.length,
      bestScore,
      languages,
    }
  }, [attempts])

  const getPerformanceColor = (score: number): string => {
    if (score >= 90) return 'text-green-600 dark:text-green-400'
    if (score >= 75) return 'text-blue-600 dark:text-blue-400'
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  const getScoreBadgeColor = (score: number): string => {
    if (score >= 90) return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
    if (score >= 75) return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
    if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
    return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Exam History</h1>
          <p className="text-foreground/70">Track your progress across all mock exams</p>
        </div>

        {/* Stats */}
        {attempts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card rounded-lg border border-card-border p-4">
              <p className="text-foreground/60 text-sm mb-1">Total Attempts</p>
              <p className="text-3xl font-bold text-accent">{stats.totalAttempts}</p>
            </div>
            <div className="bg-card rounded-lg border border-card-border p-4">
              <p className="text-foreground/60 text-sm mb-1">Average Score</p>
              <p className={`text-3xl font-bold ${getPerformanceColor(stats.averageScore)}`}>
                {stats.averageScore}%
              </p>
            </div>
            <div className="bg-card rounded-lg border border-card-border p-4">
              <p className="text-foreground/60 text-sm mb-1">Best Score</p>
              <p className={`text-3xl font-bold ${getPerformanceColor(stats.bestScore)}`}>
                {stats.bestScore}%
              </p>
            </div>
            <div className="bg-card rounded-lg border border-card-border p-4">
              <p className="text-foreground/60 text-sm mb-1">Languages</p>
              <p className="text-3xl font-bold text-accent">{stats.languages.size}</p>
            </div>
          </div>
        )}

        {/* Attempts List */}
        {attempts.length > 0 ? (
          <div className="space-y-4">
            {attempts.map((attempt) => (
              <div key={attempt.id} className="bg-card rounded-lg border border-card-border p-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                  {/* Exam Info */}
                  <div>
                    <Link href={`/exam/${attempt.examId}`} className="group">
                      <h3 className="font-semibold text-foreground group-hover:text-accent transition">
                        {attempt.examName}
                      </h3>
                    </Link>
                    <p className="text-sm text-foreground/60 mt-1">
                      {attempt.language} • Level {attempt.level}
                    </p>
                  </div>

                  {/* Score */}
                  <div className="text-center">
                    <div className={`inline-block px-3 py-2 rounded-lg ${getScoreBadgeColor(attempt.score)}`}>
                      <p className="font-bold text-lg">{attempt.score}%</p>
                      <p className="text-xs">
                        {attempt.correctAnswers}/{attempt.totalQuestions}
                      </p>
                    </div>
                  </div>

                  {/* Time */}
                  <div className="text-center">
                    <p className="text-sm text-foreground/60">Time Taken</p>
                    <p className="font-semibold text-foreground">
                      {Math.floor(attempt.timeTaken / 60)}:{String(Math.round(attempt.timeTaken % 60)).padStart(2, '0')}
                    </p>
                  </div>

                  {/* Date */}
                  <div className="text-center">
                    <p className="text-sm text-foreground/60">Date</p>
                    <p className="font-semibold text-foreground">
                      {new Date(attempt.completedAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Action */}
                  <div className="text-center">
                    <Link href={`/exam/${attempt.examId}`}>
                      <button className="px-4 py-2 bg-accent/10 text-accent hover:bg-accent/20 rounded-lg transition font-semibold text-sm">
                        Retake
                      </button>
                    </Link>
                  </div>
                </div>

                {/* Skills Breakdown */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-card-border">
                  {Object.entries(attempt.skillScores).map(([skill, score]) => (
                    <div key={skill}>
                      <p className="text-xs text-foreground/60 mb-1">{skill}</p>
                      <div className="h-2 bg-card-border rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            score >= 75
                              ? 'bg-green-500'
                              : score >= 60
                                ? 'bg-yellow-500'
                                : 'bg-red-500'
                          }`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                      <p className="text-xs font-semibold text-foreground mt-1">{Math.round(score)}%</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-lg border border-card-border p-8 text-center">
            <p className="text-foreground/70 mb-4">You haven't taken any exams yet</p>
            <Link href="/exams">
              <button className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition font-semibold">
                Start Your First Exam
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
