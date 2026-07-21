'use client'

import { useMemo } from 'react'

interface SkillProgress {
  skill: string
  completed: number
  total: number
  percentage: number
}

interface LevelProgress {
  level: string
  skills: SkillProgress[]
  overallPercentage: number
}

interface ProgressTrackerProps {
  language: string
  progressData: Record<string, Record<string, { completed: number; total: number }>>
}

export default function ProgressTracker({
  language,
  progressData,
}: ProgressTrackerProps) {
  const levelProgress = useMemo(() => {
    const levels: Record<string, LevelProgress> = {}
    const levelOrder = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
    const skills = ['Listening', 'Speaking', 'Reading', 'Writing']

    // Initialize progress structure
    levelOrder.forEach((level) => {
      levels[level] = {
        level,
        skills: skills.map((skill) => ({
          skill,
          completed: 0,
          total: 0,
          percentage: 0,
        })),
        overallPercentage: 0,
      }
    })

    // Populate with data
    Object.entries(progressData).forEach(([level, skillData]) => {
      if (levels[level]) {
        Object.entries(skillData).forEach(([skill, progress]) => {
          const skillIndex = levels[level].skills.findIndex((s) => s.skill === skill)
          if (skillIndex >= 0) {
            levels[level].skills[skillIndex] = {
              ...levels[level].skills[skillIndex],
              completed: progress.completed,
              total: progress.total,
              percentage: progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0,
            }
          }
        })

        // Calculate overall level percentage
        const totalLessons = levels[level].skills.reduce((sum, s) => sum + s.total, 0)
        const completedLessons = levels[level].skills.reduce((sum, s) => sum + s.completed, 0)
        levels[level].overallPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0
      }
    })

    return Object.values(levels)
  }, [progressData])

  // Calculate overall progress
  const overallStats = useMemo(() => {
    let totalUnits = 0
    let completedUnits = 0

    Object.values(progressData).forEach((skillData) => {
      Object.values(skillData).forEach((progress) => {
        totalUnits += progress.total
        completedUnits += progress.completed
      })
    })

    return {
      total: totalUnits,
      completed: completedUnits,
      percentage: totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0,
    }
  }, [progressData])

  return (
    <div className="space-y-8">
      {/* Overall Progress Card */}
      <div className="bg-card rounded-lg border border-card-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">
            Your {language} Learning Progress
          </h2>
          <div className="text-4xl font-bold text-accent">{overallStats.percentage}%</div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-foreground/70">
            <span>{overallStats.completed} of {overallStats.total} units completed</span>
          </div>
          <div className="w-full bg-card-border rounded-full h-4">
            <div
              className="bg-gradient-to-r from-accent to-accent/70 h-4 rounded-full transition-all duration-500"
              style={{ width: `${overallStats.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Level-by-Level Progress */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-foreground">Progress by Level</h3>

        {levelProgress.map((level) => (
          <div key={level.level} className="bg-card rounded-lg border border-card-border overflow-hidden">
            {/* Level Header */}
            <div className="bg-gradient-to-r from-accent/10 to-accent/5 px-6 py-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm">
                    {level.level}
                  </div>
                  <span className="font-semibold text-foreground">
                    Level {level.level} ({['Beginner', 'Elementary', 'Intermediate', 'Upper-Intermediate', 'Advanced', 'Mastery'][['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(level.level)]})
                  </span>
                </div>
                <span className="text-lg font-bold text-accent">{level.overallPercentage}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-card-border rounded-full h-2">
                <div
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${level.overallPercentage}%` }}
                />
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid md:grid-cols-4 gap-4 p-6">
              {level.skills.map((skill) => (
                <div key={skill.skill} className="text-center">
                  {/* Circular Progress */}
                  <div className="relative w-20 h-20 mx-auto mb-3">
                    <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background Circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-card-border"
                      />
                      {/* Progress Circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-accent transition-all duration-300"
                        strokeDasharray={`${(skill.percentage / 100) * 2 * Math.PI * 45} ${2 * Math.PI * 45}`}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-bold text-sm text-foreground">{skill.percentage}%</span>
                    </div>
                  </div>

                  {/* Skill Name and Stats */}
                  <h4 className="font-semibold text-foreground mb-1">{skill.skill}</h4>
                  <p className="text-xs text-foreground/60">
                    {skill.completed}/{skill.total} lessons
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Achievements Section */}
      <div className="bg-card rounded-lg border border-card-border p-6">
        <h3 className="text-xl font-bold text-foreground mb-4">Achievements</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '🎯', label: 'First Lesson', unlocked: overallStats.completed >= 1 },
            { icon: '🔥', label: '7-Day Streak', unlocked: false },
            { icon: '⭐', label: 'Level Complete', unlocked: levelProgress.some((l) => l.overallPercentage === 100) },
            { icon: '👑', label: 'Language Master', unlocked: false },
          ].map((achievement, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-4 text-center transition ${
                achievement.unlocked
                  ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800'
                  : 'bg-card-border/30 border border-card-border opacity-50'
              }`}
            >
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <p className="text-sm font-semibold text-foreground">{achievement.label}</p>
              {!achievement.unlocked && <p className="text-xs text-foreground/50 mt-1">Locked</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
