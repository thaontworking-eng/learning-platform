-- 001_init_schema.sql
-- Initialize core database schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  full_name VARCHAR(255),
  phone VARCHAR(20),
  auth_provider VARCHAR(50) DEFAULT 'email',
  auth_provider_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Subscription Plans
CREATE TABLE IF NOT EXISTS subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  price_cents INTEGER NOT NULL,
  duration_days INTEGER NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  features JSONB DEFAULT '[]',
  stripe_product_id VARCHAR(255),
  stripe_price_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Subscriptions
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_type VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  stripe_subscription_id VARCHAR(255),
  auto_renew BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_status ON subscriptions(status);

-- Languages
CREATE TABLE IF NOT EXISTS languages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(10) UNIQUE NOT NULL,
  name_english VARCHAR(100) NOT NULL,
  name_native VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_languages_code ON languages(code);

-- Proficiency Levels
CREATE TABLE IF NOT EXISTS proficiency_levels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  language_id UUID NOT NULL REFERENCES languages(id) ON DELETE CASCADE,
  level_code VARCHAR(10) NOT NULL,
  level_name VARCHAR(100) NOT NULL,
  level_order INTEGER NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(language_id, level_code)
);

CREATE INDEX IF NOT EXISTS idx_proficiency_levels_language ON proficiency_levels(language_id);

-- Skills
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) UNIQUE NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Units (Learning modules)
CREATE TABLE IF NOT EXISTS units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  language_id UUID NOT NULL REFERENCES languages(id),
  level_id UUID NOT NULL REFERENCES proficiency_levels(id),
  skill_id UUID NOT NULL REFERENCES skills(id),
  unit_number INTEGER NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  content_type VARCHAR(50) DEFAULT 'lesson',
  learning_objectives TEXT[],
  estimated_duration_minutes INTEGER,
  display_order INTEGER,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(language_id, level_id, skill_id, unit_number)
);

CREATE INDEX IF NOT EXISTS idx_units_language_level ON units(language_id, level_id, skill_id);

-- Lesson Content
CREATE TABLE IF NOT EXISTS lesson_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id UUID NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  content_type VARCHAR(50) NOT NULL,
  title VARCHAR(255),
  content JSONB,
  sequence_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_lesson_content_unit_id ON lesson_content(unit_id);

-- Exercises
CREATE TABLE IF NOT EXISTS exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id UUID NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  exercise_type VARCHAR(50) NOT NULL,
  question_text TEXT NOT NULL,
  instructions TEXT,
  expected_answer_hints JSONB,
  difficulty_level VARCHAR(20),
  points_value INTEGER DEFAULT 10,
  sequence_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Unit Tests
CREATE TABLE IF NOT EXISTS unit_tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id UUID REFERENCES units(id),
  language_id UUID NOT NULL REFERENCES languages(id),
  level_id UUID NOT NULL REFERENCES proficiency_levels(id),
  test_name VARCHAR(255) NOT NULL,
  description TEXT,
  total_points INTEGER NOT NULL,
  passing_score_percent INTEGER DEFAULT 70,
  test_type VARCHAR(50) DEFAULT 'unit_test',
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Test Questions
CREATE TABLE IF NOT EXISTS test_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_test_id UUID NOT NULL REFERENCES unit_tests(id) ON DELETE CASCADE,
  skill_id UUID NOT NULL REFERENCES skills(id),
  question_type VARCHAR(50) NOT NULL,
  question_text TEXT NOT NULL,
  question_audio_url VARCHAR(500),
  options JSONB,
  correct_answer JSONB,
  rubric JSONB,
  points_value INTEGER DEFAULT 10,
  sequence_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_test_questions_unit_test ON test_questions(unit_test_id);

