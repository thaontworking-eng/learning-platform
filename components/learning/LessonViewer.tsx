'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface LessonContent {
  id: string
  title: string
  description: string
  duration: number
  sections: {
    id: string
    type: 'text' | 'audio' | 'video' | 'exercise' | 'vocabulary'
    title: string
    content: string
    details?: Record<string, any>
  }[]
}

interface LessonViewerProps {
  lesson: LessonContent
  language: string
  proficiencyLevel: string
  skill: string
  onComplete?: () => void
  onProgressUpdate?: (progress: number) => void
}

export default function LessonViewer({
  lesson,
  language,
  proficiencyLevel,
  skill,
  onComplete,
  onProgressUpdate,
}: LessonViewerProps) {
  const router = useRouter()
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set())
  const [isCompleted, setIsCompleted] = useState(false)

  const currentSection = lesson.sections[currentSectionIndex]
  const progress = Math.round((completedSections.size / lesson.sections.length) * 100)

  const handleSectionComplete = () => {
    const newCompleted = new Set(completedSections)
    newCompleted.add(currentSection.id)
    setCompletedSections(newCompleted)

    onProgressUpdate?.(Math.round((newCompleted.size / lesson.sections.length) * 100))

    if (newCompleted.size === lesson.sections.length) {
      setIsCompleted(true)
      onComplete?.()
    }
  }

  const handleNext = () => {
    if (currentSectionIndex < lesson.sections.length - 1) {
      handleSectionComplete()
      setCurrentSectionIndex(currentSectionIndex + 1)
    } else if (!completedSections.has(currentSection.id)) {
      handleSectionComplete()
    }
  }

  const handlePrevious = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1)
    }
  }

  const renderSection = () => {
    switch (currentSection.type) {
      case 'text':
        return (
          <div className="prose dark:prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: currentSection.content }} />
          </div>
        )

      case 'vocabulary':
        return (
          <div className="space-y-4">
            <div
              dangerouslySetInnerHTML={{ __html: currentSection.content }}
              className="grid gap-4 md:grid-cols-2"
            />
          </div>
        )

      case 'audio':
        return (
          <div className="bg-card/50 rounded-lg p-8 text-center">
            <div className="mb-4">
              <svg
                className="w-16 h-16 mx-auto text-accent"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9 3v2a4 4 0 00-4 4H3a6 6 0 016-6zm0 16H5a1 1 0 01-1-1v-4a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1zm0-5H5a3 3 0 00-3 3v4a3 3 0 003 3h4a3 3 0 003-3v-4a3 3 0 00-3-3z" />
              </svg>
            </div>
            <p className="text-foreground/70 mb-4">{currentSection.title}</p>
            <audio controls className="w-full max-w-md mx-auto">
              <source src={currentSection.details?.audioUrl} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
            <p className="text-sm text-foreground/50 mt-4">
              {currentSection.details?.transcript && 'Transcript: ' + currentSection.details.transcript}
            </p>
          </div>
        )

      case 'exercise':
        return (
          <div className="bg-card rounded-lg p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {currentSection.title}
              </h3>
              <div
                dangerouslySetInnerHTML={{ __html: currentSection.content }}
                className="space-y-4"
              />
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                ℹ️ Exercise answers will be saved and graded automatically or by a human reviewer.
              </p>
            </div>
          </div>
        )

      default:
        return <div className="text-foreground">{currentSection.content}</div>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card/80 backdrop-blur border-b border-card-border z-10">
          <div className="px-4 py-4 sm:px-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{lesson.title}</h1>
                <p className="text-sm text-foreground/60">
                  {language} • {proficiencyLevel} • {skill}
                </p>
              </div>
              <button
                onClick={() => router.back()}
                className="text-foreground/60 hover:text-foreground transition"
              >
                ✕
              </button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-foreground/70">Progress</span>
                <span className="font-semibold text-accent">{progress}%</span>
              </div>
              <div className="w-full bg-card-border rounded-full h-2">
                <div
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-8 sm:px-6">
          {/* Section Counter */}
          <div className="mb-6 text-sm text-foreground/60">
            Section {currentSectionIndex + 1} of {lesson.sections.length}
          </div>

          {/* Section Title */}
          <h2 className="text-3xl font-bold text-foreground mb-6">
            {currentSection.title}
          </h2>

          {/* Section Content */}
          <div className="bg-card rounded-lg p-6 mb-8 border border-card-border">
            {renderSection()}
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentSectionIndex === 0}
              className="px-6 py-2 rounded-lg border border-card-border text-foreground hover:bg-card/50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              ← Previous
            </button>

            {isCompleted ? (
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">✓ Lesson Complete!</div>
                <button
                  onClick={() => router.back()}
                  className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition"
                >
                  Back to Course
                </button>
              </div>
            ) : (
              <button
                onClick={handleNext}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  currentSectionIndex === lesson.sections.length - 1 && completedSections.size === currentSectionIndex
                    ? 'bg-accent text-white hover:bg-accent/90'
                    : 'bg-accent/20 text-accent hover:bg-accent/30'
                }`}
              >
                {currentSectionIndex === lesson.sections.length - 1 ? 'Complete Lesson' : 'Next →'}
              </button>
            )}
          </div>
        </div>

        {/* Section Navigation Sidebar */}
        <div className="hidden lg:block fixed right-0 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur rounded-l-lg border border-card-border p-4 max-h-96 overflow-y-auto">
          <p className="text-xs font-semibold text-foreground/60 uppercase mb-3">Sections</p>
          <div className="space-y-2">
            {lesson.sections.map((section, idx) => (
              <button
                key={section.id}
                onClick={() => setCurrentSectionIndex(idx)}
                className={`w-full text-left px-3 py-2 rounded text-sm transition ${
                  idx === currentSectionIndex
                    ? 'bg-accent text-white'
                    : completedSections.has(section.id)
                      ? 'bg-green-500/20 text-green-700 dark:text-green-400'
                      : 'bg-card-border/30 text-foreground/70 hover:bg-card-border'
                }`}
              >
                {completedSections.has(section.id) ? '✓ ' : ''}{section.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
