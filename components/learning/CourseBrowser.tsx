'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Unit {
  id: string
  title: string
  description: string
  level: string
  skill: string
  duration: number
  lessons: number
  completionPercentage: number
}

interface CourseBrowserProps {
  language: string
  units: Unit[]
}

export default function CourseBrowser({ language, units }: CourseBrowserProps) {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null)
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)

  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const skills = ['Listening', 'Speaking', 'Reading', 'Writing']

  const filteredUnits = units.filter((unit) => {
    if (selectedLevel && unit.level !== selectedLevel) return false
    if (selectedSkill && unit.skill !== selectedSkill) return false
    return true
  })

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Learn {language}
          </h1>
          <p className="text-lg text-foreground/70">
            Master all 4 skills at your own pace with structured lessons and exercises
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-lg p-6 mb-8 border border-card-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Filter Lessons</h2>

          {/* Level Filter */}
          <div className="mb-6">
            <p className="text-sm font-medium text-foreground mb-3">Proficiency Level</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              <button
                onClick={() => setSelectedLevel(null)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedLevel === null
                    ? 'bg-accent text-white'
                    : 'bg-card-border/50 text-foreground hover:bg-card-border'
                }`}
              >
                All Levels
              </button>
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    selectedLevel === level
                      ? 'bg-accent text-white'
                      : 'bg-card-border/50 text-foreground hover:bg-card-border'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Skill Filter */}
          <div>
            <p className="text-sm font-medium text-foreground mb-3">Skill</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => setSelectedSkill(null)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedSkill === null
                    ? 'bg-accent text-white'
                    : 'bg-card-border/50 text-foreground hover:bg-card-border'
                }`}
              >
                All Skills
              </button>
              {skills.map((skill) => (
                <button
                  key={skill}
                  onClick={() => setSelectedSkill(skill)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    selectedSkill === skill
                      ? 'bg-accent text-white'
                      : 'bg-card-border/50 text-foreground hover:bg-card-border'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div>
          <p className="text-sm text-foreground/60 mb-6">
            Showing {filteredUnits.length} of {units.length} units
          </p>

          {filteredUnits.length === 0 ? (
            <div className="bg-card rounded-lg p-12 text-center border border-card-border">
              <p className="text-foreground/70">No units found matching your filters.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredUnits.map((unit) => (
                <Link
                  key={unit.id}
                  href={`/course/${language.toLowerCase()}/${unit.id}`}
                  className="group"
                >
                  <div className="bg-card rounded-lg overflow-hidden border border-card-border hover:border-accent hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    {/* Level Badge */}
                    <div className="bg-gradient-to-r from-accent/20 to-accent/10 px-4 py-3 flex items-center justify-between">
                      <span className="text-sm font-bold text-accent">{unit.level}</span>
                      <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
                        {unit.skill}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-grow p-6">
                      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition">
                        {unit.title}
                      </h3>
                      <p className="text-sm text-foreground/70 mb-4 line-clamp-2">
                        {unit.description}
                      </p>

                      {/* Meta Info */}
                      <div className="flex items-center gap-4 text-sm text-foreground/60 mb-4">
                        <span>📚 {unit.lessons} lessons</span>
                        <span>⏱️ {unit.duration} min</span>
                      </div>

                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="text-foreground/60">Progress</span>
                          <span className="font-semibold text-accent">
                            {unit.completionPercentage}%
                          </span>
                        </div>
                        <div className="w-full bg-card-border rounded-full h-2">
                          <div
                            className="bg-accent h-2 rounded-full transition-all duration-300"
                            style={{ width: `${unit.completionPercentage}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="px-6 py-4 bg-card-border/30 border-t border-card-border">
                      <p className="text-sm font-semibold text-accent group-hover:text-accent/80 transition">
                        {unit.completionPercentage === 100 ? '✓ Completed' : 'Start Learning →'}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
