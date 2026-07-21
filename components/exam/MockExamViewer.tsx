'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ExamResults from './ExamResults'

interface ExamQuestion {
  id: string
  type: 'multiple_choice' | 'short_answer' | 'essay' | 'speaking'
  question: string
  options?: string[]
  instructions?: string
  duration?: number
  correctAnswer?: string
}

interface MockExam {
  id: string
  name: string
  language: string
  level: string
  description: string
  totalDuration: number
  sections: {
    name: string
    skill: string
    questions: ExamQuestion[]
  }[]
}

interface MockExamViewerProps {
  exam: MockExam
  onComplete?: (results: {
    examId: string
    answers: Record<string, any>
    score: number
    correctAnswers: number
    totalQuestions: number
    timeTaken: number
    skillScores: Record<string, number>
    completedAt: Date
  }) => void
}

export default function MockExamViewer({
  exam,
  onComplete,
}: MockExamViewerProps) {
  const router = useRouter()
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [isCompleted, setIsCompleted] = useState(false)
  const [startTime] = useState(Date.now())
  const [timeRemaining, setTimeRemaining] = useState(exam.totalDuration * 60)
  const [timeTaken, setTimeTaken] = useState(0)
  const [examScore, setExamScore] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)
  const [skillScores, setSkillScores] = useState<Record<string, number>>({})

  const currentSection = exam.sections[currentSectionIndex]
  const currentQuestion = currentSection.questions[currentQuestionIndex]
  const totalQuestions = exam.sections.reduce((sum, s) => sum + s.questions.length, 0)
  const answeredQuestions = Object.keys(answers).length

  // Timer effect
  const handleAnswer = (value: any) => {
    setAnswers((prev) => ({
      ...prev,
      [`q_${currentSectionIndex}_${currentQuestionIndex}`]: value,
    }))
  }

  const handleNext = () => {
    if (currentQuestionIndex < currentSection.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else if (currentSectionIndex < exam.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1)
      setCurrentQuestionIndex(0)
    } else {
      completeExam()
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    } else if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1)
      setCurrentQuestionIndex(exam.sections[currentSectionIndex - 1].questions.length - 1)
    }
  }

  const completeExam = async () => {
    const calcTimeTaken = (Date.now() - startTime) / 1000 / 60

    // Calculate scores
    let calcCorrectAnswers = 0
    let calcTotalQuestions = 0
    const calcSkillScores: Record<string, number> = {}

    exam.sections.forEach((section: any, sectionIdx: number) => {
      if (!calcSkillScores[section.skill]) {
        calcSkillScores[section.skill] = 0
      }

      section.questions.forEach((question: any, qIdx: number) => {
        calcTotalQuestions++
        const answerKey = `q_${sectionIdx}_${qIdx}`
        const userAnswer = answers[answerKey]

        if (question.type === 'multiple_choice' && question.correctAnswer) {
          if (userAnswer === question.correctAnswer) {
            calcCorrectAnswers++
            calcSkillScores[section.skill] += 100 / section.questions.length
          }
        } else if (question.type === 'short_answer' || question.type === 'essay') {
          if (userAnswer && userAnswer.trim().length > 0) {
            calcSkillScores[section.skill] += (50 / section.questions.length)
          }
        } else if (question.type === 'speaking') {
          if (userAnswer) {
            calcSkillScores[section.skill] += (50 / section.questions.length)
          }
        }
      })
    })

    const calcScore = calcTotalQuestions > 0 ? Math.round((calcCorrectAnswers / calcTotalQuestions) * 100) : 0

    // Normalize skill scores
    Object.keys(calcSkillScores).forEach((skill) => {
      calcSkillScores[skill] = Math.round(calcSkillScores[skill])
    })

    setTimeTaken(calcTimeTaken)
    setExamScore(calcScore)
    setCorrectAnswers(calcCorrectAnswers)
    setTotalQuestions(calcTotalQuestions)
    setSkillScores(calcSkillScores)
    setIsCompleted(true)

    // Save result to API
    try {
      await fetch('/api/exams/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          examId: exam.id,
          answers,
          score: calcScore,
          correctAnswers: calcCorrectAnswers,
          totalQuestions: calcTotalQuestions,
          timeTaken: calcTimeTaken,
          skillScores: calcSkillScores,
        }),
      })
    } catch (error) {
      console.error('Failed to save exam result:', error)
    }

    onComplete?.({
      examId: exam.id,
      answers,
      score: calcScore,
      correctAnswers: calcCorrectAnswers,
      totalQuestions: calcTotalQuestions,
      timeTaken: calcTimeTaken,
      skillScores: calcSkillScores,
      completedAt: new Date(),
    })
  }

  const renderQuestion = () => {
    switch (currentQuestion.type) {
      case 'multiple_choice':
        return (
          <div className="space-y-3">
            <p className="text-foreground mb-4">{currentQuestion.question}</p>
            {currentQuestion.options?.map((option, idx) => (
              <label
                key={idx}
                className="flex items-center p-4 border-2 border-card-border rounded-lg hover:border-accent cursor-pointer transition"
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={
                    answers[`q_${currentSectionIndex}_${currentQuestionIndex}`] === option
                  }
                  onChange={(e) => handleAnswer(e.target.value)}
                  className="w-4 h-4 text-accent"
                />
                <span className="ml-3 text-foreground">{option}</span>
              </label>
            ))}
          </div>
        )

      case 'short_answer':
        return (
          <div className="space-y-3">
            <p className="text-foreground mb-4">{currentQuestion.question}</p>
            <textarea
              value={answers[`q_${currentSectionIndex}_${currentQuestionIndex}`] || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full h-40 p-4 border-2 border-card-border rounded-lg focus:border-accent outline-none transition bg-card"
            />
            <p className="text-xs text-foreground/60">Recommended: 50-100 words</p>
          </div>
        )

      case 'essay':
        return (
          <div className="space-y-3">
            <p className="text-foreground mb-4">{currentQuestion.question}</p>
            <p className="text-sm text-foreground/70 bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
              {currentQuestion.instructions}
            </p>
            <textarea
              value={answers[`q_${currentSectionIndex}_${currentQuestionIndex}`] || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              placeholder="Write your essay here..."
              className="w-full h-60 p-4 border-2 border-card-border rounded-lg focus:border-accent outline-none transition bg-card"
            />
            <p className="text-xs text-foreground/60">Recommended: 150-300 words</p>
          </div>
        )

      case 'speaking':
        return (
          <div className="space-y-4">
            <p className="text-foreground mb-4">{currentQuestion.question}</p>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                📢 {currentQuestion.instructions || 'Please record your response'}
              </p>
            </div>
            <div className="space-y-3">
              <button className="w-full py-3 px-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2">
                <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
                Record Response
              </button>
              <p className="text-xs text-foreground/60 text-center">Duration: {currentQuestion.duration || 2} minutes</p>
            </div>
          </div>
        )

      default:
        return <p className="text-foreground">{currentQuestion.question}</p>
    }
  }

  if (isCompleted) {
    return (
      <ExamResults
        exam={exam}
        answers={answers}
        timeTaken={timeTaken}
        score={examScore}
        correctAnswers={correctAnswers}
        totalQuestions={totalQuestions}
        skillScores={skillScores}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-card/80 backdrop-blur border-b border-card-border z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{exam.name}</h1>
              <p className="text-sm text-foreground/60">
                {exam.level} • {exam.language}
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-accent">
                {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
              </div>
              <p className="text-xs text-foreground/60">Time remaining</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-foreground/70">Section {currentSectionIndex + 1} of {exam.sections.length}: {currentSection.name}</span>
              <span className="font-semibold text-accent">
                {answeredQuestions}/{totalQuestions} answered
              </span>
            </div>
            <div className="w-full bg-card-border rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${(answeredQuestions / totalQuestions) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="col-span-3 lg:col-span-2">
            {/* Question Number */}
            <div className="mb-6">
              <p className="text-sm text-foreground/60">
                Question {exam.sections.slice(0, currentSectionIndex).reduce((sum, s) => sum + s.questions.length, 0) + currentQuestionIndex + 1} of {totalQuestions}
              </p>
            </div>

            {/* Question Content */}
            <div className="bg-card rounded-lg border border-card-border p-8 mb-8">
              {renderQuestion()}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrevious}
                disabled={currentSectionIndex === 0 && currentQuestionIndex === 0}
                className="px-6 py-2 rounded-lg border border-card-border text-foreground hover:bg-card/50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                ← Previous
              </button>

              <button
                onClick={handleNext}
                className="px-8 py-2 rounded-lg bg-accent text-white hover:bg-accent/90 transition font-semibold"
              >
                {currentSectionIndex === exam.sections.length - 1 &&
                currentQuestionIndex === currentSection.questions.length - 1
                  ? 'Submit Exam'
                  : 'Next →'}
              </button>
            </div>
          </div>

          {/* Sidebar - Question Navigator */}
          <div className="hidden lg:block">
            <div className="sticky top-24 bg-card rounded-lg border border-card-border p-4">
              <p className="text-xs font-semibold text-foreground/60 uppercase mb-3">Questions</p>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {exam.sections.map((section, sIdx) => (
                  <div key={sIdx}>
                    <p className="text-xs font-bold text-foreground mb-1">{section.name}</p>
                    <div className="grid grid-cols-4 gap-1">
                      {section.questions.map((_, qIdx) => (
                        <button
                          key={qIdx}
                          onClick={() => {
                            setCurrentSectionIndex(sIdx)
                            setCurrentQuestionIndex(qIdx)
                          }}
                          className={`w-6 h-6 rounded text-xs font-semibold transition ${
                            sIdx === currentSectionIndex && qIdx === currentQuestionIndex
                              ? 'bg-accent text-white'
                              : answers[`q_${sIdx}_${qIdx}`]
                                ? 'bg-green-500/20 text-green-700 dark:text-green-400 border border-green-300'
                                : 'bg-card-border/30 text-foreground/60 hover:bg-card-border'
                          }`}
                        >
                          {qIdx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
