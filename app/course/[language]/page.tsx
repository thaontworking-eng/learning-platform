import CourseBrowser from '@/components/learning/CourseBrowser'

// Sample data - will be replaced with database queries
const languageCourses: Record<string, any> = {
  spanish: {
    name: 'Spanish (Español)',
    units: [
      // A1 - Beginner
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
      // A2 - Elementary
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
        id: 'sp-a2-listening-1',
        title: 'Conversaciones Cotidianas',
        description: 'Listen to everyday conversations in Spanish',
        level: 'A2',
        skill: 'Listening',
        duration: 35,
        lessons: 5,
        completionPercentage: 0,
      },
      {
        id: 'sp-a2-speaking-1',
        title: 'Hablar sobre Actividades',
        description: 'Practice describing daily activities and hobbies',
        level: 'A2',
        skill: 'Speaking',
        duration: 40,
        lessons: 6,
        completionPercentage: 0,
      },
      {
        id: 'sp-a2-writing-1',
        title: 'Escribir Párrafos Simples',
        description: 'Write simple paragraphs about familiar topics',
        level: 'A2',
        skill: 'Writing',
        duration: 45,
        lessons: 6,
        completionPercentage: 0,
      },
      // B1 - Intermediate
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
      {
        id: 'sp-b1-listening-1',
        title: 'Noticias y Medios',
        description: 'Understand Spanish news reports and media content',
        level: 'B1',
        skill: 'Listening',
        duration: 50,
        lessons: 7,
        completionPercentage: 0,
      },
      {
        id: 'sp-b1-speaking-1',
        title: 'Debates y Discusiones',
        description: 'Participate in Spanish conversations and debates',
        level: 'B1',
        skill: 'Speaking',
        duration: 55,
        lessons: 8,
        completionPercentage: 0,
      },
      {
        id: 'sp-b1-writing-1',
        title: 'Escribir Ensayos',
        description: 'Write structured essays and longer compositions',
        level: 'B1',
        skill: 'Writing',
        duration: 65,
        lessons: 9,
        completionPercentage: 0,
      },
      // B2 - Upper-Intermediate
      {
        id: 'sp-b2-reading-1',
        title: 'Literatura Española',
        description: 'Read excerpts from Spanish literature and complex texts',
        level: 'B2',
        skill: 'Reading',
        duration: 75,
        lessons: 10,
        completionPercentage: 0,
      },
      {
        id: 'sp-b2-speaking-1',
        title: 'Español Profesional',
        description: 'Master professional Spanish communication',
        level: 'B2',
        skill: 'Speaking',
        duration: 70,
        lessons: 9,
        completionPercentage: 0,
      },
    ],
  },
  english: {
    name: 'English',
    units: [
      // A1 - Beginner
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
        id: 'en-a1-speaking-1',
        title: 'Pronunciation Basics',
        description: 'Master basic English pronunciation and phonetics',
        level: 'A1',
        skill: 'Speaking',
        duration: 30,
        lessons: 5,
        completionPercentage: 0,
      },
      {
        id: 'en-a1-writing-1',
        title: 'Simple Writing',
        description: 'Practice writing basic English sentences',
        level: 'A1',
        skill: 'Writing',
        duration: 25,
        lessons: 4,
        completionPercentage: 0,
      },
      // A2 - Elementary
      {
        id: 'en-a2-reading-1',
        title: 'Family & Relationships',
        description: 'Vocabulary and phrases for talking about family',
        level: 'A2',
        skill: 'Reading',
        duration: 35,
        lessons: 5,
        completionPercentage: 0,
      },
      {
        id: 'en-a2-listening-1',
        title: 'Everyday Topics',
        description: 'Listen to conversations about daily life',
        level: 'A2',
        skill: 'Listening',
        duration: 30,
        lessons: 4,
        completionPercentage: 0,
      },
      // B1 - Intermediate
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
      {
        id: 'en-b1-listening-1',
        title: 'News & Current Events',
        description: 'Understand English news reports and discussions',
        level: 'B1',
        skill: 'Listening',
        duration: 45,
        lessons: 6,
        completionPercentage: 0,
      },
      {
        id: 'en-b1-writing-1',
        title: 'Essay Writing',
        description: 'Learn to write structured paragraphs and essays',
        level: 'B1',
        skill: 'Writing',
        duration: 60,
        lessons: 8,
        completionPercentage: 0,
      },
      // B2 - Upper-Intermediate
      {
        id: 'en-b2-reading-1',
        title: 'Literature & Complex Texts',
        description: 'Read complex literary works and academic texts',
        level: 'B2',
        skill: 'Reading',
        duration: 70,
        lessons: 10,
        completionPercentage: 0,
      },
      {
        id: 'en-b2-speaking-1',
        title: 'Business English',
        description: 'Master professional English communication',
        level: 'B2',
        skill: 'Speaking',
        duration: 60,
        lessons: 8,
        completionPercentage: 0,
      },
    ],
  },
  chinese: {
    name: '中文 (Chinese)',
    units: [
      // A1 - Beginner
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
      {
        id: 'zh-a1-speaking-1',
        title: '发音与汉语拼音',
        description: 'Master Chinese pronunciation and pinyin',
        level: 'A1',
        skill: 'Speaking',
        duration: 35,
        lessons: 6,
        completionPercentage: 0,
      },
      {
        id: 'zh-a1-writing-1',
        title: '基本书写',
        description: 'Practice writing basic Chinese characters',
        level: 'A1',
        skill: 'Writing',
        duration: 40,
        lessons: 6,
        completionPercentage: 0,
      },
      // A2 - Elementary
      {
        id: 'zh-a2-reading-1',
        title: '家庭与日常生活',
        description: 'Vocabulary for talking about family and daily activities',
        level: 'A2',
        skill: 'Reading',
        duration: 40,
        lessons: 6,
        completionPercentage: 0,
      },
      {
        id: 'zh-a2-listening-1',
        title: '日常对话',
        description: 'Listen to conversations about everyday situations',
        level: 'A2',
        skill: 'Listening',
        duration: 35,
        lessons: 5,
        completionPercentage: 0,
      },
      // B1 - Intermediate
      {
        id: 'zh-b1-reading-1',
        title: '中文文章阅读',
        description: 'Read intermediate-level Chinese articles and texts',
        level: 'B1',
        skill: 'Reading',
        duration: 60,
        lessons: 8,
        completionPercentage: 0,
      },
      {
        id: 'zh-b1-listening-1',
        title: '新闻与讨论',
        description: 'Understand Chinese news reports and discussions',
        level: 'B1',
        skill: 'Listening',
        duration: 50,
        lessons: 7,
        completionPercentage: 0,
      },
      {
        id: 'zh-b1-writing-1',
        title: '段落写作',
        description: 'Write structured paragraphs and short compositions',
        level: 'B1',
        skill: 'Writing',
        duration: 65,
        lessons: 9,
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
