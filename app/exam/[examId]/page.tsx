import MockExamViewer from '@/components/exam/MockExamViewer'

// Sample mock exams database
const mockExamsDatabase: Record<string, any> = {
  'dele-a1': {
    id: 'dele-a1',
    name: 'DELE A1 Mock Exam',
    language: 'Spanish',
    level: 'A1',
    description: 'Official DELE A1 exam format with all 4 skills',
    totalDuration: 120, // 2 hours
    sections: [
      {
        name: 'Reading (Lectura)',
        skill: 'Reading',
        duration: 25,
        questions: [
          {
            id: 'r1',
            type: 'multiple_choice' as const,
            question: 'Read the text and choose the correct answer:\n\n"Hola, me llamo María. Soy de Madrid. Tengo 25 años."',
            options: [
              'María is from Barcelona',
              'María is from Madrid',
              'María is from Valencia',
              'María is from Seville',
            ],
            correctAnswer: 'María is from Madrid',
          },
          {
            id: 'r2',
            type: 'multiple_choice' as const,
            question: 'What is the main topic of the following text?\n\n"El café es una bebida popular en toda España. Muchas personas toman café por la mañana."',
            options: [
              'Spain has no coffee',
              'Coffee is popular in Spain and many people drink it in the morning',
              'Spanish coffee is expensive',
              'Coffee is only for the evening',
            ],
            correctAnswer: 'Coffee is popular in Spain and many people drink it in the morning',
          },
          {
            id: 'r3',
            type: 'multiple_choice' as const,
            question: 'According to the text, what time is typical for breakfast in Spain?',
            options: [
              'Evening',
              'Afternoon',
              'Morning',
              'Night',
            ],
            correctAnswer: 'Morning',
          },
        ],
      },
      {
        name: 'Listening (Escucha)',
        skill: 'Listening',
        duration: 20,
        questions: [
          {
            id: 'l1',
            type: 'multiple_choice' as const,
            question: 'Listen to the audio and choose the correct answer',
            options: [
              'The person is greeting',
              'The person is saying goodbye',
              'The person is asking a question',
              'The person is giving directions',
            ],
            correctAnswer: 'The person is greeting',
          },
          {
            id: 'l2',
            type: 'multiple_choice' as const,
            question: 'What is the person\'s name?',
            options: [
              'Carlos',
              'José',
              'Miguel',
              'Juan',
            ],
            correctAnswer: 'José',
          },
        ],
      },
      {
        name: 'Writing (Escritura)',
        skill: 'Writing',
        duration: 25,
        questions: [
          {
            id: 'w1',
            type: 'short_answer' as const,
            question: 'Write a short introduction about yourself (name, age, and where you are from)',
          },
          {
            id: 'w2',
            type: 'short_answer' as const,
            question: 'Write a simple email greeting to a friend named Pedro',
          },
        ],
      },
      {
        name: 'Speaking (Expresión oral)',
        skill: 'Speaking',
        duration: 15,
        questions: [
          {
            id: 's1',
            type: 'speaking' as const,
            question: 'Introduce yourself in Spanish (name, age, city)',
            instructions: 'Speak clearly and naturally. You have 2 minutes to record.',
            duration: 2,
          },
          {
            id: 's2',
            type: 'speaking' as const,
            question: 'Answer the following question: ¿Cuál es tu comida favorita?',
            instructions: 'Answer the question with at least 2-3 sentences. You have 1 minute.',
            duration: 1,
          },
        ],
      },
    ],
  },
  'toefl-a2': {
    id: 'toefl-a2',
    name: 'TOEFL Practice Exam A2',
    language: 'English',
    level: 'A2',
    description: 'TOEFL-style practice exam for elementary level',
    totalDuration: 90,
    sections: [
      {
        name: 'Reading Comprehension',
        skill: 'Reading',
        duration: 25,
        questions: [
          {
            id: 'r1',
            type: 'multiple_choice' as const,
            question: 'What is the main idea of the passage?\n\n"London is a big city in England. It has many famous buildings and museums. Many tourists visit London every year."',
            options: [
              'London is a small city',
              'London is a big city with famous buildings and attracts many tourists',
              'London has no museums',
              'Tourists never visit London',
            ],
            correctAnswer: 'London is a big city with famous buildings and attracts many tourists',
          },
        ],
      },
      {
        name: 'Listening',
        skill: 'Listening',
        duration: 20,
        questions: [
          {
            id: 'l1',
            type: 'multiple_choice' as const,
            question: 'Listen to the conversation and answer the question',
            options: [
              'At a restaurant',
              'At a library',
              'At a hospital',
              'At a school',
            ],
            correctAnswer: 'At a restaurant',
          },
        ],
      },
      {
        name: 'Writing',
        skill: 'Writing',
        duration: 25,
        questions: [
          {
            id: 'w1',
            type: 'short_answer' as const,
            question: 'Describe your favorite hobby in 50-100 words',
          },
        ],
      },
      {
        name: 'Speaking',
        skill: 'Speaking',
        duration: 15,
        questions: [
          {
            id: 's1',
            type: 'speaking' as const,
            question: 'What is your name and where are you from?',
            instructions: 'Answer clearly and naturally.',
            duration: 2,
          },
        ],
      },
    ],
  },
}

export async function generateMetadata({
  params,
}: {
  params: { examId: string }
}) {
  const exam = mockExamsDatabase[params.examId]
  return {
    title: `${exam?.name || 'Mock Exam'} - Language Learning Platform`,
    description: exam?.description || 'Take a practice exam',
  }
}

export async function generateStaticParams() {
  return Object.keys(mockExamsDatabase).map((id) => ({
    examId: id,
  }))
}

export default function ExamPage({
  params,
}: {
  params: { examId: string }
}) {
  const exam = mockExamsDatabase[params.examId]

  if (!exam) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Exam Not Found</h1>
          <p className="text-foreground/70">The exam you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return <MockExamViewer exam={exam} />
}
