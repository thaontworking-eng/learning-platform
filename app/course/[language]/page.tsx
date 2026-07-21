import CourseBrowser from '@/components/learning/CourseBrowser'

// Sample data - will be replaced with database queries
const languageCourses: Record<string, any> = {
  spanish: {
    name: 'Spanish (Español)',
    units: [
      {
        id: 'sp-a1-reading-1',
        title: 'Saludos y Presentaciones',
        description: 'Learn basic greetings and how to introduce yourself in Spanish',
        level: 'A1',
        skill: 'Reading',
        duration: 25,
        lessons: 4,
        completionPercentage: 75,
      },
      {
        id: 'sp-a1-listening-1',
        title: 'Escuchando Saludos',
        description: 'Practice listening to native Spanish speakers saying hello',
        level: 'A1',
        skill: 'Listening',
        duration: 20,
        lessons: 3,
        completionPercentage: 50,
      },
      {
        id: 'sp-a1-speaking-1',
        title: 'Pronunciación de Saludos',
        description: 'Master the pronunciation of Spanish greetings',
        level: 'A1',
        skill: 'Speaking',
        duration: 30,
        lessons: 5,
        completionPercentage: 0,
      },
      {
        id: 'sp-a1-writing-1',
        title: 'Escribir sobre ti',
        description: 'Practice writing simple introductions about yourself',
        level: 'A1',
        skill: 'Writing',
        duration: 35,
        lessons: 4,
        completionPercentage: 25,
      },
      {
        id: 'sp-a1-reading-2',
        title: 'Números y Colores',
        description: 'Learn Spanish numbers 0-100 and basic colors',
        level: 'A1',
        skill: 'Reading',
        duration: 30,
        lessons: 5,
        completionPercentage: 0,
      },
      {
        id: 'sp-a2-reading-1',
        title: 'La Familia',
        description: 'Vocabulary and phrases for talking about family members',
        level: 'A2',
        skill: 'Reading',
        duration: 40,
        lessons: 6,
        completionPercentage: 0,
      },
      {
        id: 'sp-b1-reading-1',
        title: 'Historias Cortas',
        description: 'Read and understand short stories in Spanish',
        level: 'B1',
        skill: 'Reading',
        duration: 60,
        lessons: 8,
        completionPercentage: 0,
      },
    ],
  },
  english: {
    name: 'English',
    units: [
      {
        id: 'en-a1-reading-1',
        title: 'Basic Greetings',
        description: 'Learn common English greetings and introductions',
        level: 'A1',
        skill: 'Reading',
        duration: 20,
        lessons: 3,
        completionPercentage: 0,
      },
      {
        id: 'en-a1-listening-1',
        title: 'Listening to Conversations',
        description: 'Practice listening to simple English dialogues',
        level: 'A1',
        skill: 'Listening',
        duration: 25,
        lessons: 4,
        completionPercentage: 0,
      },
      {
        id: 'en-b1-reading-1',
        title: 'Short Stories',
        description: 'Read and comprehend intermediate English stories',
        level: 'B1',
        skill: 'Reading',
        duration: 50,
        lessons: 7,
        completionPercentage: 0,
      },
    ],
  },
  chinese: {
    name: '中文 (Chinese)',
    units: [
      {
        id: 'zh-a1-reading-1',
        title: '基本问候',
        description: 'Learn basic Chinese greetings and numbers',
        level: 'A1',
        skill: 'Reading',
        duration: 30,
        lessons: 5,
        completionPercentage: 0,
      },
      {
        id: 'zh-a1-listening-1',
        title: '听力练习',
        description: 'Practice listening to simple Chinese conversations',
        level: 'A1',
        skill: 'Listening',
        duration: 25,
        lessons: 4,
        completionPercentage: 0,
      },
    ],
  },
}

export async function generateMetadata({
  params,
}: {
  params: { language: string }
}) {
  const course = languageCourses[params.language]
  return {
    title: `Learn ${course?.name || 'Languages'} - Language Learning Platform`,
    description: `Master ${course?.name || 'languages'} with structured lessons and AI assessment`,
  }
}

export async function generateStaticParams() {
  return Object.keys(languageCourses).map((lang) => ({
    language: lang,
  }))
}

export default function CoursePage({
  params,
}: {
  params: { language: string }
}) {
  const course = languageCourses[params.language]

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Course Not Found</h1>
          <p className="text-foreground/70">The course you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <CourseBrowser language={course.name} units={course.units} />
    </main>
  )
}
