'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'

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

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Welcome, {user.fullName}! 👋</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Languages Available</h3>
              <p className="text-3xl font-bold text-orange-500">7</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">English, Chinese, Spanish, +4 more</p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Proficiency Levels</h3>
              <p className="text-3xl font-bold text-orange-500">6</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">A1 through C2</p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Skills</h3>
              <p className="text-3xl font-bold text-orange-500">4</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Listening, Speaking, Reading, Writing</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Get Started</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Choose a language to begin your learning journey. Your free trial gives you access to all content for 30 days.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {['English', 'Chinese', 'Spanish', 'German', 'Japanese', 'Korean'].map((lang) => (
                <button
                  key={lang}
                  className="p-4 border-2 border-gray-200 dark:border-gray-700 hover:border-orange-500 rounded-lg transition text-left hover:bg-orange-50 dark:hover:bg-orange-900/20"
                >
                  <p className="font-semibold">{lang}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Choose level →</p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
            <p className="text-sm text-blue-700 dark:text-blue-200">
              ℹ️ <strong>Free Trial Active:</strong> You have full access to all languages and features until 30 days from now.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
