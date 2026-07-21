// Exam metadata for all available exams
export const examMetadata: Record<
  string,
  {
    id: string
    name: string
    organization: string
    language: string
    level: string
    duration: number
    description: string
    difficulty: string
  }
> = {
  'dele-a1': {
    id: 'dele-a1',
    name: 'DELE A1 Mock Exam',
    organization: 'Instituto Cervantes',
    language: 'Spanish',
    level: 'A1',
    duration: 120,
    description: 'Official DELE A1 exam format with reading, listening, writing, and speaking',
    difficulty: '⭐',
  },
  'toefl-a2': {
    id: 'toefl-a2',
    name: 'TOEFL Practice Exam A2',
    organization: 'ETS',
    language: 'English',
    level: 'A2',
    duration: 90,
    description: 'TOEFL-style practice exam for elementary level students',
    difficulty: '⭐⭐',
  },
  'dele-a2': {
    id: 'dele-a2',
    name: 'DELE A2 Mock Exam',
    organization: 'Instituto Cervantes',
    language: 'Spanish',
    level: 'A2',
    duration: 120,
    description: 'Official DELE A2 exam format for elementary level learners',
    difficulty: '⭐⭐',
  },
  'dele-b1': {
    id: 'dele-b1',
    name: 'DELE B1 Mock Exam',
    organization: 'Instituto Cervantes',
    language: 'Spanish',
    level: 'B1',
    duration: 120,
    description: 'Official DELE B1 exam format for intermediate level learners',
    difficulty: '⭐⭐⭐',
  },
  'ielts-b1': {
    id: 'ielts-b1',
    name: 'IELTS Practice Exam B1',
    organization: 'British Council',
    language: 'English',
    level: 'B1',
    duration: 120,
    description: 'IELTS-style practice exam for upper-intermediate level students',
    difficulty: '⭐⭐⭐',
  },
  'hsk-1': {
    id: 'hsk-1',
    name: 'HSK Level 1 Mock Exam',
    organization: 'Chinese Language Council',
    language: 'Chinese',
    level: 'A1',
    duration: 120,
    description: 'HSK Level 1 exam format for beginner Chinese learners',
    difficulty: '⭐',
  },
  'jlpt-n5': {
    id: 'jlpt-n5',
    name: 'JLPT N5 Mock Exam',
    organization: 'Japan Foundation',
    language: 'Japanese',
    level: 'A1',
    duration: 100,
    description: 'JLPT N5 (Beginner) exam format for elementary Japanese',
    difficulty: '⭐',
  },
  // English exams - Full range
  'english-a1': {
    id: 'english-a1',
    name: 'English A1 Beginner Exam',
    organization: 'Language Test',
    language: 'English',
    level: 'A1',
    duration: 90,
    description: 'Beginner level English proficiency assessment',
    difficulty: '⭐',
  },
  'english-b1': {
    id: 'english-b1',
    name: 'English B1 Intermediate Exam',
    organization: 'Language Test',
    language: 'English',
    level: 'B1',
    duration: 120,
    description: 'Intermediate level English proficiency assessment',
    difficulty: '⭐⭐⭐',
  },
  'english-b2': {
    id: 'english-b2',
    name: 'English B2 Upper-Intermediate Exam',
    organization: 'Language Test',
    language: 'English',
    level: 'B2',
    duration: 150,
    description: 'Upper-intermediate level English proficiency assessment',
    difficulty: '⭐⭐⭐⭐',
  },
  // Spanish exams - Full range
  'spanish-a2-alt': {
    id: 'spanish-a2-alt',
    name: 'Spanish A2 Elementary Exam Alt',
    organization: 'Instituto Cervantes',
    language: 'Spanish',
    level: 'A2',
    duration: 120,
    description: 'Alternative A2 level Spanish proficiency assessment',
    difficulty: '⭐⭐',
  },
  'spanish-b2': {
    id: 'spanish-b2',
    name: 'DELE B2 Upper-Intermediate Exam',
    organization: 'Instituto Cervantes',
    language: 'Spanish',
    level: 'B2',
    duration: 120,
    description: 'Official DELE B2 exam for upper-intermediate Spanish',
    difficulty: '⭐⭐⭐⭐',
  },
  // Chinese exams - Full range
  'hsk-2': {
    id: 'hsk-2',
    name: 'HSK Level 2 Mock Exam',
    organization: 'Chinese Language Council',
    language: 'Chinese',
    level: 'A2',
    duration: 120,
    description: 'HSK Level 2 (Elementary) Chinese proficiency exam',
    difficulty: '⭐⭐',
  },
  'hsk-3': {
    id: 'hsk-3',
    name: 'HSK Level 3 Mock Exam',
    organization: 'Chinese Language Council',
    language: 'Chinese',
    level: 'B1',
    duration: 140,
    description: 'HSK Level 3 (Intermediate) Chinese proficiency exam',
    difficulty: '⭐⭐⭐',
  },
}

export function getExamMetadata(examId: string) {
  return examMetadata[examId]
}

export function getAllExams() {
  return Object.values(examMetadata)
}

export function getExamsByLanguage(language: string) {
  return Object.values(examMetadata).filter((exam) => exam.language === language)
}

export function getExamsByLevel(level: string) {
  return Object.values(examMetadata).filter((exam) => exam.level === level)
}
