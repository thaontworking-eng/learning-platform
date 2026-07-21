// User Types
export interface User {
  id: string
  email: string
  fullName: string
  phone?: string
  authProvider: 'email' | 'google' | 'github'
  createdAt: Date
  updatedAt: Date
}

export interface AuthToken {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

// Subscription Types
export type SubscriptionPlan = 'free_trial' | 'monthly_5' | 'quarterly_12' | 'semi_annual_20' | 'annual_35'
export type SubscriptionStatus = 'active' | 'canceled' | 'expired' | 'past_due'

export interface Subscription {
  id: string
  userId: string
  planType: SubscriptionPlan
  status: SubscriptionStatus
  startDate: Date
  endDate: Date
  stripeSubscriptionId?: string
  autoRenew: boolean
  createdAt: Date
  updatedAt: Date
}

export interface SubscriptionPlanDetail {
  id: string
  name: string
  priceCents: number
  durationDays: number
  currency: string
  features: string[]
}

// Learning Content Types
export type LanguageCode = 'en' | 'zh' | 'ja' | 'es' | 'de' | 'ko' | 'th'
export type ProficiencyLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
export type Skill = 'listening' | 'speaking' | 'reading' | 'writing'

export interface Language {
  id: string
  code: LanguageCode
  nameEnglish: string
  nameNative: string
  status: 'active' | 'beta' | 'planned'
  createdAt: Date
}

export interface ProficiencyLevelDetail {
  id: string
  languageId: string
  levelCode: ProficiencyLevel
  levelName: string
  levelOrder: number
  description: string
  createdAt: Date
}

export interface Unit {
  id: string
  languageId: string
  levelId: string
  skillId: string
  unitNumber: number
  title: string
  description: string
  contentType: 'lesson' | 'practice' | 'mixed'
  learningObjectives: string[]
  estimatedDurationMinutes: number
  displayOrder: number
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}

// Assessment Types
export type AssessmentType = 'unit_test' | 'mock_exam'
export type ResponseType = 'text' | 'audio' | 'multiple_choice'
export type GradingStatus = 'auto_graded' | 'needs_human_review' | 'human_graded'

export interface AssessmentAttempt {
  id: string
  userId: string
  assessmentId: string
  assessmentType: AssessmentType
  startTime: Date
  endTime?: Date
  status: 'in_progress' | 'submitted' | 'graded'
  timeSpentSeconds?: number
  createdAt: Date
  updatedAt: Date
}

export interface AssessmentResponse {
  id: string
  attemptId: string
  questionId: string
  responseType: ResponseType
  responseData: Record<string, any>
  audioTranscript?: string
  submittedAt: Date
  createdAt: Date
}

export interface AssessmentScore {
  id: string
  attemptId: string
  questionId: string
  rawScore: number
  maxScore: number
  scoreBreakdown: ScoringCriteria[]
  aiAssessment?: Record<string, any>
  humanAssessment?: Record<string, any>
  gradingStatus: GradingStatus
  gradedBy?: string
  gradedAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ScoringCriteria {
  name: string
  score: number
  maxScore: number
  feedback: string
  strengths?: string[]
  improvements?: string[]
}

export interface AssessmentSummary {
  id: string
  attemptId: string
  totalPoints: number
  maxPoints: number
  percentScore: number
  listeningScore?: SkillScore
  speakingScore?: SkillScore
  readingScore?: SkillScore
  writingScore?: SkillScore
  passFail: 'pass' | 'fail'
  feedback: string
  recommendations: string[]
  createdAt: Date
}

export interface SkillScore {
  raw: number
  max: number
  percent: number
  band?: number
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// Form Types
export interface LoginFormData {
  email: string
  password: string
}

export interface SignupFormData {
  email: string
  password: string
  confirmPassword: string
  fullName: string
}

export interface ProfileFormData {
  fullName: string
  phone?: string
}
