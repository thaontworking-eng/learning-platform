'use client'

import { useState, useEffect } from 'react'

type Theme = 'light' | 'dark' | 'pastel'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') as Theme
    if (savedTheme) {
      setTheme(savedTheme)
      document.documentElement.setAttribute('data-theme', savedTheme)
    }
  }, [])

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  if (!mounted) return null

  return (
    <div className="flex gap-2 bg-gray-200 dark:bg-gray-700 p-1 rounded-lg">
      <button
        onClick={() => changeTheme('light')}
        className={`px-3 py-1 rounded transition ${
          theme === 'light'
            ? 'bg-white dark:bg-gray-600 shadow'
            : 'hover:bg-gray-300 dark:hover:bg-gray-600'
        }`}
        title="Light mode"
      >
        ☀️
      </button>
      <button
        onClick={() => changeTheme('dark')}
        className={`px-3 py-1 rounded transition ${
          theme === 'dark'
            ? 'bg-white dark:bg-gray-600 shadow'
            : 'hover:bg-gray-300 dark:hover:bg-gray-600'
        }`}
        title="Dark mode"
      >
        🌙
      </button>
      <button
        onClick={() => changeTheme('pastel')}
        className={`px-3 py-1 rounded transition ${
          theme === 'pastel'
            ? 'bg-white dark:bg-gray-600 shadow'
            : 'hover:bg-gray-300 dark:hover:bg-gray-600'
        }`}
        title="Pastel orange mode"
      >
        🌅
      </button>
    </div>
  )
}