-- Mock Exams
CREATE TABLE IF NOT EXISTS mock_exams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  language_id UUID NOT NULL REFERENCES languages(id),
  level_id UUID NOT NULL REFERENCES proficiency_levels(id),
  exam_name VARCHAR(255) NOT NULL,
  exam_type VARCHAR(100),
  description TEXT,
  total_points INTEGER NOT NULL,
  duration_minutes INTEGER,
  test_sections JSONB,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Mock Exam Questions
CREATE TABLE IF NOT EXISTS mock_exam_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mock_exam_id UUID NOT NULL REFERENCES mock_exams(id) ON DELETE CASCADE,
  skill_id UUID NOT NULL REFERENCES skills(id),
  section_name VARCHAR(100),
  question_type VARCHAR(50),
  question_text TEXT NOT NULL,
  question_audio_url VARCHAR(500),
  options JSONB,
  correct_answer JSONB,
  rubric JSONB,
  points_value INTEGER DEFAULT 10,
  sequence_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Scoring Rubrics
CREATE TABLE IF NOT EXISTS scoring_rubrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  skill_id UUID REFERENCES skills(id),
  rubric_type VARCHAR(50),
  criteria JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Progress
CREATE TABLE IF NOT EXISTS user_unit_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  unit_id UUID NOT NULL REFERENCES units(id),
  status VARCHAR(50) DEFAULT 'not_started',
  lessons_completed INTEGER DEFAULT 0,
  total_lessons INTEGER,
  last_accessed_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, unit_id)
);

CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_unit_progress(user_id);

-- Assessment Attempts
CREATE TABLE IF NOT EXISTS assessment_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  assessment_id UUID,
  assessment_type VARCHAR(50),
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP,
  status VARCHAR(50) DEFAULT 'in_progress',
  time_spent_seconds INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_assessment_attempts_user_id ON assessment_attempts(user_id);

-- Assessment Responses
CREATE TABLE IF NOT EXISTS assessment_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES assessment_attempts(id) ON DELETE CASCADE,
  question_id UUID,
  response_type VARCHAR(50),
  response_data JSONB,
  audio_transcript TEXT,
  submitted_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_assessment_responses_attempt_id ON assessment_responses(attempt_id);

-- Assessment Scores
CREATE TABLE IF NOT EXISTS assessment_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES assessment_attempts(id) ON DELETE CASCADE,
  question_id UUID,
  raw_score INTEGER,
  max_score INTEGER,
  score_breakdown JSONB,
  ai_assessment JSONB,
  human_assessment JSONB,
  grading_status VARCHAR(50) DEFAULT 'auto_graded',
  graded_by UUID REFERENCES users(id),
  graded_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_assessment_scores_attempt_id ON assessment_scores(attempt_id);

-- Assessment Summary
CREATE TABLE IF NOT EXISTS assessment_summary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES assessment_attempts(id) ON DELETE CASCADE,
  total_points INTEGER,
  max_points INTEGER,
  percent_score INTEGER,
  listening_score JSONB,
  speaking_score JSONB,
  reading_score JSONB,
  writing_score JSONB,
  pass_fail VARCHAR(20),
  feedback TEXT,
  recommendations TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Speaking Review Queue
CREATE TABLE IF NOT EXISTS speaking_review_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_response_id UUID REFERENCES assessment_responses(id),
  attempt_id UUID NOT NULL REFERENCES assessment_attempts(id),
  user_id UUID NOT NULL REFERENCES users(id),
  question_id UUID,
  audio_url VARCHAR(500),
  ai_score JSONB,
  status VARCHAR(50) DEFAULT 'pending',
  assigned_to UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_speaking_queue_status ON speaking_review_queue(status);

-- Email Logs
CREATE TABLE IF NOT EXISTS email_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  email_type VARCHAR(50),
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'sent',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Content Versions (for audit trail)
CREATE TABLE IF NOT EXISTS content_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id UUID,
  content_type VARCHAR(50),
  version_number INTEGER,
  changes JSONB,
  changed_by UUID REFERENCES users(id),
  change_reason VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
