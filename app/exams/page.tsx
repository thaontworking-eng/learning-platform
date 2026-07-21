import Link from 'next/link'

const mockExams = [
  {
    id: 'dele-a1',
    name: 'DELE A1 Mock Exam',
    organization: 'Instituto Cervantes',
    language: 'Spanish',
    level: 'A1',
    duration: 120,
    description: 'Official DELE A1 exam format with reading, listening, writing, and speaking',
    difficulty: '⭐',
  },
  {
    id: 'toefl-a2',
    name: 'TOEFL Practice Exam A2',
    organization: 'ETS',
    language: 'English',
    level: 'A2',
    duration: 90,
    description: 'TOEFL-style practice exam for elementary level students',
    difficulty: '⭐⭐',
  },
  {
    id: 'dele-a2',
    name: 'DELE A2 Mock Exam',
    organization: 'Instituto Cervantes',
    language: 'Spanish',
    level: 'A2',
    duration: 120,
    description: 'Official DELE A2 exam format for elementary level learners',
    difficulty: '⭐⭐',
  },
  {
    id: 'dele-b1',
    name: 'DELE B1 Mock Exam',
    organization: 'Instituto Cervantes',
    language: 'Spanish',
    level: 'B1',
    duration: 120,
    description: 'Official DELE B1 exam format for intermediate level learners',
    difficulty: '⭐⭐⭐',
  },
  {
    id: 'ielts-b1',
    name: 'IELTS Practice Exam B1',
    organization: 'British Council',
    language: 'English',
    level: 'B1',
    duration: 120,
    description: 'IELTS-style practice exam for upper-intermediate level students',
    difficulty: '⭐⭐⭐',
  },
]

export const metadata = {
  title: 'Mock Exams - Language Learning Platform',
  description: 'Practice official language exams with real exam formats',
}

export default function ExamsPage() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Mock Exams
          </h1>
          <p className="text-xl text-foreground/70">
            Practice with real exam formats from official language certification bodies
          </p>
        </div>

        {/* Info Section */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-12">
          <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
            📋 What are Mock Exams?
          </h2>
          <p className="text-blue-800 dark:text-blue-200">
            Mock exams are practice tests that mirror the format, content, and difficulty of official
            language certification exams. They help you prepare for exams like DELE, TOEFL, IELTS, and HSK.
            After you complete an exam, our AI will grade your responses and provide detailed feedback on
            areas to improve.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-lg border border-card-border p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Filter Exams</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Language</label>
              <select className="w-full px-4 py-2 border border-card-border rounded-lg bg-card text-foreground focus:border-accent outline-none">
                <option>All Languages</option>
                <option>Spanish</option>
                <option>English</option>
                <option>Chinese</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Level</label>
              <select className="w-full px-4 py-2 border border-card-border rounded-lg bg-card text-foreground focus:border-accent outline-none">
                <option>All Levels</option>
                <option>A1</option>
                <option>A2</option>
                <option>B1</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Duration</label>
              <select className="w-full px-4 py-2 border border-card-border rounded-lg bg-card text-foreground focus:border-accent outline-none">
                <option>All Durations</option>
                <option>Under 1 hour</option>
                <option>1-2 hours</option>
                <option>Over 2 hours</option>
              </select>
            </div>
          </div>
        </div>

        {/* Exams Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockExams.map((exam) => (
            <Link key={exam.id} href={`/exam/${exam.id}`} className="group">
              <div className="h-full bg-card rounded-lg border border-card-border hover:border-accent transition overflow-hidden hover:shadow-lg">
                {/* Header */}
                <div className="bg-gradient-to-r from-accent/20 to-accent/10 px-6 py-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition">
                        {exam.name}
                      </h3>
                      <p className="text-xs text-foreground/60 mt-1">{exam.organization}</p>
                    </div>
                    <span className="text-2xl">{exam.difficulty}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full">
                      {exam.language}
                    </span>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full">
                      Level {exam.level}
                    </span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-700 dark:text-purple-300 text-xs font-semibold rounded-full">
                      {exam.duration} min
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-foreground/70">
                    {exam.description}
                  </p>

                  {/* CTA */}
                  <div className="pt-4 border-t border-card-border">
                    <p className="text-sm font-semibold text-accent group-hover:text-accent/80 transition">
                      Start Exam →
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Coming Soon Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">Coming Soon</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'DELE B2', lang: 'Spanish', level: 'B2' },
              { name: 'DELE C1', lang: 'Spanish', level: 'C1' },
              { name: 'TOEFL iBT', lang: 'English', level: 'B2' },
              { name: 'HSK Level 1', lang: 'Chinese', level: 'A1' },
              { name: 'JLPT N5', lang: 'Japanese', level: 'A1' },
              { name: 'Goethe A1', lang: 'German', level: 'A1' },
            ].map((exam, idx) => (
              <div
                key={idx}
                className="bg-card/50 rounded-lg border border-card-border/50 p-6 text-center opacity-50"
              >
                <p className="font-semibold text-foreground mb-1">{exam.name}</p>
                <p className="text-xs text-foreground/60">
                  {exam.lang} • {exam.level}
                </p>
                <p className="text-xs text-foreground/40 mt-3">Coming Soon</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
