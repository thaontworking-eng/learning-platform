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
  'dele-a2': {
    id: 'dele-a2',
    name: 'DELE A2 Mock Exam',
    language: 'Spanish',
    level: 'A2',
    description: 'Official DELE A2 exam format for elementary level Spanish',
    totalDuration: 120,
    sections: [
      {
        name: 'Reading (Lectura)',
        skill: 'Reading',
        duration: 25,
        questions: [
          {
            id: 'r1',
            type: 'multiple_choice' as const,
            question: 'Lee el texto y elige la respuesta correcta:\n\n"Mi familia es pequeña. Tengo una hermana y un hermano. Mis padres trabajan en una escuela."',
            options: [
              'My family is very large',
              'My family is small, I have a sister and brother, and my parents work at a school',
              'I have no siblings',
              'My parents are teachers',
            ],
            correctAnswer: 'My family is small, I have a sister and brother, and my parents work at a school',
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
            question: 'Escucha y elige la respuesta correcta',
            options: [
              'The conversation is about sports',
              'The conversation is about food and restaurants',
              'The conversation is about travel',
              'The conversation is about school',
            ],
            correctAnswer: 'The conversation is about food and restaurants',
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
            question: 'Escribe un email a un amigo describiendo tu día (50-100 palabras)',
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
            question: 'Habla sobre tu rutina diaria',
            instructions: 'Describe what you do every day. You have 2 minutes to record.',
            duration: 2,
          },
        ],
      },
    ],
  },
  'dele-b1': {
    id: 'dele-b1',
    name: 'DELE B1 Mock Exam',
    language: 'Spanish',
    level: 'B1',
    description: 'Official DELE B1 exam format for intermediate level Spanish',
    totalDuration: 120,
    sections: [
      {
        name: 'Reading (Lectura)',
        skill: 'Reading',
        duration: 25,
        questions: [
          {
            id: 'r1',
            type: 'multiple_choice' as const,
            question: 'According to the text, what was the main reason for the success of the new business?\n\n"La empresa fue un éxito porque el equipo trabajó duro y se enfocó en la satisfacción del cliente."',
            options: [
              'The company had a lot of money',
              'The hard work of the team and focus on customer satisfaction',
              'They had competitors',
              'The location was perfect',
            ],
            correctAnswer: 'The hard work of the team and focus on customer satisfaction',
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
            question: 'What is the speaker\'s opinion about the topic?',
            options: [
              'Negative',
              'Positive',
              'Neutral',
              'Not mentioned',
            ],
            correctAnswer: 'Positive',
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
            type: 'essay' as const,
            question: 'Write an essay about an important person in your life (150-200 words)',
            instructions: 'Describe who they are, what makes them important, and why.',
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
            question: 'Talk about your career aspirations and plans for the future',
            instructions: 'Explain your goals and how you plan to achieve them. You have 2-3 minutes to record.',
            duration: 3,
          },
        ],
      },
    ],
  },
  'ielts-b1': {
    id: 'ielts-b1',
    name: 'IELTS Practice Exam B1',
    language: 'English',
    level: 'B1',
    description: 'IELTS-style practice exam for upper-intermediate level English',
    totalDuration: 120,
    sections: [
      {
        name: 'Reading',
        skill: 'Reading',
        duration: 30,
        questions: [
          {
            id: 'r1',
            type: 'multiple_choice' as const,
            question: 'What can be inferred from the passage about climate change impacts?',
            options: [
              'They are minimal and not concerning',
              'They are significant and require global action',
              'They only affect certain regions',
              'They are exaggerated by the media',
            ],
            correctAnswer: 'They are significant and require global action',
          },
        ],
      },
      {
        name: 'Listening',
        skill: 'Listening',
        duration: 25,
        questions: [
          {
            id: 'l1',
            type: 'multiple_choice' as const,
            question: 'What is the speaker\'s main purpose?',
            options: [
              'To entertain',
              'To inform',
              'To persuade',
              'To confuse',
            ],
            correctAnswer: 'To inform',
          },
        ],
      },
      {
        name: 'Writing',
        skill: 'Writing',
        duration: 35,
        questions: [
          {
            id: 'w1',
            type: 'essay' as const,
            question: 'Discuss the advantages and disadvantages of remote work (250-300 words)',
            instructions: 'Present both sides and give your opinion.',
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
            question: 'Describe a memorable journey you have taken',
            instructions: 'Talk about where you went, who you went with, what made it memorable.',
            duration: 2,
          },
        ],
      },
    ],
  },
  'hsk-1': {
    id: 'hsk-1',
    name: 'HSK Level 1 Mock Exam',
    language: 'Chinese',
    level: 'A1',
    description: 'HSK Level 1 (Beginner) exam format for elementary Chinese',
    totalDuration: 120,
    sections: [
      {
        name: 'Reading (阅读)',
        skill: 'Reading',
        duration: 30,
        questions: [
          {
            id: 'r1',
            type: 'multiple_choice' as const,
            question: 'Read the text and choose the correct answer:\n\n"我叫李明。我是医生。"',
            options: [
              'I am a teacher',
              'I am a doctor',
              'My name is Ming',
              'I am an engineer',
            ],
            correctAnswer: 'I am a doctor',
          },
        ],
      },
      {
        name: 'Listening (听力)',
        skill: 'Listening',
        duration: 25,
        questions: [
          {
            id: 'l1',
            type: 'multiple_choice' as const,
            question: 'Listen and choose the correct answer',
            options: [
              'Good morning',
              'Goodbye',
              'Thank you',
              'How are you',
            ],
            correctAnswer: 'Good morning',
          },
        ],
      },
      {
        name: 'Writing (写作)',
        skill: 'Writing',
        duration: 30,
        questions: [
          {
            id: 'w1',
            type: 'short_answer' as const,
            question: 'Write about your name and job (30-50 words)',
          },
        ],
      },
      {
        name: 'Speaking (口语)',
        skill: 'Speaking',
        duration: 15,
        questions: [
          {
            id: 's1',
            type: 'speaking' as const,
            question: 'Introduce yourself in Chinese',
            instructions: 'Tell your name and what you do.',
            duration: 2,
          },
        ],
      },
    ],
  },
  'jlpt-n5': {
    id: 'jlpt-n5',
    name: 'JLPT N5 Mock Exam',
    language: 'Japanese',
    level: 'A1',
    description: 'JLPT N5 (Beginner) exam format for elementary Japanese',
    totalDuration: 100,
    sections: [
      {
        name: 'Reading (読解)',
        skill: 'Reading',
        duration: 30,
        questions: [
          {
            id: 'r1',
            type: 'multiple_choice' as const,
            question: 'Read and choose the correct meaning:\n\n"私の名前は田中です。"',
            options: [
              'My name is Tanaka',
              'This is Tanaka',
              'I like Tanaka',
              'Tanaka is here',
            ],
            correctAnswer: 'My name is Tanaka',
          },
        ],
      },
      {
        name: 'Listening (聴解)',
        skill: 'Listening',
        duration: 25,
        questions: [
          {
            id: 'l1',
            type: 'multiple_choice' as const,
            question: 'Listen and answer',
            options: [
              'Hello',
              'Thank you',
              'Excuse me',
              'Good night',
            ],
            correctAnswer: 'Hello',
          },
        ],
      },
      {
        name: 'Writing (作文)',
        skill: 'Writing',
        duration: 20,
        questions: [
          {
            id: 'w1',
            type: 'short_answer' as const,
            question: 'Write about your daily routine (30-50 words)',
          },
        ],
      },
      {
        name: 'Speaking (会話)',
        skill: 'Speaking',
        duration: 15,
        questions: [
          {
            id: 's1',
            type: 'speaking' as const,
            question: 'Have a simple conversation about yourself',
            instructions: 'Introduce yourself and answer basic questions.',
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

// Pre-generate static pages for all exams
export const revalidate = 3600 // Revalidate every hour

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
