import LessonViewer from '@/components/learning/LessonViewer'

// Sample lesson data - will be replaced with database queries
const lessonsDatabase: Record<string, any> = {
  'sp-a1-reading-1': {
    title: 'Saludos y Presentaciones',
    description: 'Learn basic greetings and how to introduce yourself in Spanish',
    duration: 25,
    language: 'Spanish',
    level: 'A1',
    skill: 'Reading',
    sections: [
      {
        id: 'intro',
        type: 'text' as const,
        title: 'Introduction',
        content: `
          <h3>Welcome to "Saludos y Presentaciones"!</h3>
          <p>In this lesson, you'll learn the most common Spanish greetings and how to introduce yourself. These are essential phrases you'll use every day when speaking Spanish.</p>
          <p>By the end of this lesson, you'll be able to:</p>
          <ul>
            <li>Greet people in different settings</li>
            <li>Introduce yourself formally and informally</li>
            <li>Ask and respond to simple questions about yourself</li>
          </ul>
        `,
      },
      {
        id: 'vocab',
        type: 'vocabulary' as const,
        title: 'Essential Vocabulary',
        content: `
          <div>
            <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-3">
              <div class="font-bold text-blue-900 dark:text-blue-200">Hola</div>
              <div class="text-sm text-blue-700 dark:text-blue-300">Hello</div>
            </div>
            <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-3">
              <div class="font-bold text-blue-900 dark:text-blue-200">Buenos días</div>
              <div class="text-sm text-blue-700 dark:text-blue-300">Good morning</div>
            </div>
            <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-3">
              <div class="font-bold text-blue-900 dark:text-blue-200">Buenas tardes</div>
              <div class="text-sm text-blue-700 dark:text-blue-300">Good afternoon</div>
            </div>
            <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-3">
              <div class="font-bold text-blue-900 dark:text-blue-200">Buenas noches</div>
              <div class="text-sm text-blue-700 dark:text-blue-300">Good evening/night</div>
            </div>
            <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-3">
              <div class="font-bold text-blue-900 dark:text-blue-200">¿Cómo te llamas?</div>
              <div class="text-sm text-blue-700 dark:text-blue-300">What's your name? (informal)</div>
            </div>
            <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-3">
              <div class="font-bold text-blue-900 dark:text-blue-200">Me llamo...</div>
              <div class="text-sm text-blue-700 dark:text-blue-300">My name is...</div>
            </div>
          </div>
        `,
      },
      {
        id: 'grammar',
        type: 'text' as const,
        title: 'Grammar: Introduction to Ser',
        content: `
          <h3>Using "Ser" for Introductions</h3>
          <p>The verb "ser" (to be) is used to express identity and permanent characteristics.</p>
          <div style="background: #f0f0f0; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;">
            <strong>Yo soy</strong> María. (I am María.)<br>
            <strong>Tú eres</strong> Juan. (You are Juan.)<br>
            <strong>Él/Ella es</strong> Carlos/Ana. (He/She is Carlos/Ana.)
          </div>
          <p>Notice that Spanish often omits the subject pronoun since the verb ending indicates who is speaking.</p>
        `,
      },
      {
        id: 'exercise-1',
        type: 'exercise' as const,
        title: 'Practice: Match the Greeting',
        content: `
          <div style="display: grid; gap: 1rem;">
            <div style="padding: 1rem; background: #f9f9f9; border-radius: 0.5rem;">
              <strong>1. When you meet someone at 9 AM</strong><br>
              A) Buenas noches<br>
              B) Buenos días<br>
              C) Buenas tardes
            </div>
            <div style="padding: 1rem; background: #f9f9f9; border-radius: 0.5rem;">
              <strong>2. To introduce yourself</strong><br>
              A) ¿Cómo te llamas?<br>
              B) Me llamo...<br>
              C) Hola
            </div>
            <div style="padding: 1rem; background: #f9f9f9; border-radius: 0.5rem;">
              <strong>3. You want to know someone's name</strong><br>
              A) Me llamo...<br>
              B) ¿Cómo te llamas?<br>
              C) Mucho gusto
            </div>
          </div>
        `,
      },
    ],
  },
  'sp-a1-listening-1': {
    title: 'Escuchando Saludos',
    description: 'Practice listening to native Spanish speakers saying hello',
    duration: 20,
    language: 'Spanish',
    level: 'A1',
    skill: 'Listening',
    sections: [
      {
        id: 'intro',
        type: 'text' as const,
        title: 'Introduction to Audio',
        content: '<p>Listen to native Spanish speakers greet each other. Try to understand without reading the transcript first!</p>',
      },
      {
        id: 'audio-1',
        type: 'audio' as const,
        title: 'Greeting 1: "Hola, ¿cómo estás?"',
        content: 'Listen to this common greeting',
        details: {
          audioUrl: '/audio/greeting-1.mp3',
          transcript: 'Hola, ¿cómo estás? Bien, gracias.',
        },
      },
      {
        id: 'audio-2',
        type: 'audio' as const,
        title: 'Greeting 2: "Buenos días"',
        content: 'Listen to a morning greeting',
        details: {
          audioUrl: '/audio/greeting-2.mp3',
          transcript: 'Buenos días. ¿Cómo amaneciste?',
        },
      },
    ],
  },
}

export async function generateMetadata({
  params,
}: {
  params: { language: string; unitId: string }
}) {
  const lesson = lessonsDatabase[params.unitId]
  return {
    title: `${lesson?.title || 'Lesson'} - Language Learning Platform`,
    description: lesson?.description || 'Learn a new lesson',
  }
}

export default function LessonPage({
  params,
}: {
  params: { language: string; unitId: string }
}) {
  const lesson = lessonsDatabase[params.unitId]

  if (!lesson) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Lesson Not Found</h1>
          <p className="text-foreground/70">The lesson you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <LessonViewer
      lesson={lesson}
      language={lesson.language}
      proficiencyLevel={lesson.level}
      skill={lesson.skill}
      onComplete={() => {
        console.log('Lesson completed!')
      }}
      onProgressUpdate={(progress) => {
        console.log(`Progress: ${progress}%`)
      }}
    />
  )
}
