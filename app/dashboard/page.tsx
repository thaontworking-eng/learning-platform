'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore } from '@/store/authStore'
import ProgressTracker from '@/components/learning/ProgressTracker'

export default function DashboardPage() {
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

  // Sample progress data - will be replaced with actual data from database
  const progressData = {
    spanish: {
      'A1': { completed: 3, total: 5 },
      'A2': { completed: 0, total: 3 },
      'B1': { completed: 0, total: 3 },
      'B2': { completed: 0, total: 0 },
      'C1': { completed: 0, total: 0 },
      'C2': { completed: 0, total: 0 },
    },
    english: {
      'A1': { completed: 0, total: 3 },
      'A2': { completed: 0, total: 0 },
      'B1': { completed: 0, total: 3 },
      'B2': { completed: 0, total: 0 },
      'C1': { completed: 0, total: 0 },
      'C2': { completed: 0, total: 0 },
    },
    chinese: {
      'A1': { completed: 0, total: 2 },
      'A2': { completed: 0, total: 0 },
      'B1': { completed: 0, total: 0 },
      'B2': { completed: 0, total: 0 },
      'C1': { completed: 0, total: 0 },
      'C2': { completed: 0, total: 0 },
    },
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome, {user.fullName}! 👋</h1>
          <p className="text-foreground/70 mb-8">Your free trial gives you access to all languages and features</p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card rounded-lg border border-card-border p-6">
              <h3 className="font-semibold text-foreground mb-2">Languages Available</h3>
              <p className="text-3xl font-bold text-accent">7</p>
              <p className="text-sm text-foreground/60">English, Chinese, Spanish, +4 more</p>
            </div>

            <div className="bg-card rounded-lg border border-card-border p-6">
              <h3 className="font-semibold text-foreground mb-2">Proficiency Levels</h3>
              <p className="text-3xl font-bold text-accent">6</p>
              <p className="text-sm text-foreground/60">A1 through C2</p>
            </div>

            <div className="bg-card rounded-lg border border-card-border p-6">
              <h3 className="font-semibold text-foreground mb-2">Skills to Master</h3>
              <p className="text-3xl font-bold text-accent">4</p>
              <p className="text-sm text-foreground/60">Listening, Speaking, Reading, Writing</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            <Link
              href="/exams"
              className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-lg p-4 hover:border-accent transition group"
            >
              <p className="font-semibold text-foreground group-hover:text-accent transition">📋 Take Mock Exam</p>
              <p className="text-sm text-foreground/60 mt-1">Practice with official exam formats</p>
            </Link>
            <Link
              href="/exam-history"
              className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-lg p-4 hover:border-accent transition group"
            >
              <p className="font-semibold text-foreground group-hover:text-accent transition">📊 View Exam History</p>
              <p className="text-sm text-foreground/60 mt-1">Track your progress and scores</p>
            </Link>
          </div>

          {/* Learning Progress */}
          <div className="mb-12">
            <ProgressTracker language="Spanish" progressData={progressData.spanish} />
          </div>

          {/* Languages Section */}
          <div className="bg-card rounded-lg border border-card-border p-8 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Choose Your Language</h2>
            <p className="text-foreground/70 mb-8">
              Pick a language to continue your learning journey
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'English', slug: 'english' },
                { name: 'Chinese (中文)', slug: 'chinese' },
                { name: 'Spanish (Español)', slug: 'spanish' },
                { name: 'German (Deutsch)', slug: 'german' },
                { name: 'Japanese (日本語)', slug: 'japanese' },
                { name: 'Korean (한국어)', slug: 'korean' },
                { name: 'Thai (ไทย)', slug: 'thai' },
              ].map((lang) => (
                <Link
                  key={lang.slug}
                  href={`/course/${lang.slug}`}
                  className="group"
                >
                  <div className="p-4 border-2 border-card-border hover:border-accent rounded-lg transition bg-card/50 hover:bg-card text-left">
                    <p className="font-semibold text-foreground group-hover:text-accent transition">
                      {lang.name}
                    </p>
                    <p className="text-sm text-foreground/60 group-hover:text-foreground/70 transition">
                      Start learning →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Info Banner */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              ℹ️ <strong>Free Trial Active:</strong> You have full access to all languages and features until 30 days from now. After that, choose a plan to continue learning.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
