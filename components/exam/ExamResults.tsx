'use client'

import { useRouter } from 'next/navigation'
import { useMemo } from 'react'

interface Section {
  name: string
  skill: string
  questions: any[]
}

interface ExamResultsProps {
  exam: any
  answers: Record<string, any>
  timeTaken: number
  score?: number
  correctAnswers?: number
  totalQuestions?: number
  skillScores?: Record<string, number>
}

export default function ExamResults({
  exam,
  answers,
  timeTaken,
  score: passedScore,
  correctAnswers: passedCorrectAnswers,
  totalQuestions: passedTotalQuestions,
  skillScores: passedSkillScores,
}: ExamResultsProps) {
  const router = useRouter()

  const results = useMemo(() => {
    // If scores are passed in, use them
    if (
      passedScore !== undefined &&
      passedCorrectAnswers !== undefined &&
      passedTotalQuestions !== undefined &&
      passedSkillScores
    ) {
      return {
        totalQuestions: passedTotalQuestions,
        correctAnswers: passedCorrectAnswers,
        scorePercentage: passedScore,
        skillScores: Object.entries(passedSkillScores).reduce((acc, [skill, score]) => {
          acc[skill] = { correct: score, total: 100 }
          return acc
        }, {} as Record<string, { correct: number; total: number }>),
        skillPercentages: passedSkillScores,
      }
    }

    // Otherwise, calculate them
    let totalQuestions = 0
    let correctAnswers = 0
    const skillScores: Record<string, { correct: number; total: number }> = {}

    exam.sections.forEach((section: Section, sectionIdx: number) => {
      if (!skillScores[section.skill]) {
        skillScores[section.skill] = { correct: 0, total: 0 }
      }

      section.questions.forEach((question: any, qIdx: number) => {
        totalQuestions++
        skillScores[section.skill].total++

        const answerKey = `q_${sectionIdx}_${qIdx}`
        const userAnswer = answers[answerKey]

        if (question.type === 'multiple_choice' && question.correctAnswer) {
          if (userAnswer === question.correctAnswer) {
            correctAnswers++
            skillScores[section.skill].correct++
          }
        } else if (question.type === 'short_answer' || question.type === 'essay') {
          if (userAnswer && userAnswer.trim().length > 0) {
            skillScores[section.skill].correct += 0.5
          }
        } else if (question.type === 'speaking') {
          if (userAnswer) {
            skillScores[section.skill].correct += 0.5
          }
        }
      })
    })

    const scorePercentage = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0
    const skillPercentages = Object.entries(skillScores).reduce((acc, [skill, scores]) => {
      acc[skill] = scores.total > 0 ? (scores.correct / scores.total) * 100 : 0
      return acc
    }, {} as Record<string, number>)

    return {
      totalQuestions,
      correctAnswers,
      scorePercentage,
      skillScores,
      skillPercentages,
    }
  }, [exam, answers, passedScore, passedCorrectAnswers, passedTotalQuestions, passedSkillScores])

  const getPerformanceLevel = (percentage: number): string => {
    if (percentage >= 90) return 'Excellent'
    if (percentage >= 75) return 'Good'
    if (percentage >= 60) return 'Satisfactory'
    if (percentage >= 45) return 'Needs Improvement'
    return 'Try Again'
  }

  const getPerformanceColor = (percentage: number): string => {
    if (percentage >= 90) return 'text-green-600 dark:text-green-400'
    if (percentage >= 75) return 'text-blue-600 dark:text-blue-400'
    if (percentage >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  const getScoreBarColor = (percentage: number): string => {
    if (percentage >= 90) return 'bg-green-500'
    if (percentage >= 75) return 'bg-blue-500'
    if (percentage >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Exam Completed! ✓</h1>
          <p className="text-foreground/70">Here's your detailed performance report</p>
        </div>

        {/* Overall Score */}
        <div className="bg-card rounded-lg border border-card-border p-8 mb-8">
          <div className="text-center">
            <div className="mb-6">
              <p className="text-foreground/60 mb-2">Overall Score</p>
              <div className="text-6xl font-bold mb-2">
                <span className={getPerformanceColor(results.scorePercentage)}>
                  {Math.round(results.scorePercentage)}%
                </span>
              </div>
              <p className={`text-xl font-semibold ${getPerformanceColor(results.scorePercentage)}`}>
                {getPerformanceLevel(results.scorePercentage)}
              </p>
            </div>

            {/* Score Bar */}
            <div className="mb-6">
              <div className="h-3 bg-card-border rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getScoreBarColor(
                    results.scorePercentage
                  )}`}
                  style={{ width: `${results.scorePercentage}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-foreground/60 text-sm">Correct Answers</p>
                <p className="text-2xl font-bold text-accent">
                  {results.correctAnswers}/{results.totalQuestions}
                </p>
              </div>
              <div>
                <p className="text-foreground/60 text-sm">Time Taken</p>
                <p className="text-2xl font-bold text-accent">
                  {Math.floor(timeTaken / 60)}:{String(Math.round(timeTaken % 60)).padStart(2, '0')}
                </p>
              </div>
              <div>
                <p className="text-foreground/60 text-sm">Exam Duration</p>
                <p className="text-2xl font-bold text-accent">{exam.totalDuration} min</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Breakdown */}
        <div className="bg-card rounded-lg border border-card-border p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Skills Breakdown</h2>
          <div className="space-y-6">
            {Object.entries(results.skillPercentages).map(([skill, percentage]) => (
              <div key={skill}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-foreground font-semibold">{skill}</span>
                  <span className={`text-lg font-bold ${getPerformanceColor(percentage)}`}>
                    {Math.round(percentage)}%
                  </span>
                </div>
                <div className="h-2 bg-card-border rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getScoreBarColor(percentage)}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <p className="text-xs text-foreground/60 mt-1">
                  {results.skillScores[skill].correct.toFixed(1)}/{results.skillScores[skill].total} correct
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">Feedback</h3>
          <div className="space-y-2 text-blue-800 dark:text-blue-200">
            {results.scorePercentage >= 90 && (
              <p>Excellent work! You've demonstrated strong proficiency in {exam.language} at the {exam.level} level.</p>
            )}
            {results.scorePercentage >= 75 && results.scorePercentage < 90 && (
              <p>Great job! You're making excellent progress. Continue practicing to perfect your skills.</p>
            )}
            {results.scorePercentage >= 60 && results.scorePercentage < 75 && (
              <p>Good effort! Review the areas where you struggled and practice more with similar exercises.</p>
            )}
            {results.scorePercentage < 60 && (
              <p>Keep practicing! Review the grammar and vocabulary, then try more exercises to improve.</p>
            )}

            {/* Skill-specific feedback */}
            {Object.entries(results.skillPercentages).map(([skill, percentage]) => (
              <p key={skill}>
                {skill}: {percentage >= 75 ? '✓ Strong' : '✗ Needs improvement'} - focus on {skill.toLowerCase()} practice
              </p>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-card rounded-lg border border-card-border p-6 mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">What's Next?</h3>
          <ul className="space-y-2 text-foreground/70">
            <li>• Review lessons for skills where you scored below 75%</li>
            <li>• Practice more exercises to reinforce weak areas</li>
            <li>• Retake this exam to track your progress</li>
            <li>• Move to the next proficiency level when ready</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.push('/exams')}
            className="px-8 py-3 rounded-lg border border-card-border text-foreground hover:bg-card/50 transition font-semibold"
          >
            Back to Exams
          </button>
          <button
            onClick={() => router.push('/dashboard')}
            className="px-8 py-3 rounded-lg bg-accent text-white hover:bg-accent/90 transition font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
