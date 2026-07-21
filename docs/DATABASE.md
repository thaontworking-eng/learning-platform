# Database Schema & Design

## Overview
PostgreSQL relational database with carefully designed schema to support:
- Multi-language learning content
- User progress tracking
- AI + human-hybrid assessment
- Subscription management
- Audit logging

## Core Tables

### 1. Users & Authentication
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  full_name VARCHAR(255),
  phone VARCHAR(20),
  auth_provider VARCHAR(50), -- 'email', 'google', 'github'
  auth_provider_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Subscriptions
```sql
CREATE TABLE subscription_plans (
  id UUID PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price_cents INTEGER NOT NULL, -- $5 = 500 cents
  duration_days INTEGER NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  features JSONB, -- Array of feature strings
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  plan_type VARCHAR(50),
  status VARCHAR(50), -- 'active', 'canceled', 'expired', 'past_due'
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  stripe_subscription_id VARCHAR(255),
  auto_renew BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Languages & Proficiency Levels
```sql
CREATE TABLE languages (
  id UUID PRIMARY KEY,
  code VARCHAR(10) UNIQUE NOT NULL, -- 'en', 'zh', 'es', 'de', 'ja', 'ko', 'th'
  name_english VARCHAR(100) NOT NULL,
  name_native VARCHAR(100) NOT NULL,
  status VARCHAR(20), -- 'active', 'beta', 'planned'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE proficiency_levels (
  id UUID PRIMARY KEY,
  language_id UUID REFERENCES languages(id),
  level_code VARCHAR(10), -- 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'
  level_name VARCHAR(100),
  level_order INTEGER, -- For sorting
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Skills
```sql
CREATE TABLE skills (
  id UUID PRIMARY KEY,
  name VARCHAR(50), -- 'listening', 'speaking', 'reading', 'writing'
  code VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Learning Units & Content
```sql
CREATE TABLE units (
  id UUID PRIMARY KEY,
  language_id UUID REFERENCES languages(id),
  level_id UUID REFERENCES proficiency_levels(id),
  skill_id UUID REFERENCES skills(id),
  unit_number INTEGER NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  content_type VARCHAR(50), -- 'lesson', 'practice', 'mixed'
  learning_objectives TEXT[],
  estimated_duration_minutes INTEGER,
  display_order INTEGER,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(language_id, level_id, skill_id, unit_number)
);

CREATE TABLE lesson_content (
  id UUID PRIMARY KEY,
  unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
  content_type VARCHAR(50), -- 'text', 'audio', 'video', 'image'
  title VARCHAR(255),
  content JSONB, -- Flexible structure
  sequence_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE exercises (
  id UUID PRIMARY KEY,
  unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
  exercise_type VARCHAR(50), -- 'multiple_choice', 'short_answer', 'speaking', 'writing'
  question_text TEXT NOT NULL,
  instructions TEXT,
  expected_answer_hints JSONB,
  difficulty_level VARCHAR(20),
  points_value INTEGER DEFAULT 10,
  sequence_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 6. Unit Tests
```sql
CREATE TABLE unit_tests (
  id UUID PRIMARY KEY,
  unit_id UUID REFERENCES units(id),
  language_id UUID REFERENCES languages(id),
  level_id UUID REFERENCES proficiency_levels(id),
  test_name VARCHAR(255) NOT NULL,
  description TEXT,
  total_points INTEGER NOT NULL,
  passing_score_percent INTEGER DEFAULT 70,
  test_type VARCHAR(50),
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE test_questions (
  id UUID PRIMARY KEY,
  unit_test_id UUID REFERENCES unit_tests(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id),
  question_type VARCHAR(50), -- 'multiple_choice', 'listening', 'speaking', 'writing'
  question_text TEXT NOT NULL,
  question_audio_url VARCHAR(500),
  options JSONB, -- {a: "option1", b: "option2", ...}
  correct_answer JSONB,
  rubric JSONB, -- For speaking/writing
  points_value INTEGER DEFAULT 10,
  sequence_order INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 7. Mock Exams
```sql
CREATE TABLE mock_exams (
  id UUID PRIMARY KEY,
  language_id UUID REFERENCES languages(id),
  level_id UUID REFERENCES proficiency_levels(id),
  exam_name VARCHAR(255), -- 'IELTS', 'TOEFL', 'HSK'
  exam_type VARCHAR(100), -- 'IELTS Academic', 'TOEFL iBT'
  description TEXT,
  total_points INTEGER NOT NULL,
  duration_minutes INTEGER,
  test_sections JSONB, -- {sections: [{name: "Reading", points: 40}, ...]}
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE mock_exam_questions (
  id UUID PRIMARY KEY,
  mock_exam_id UUID REFERENCES mock_exams(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id),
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
```

### 8. Scoring & Rubrics
```sql
CREATE TABLE scoring_rubrics (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  skill_id UUID REFERENCES skills(id),
  rubric_type VARCHAR(50), -- 'speaking', 'writing'
  criteria JSONB, -- {criteria: [{name: "Fluency", max_points: 5, ...}, ...]}
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 9. User Progress
```sql
CREATE TABLE user_unit_progress (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  unit_id UUID REFERENCES units(id),
  status VARCHAR(50), -- 'not_started', 'in_progress', 'completed'
  lessons_completed INTEGER DEFAULT 0,
  total_lessons INTEGER,
  last_accessed_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, unit_id)
);
```

### 10. Assessments & Responses
```sql
CREATE TABLE assessment_attempts (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  assessment_id UUID,
  assessment_type VARCHAR(50), -- 'unit_test', 'mock_exam'
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP,
  status VARCHAR(50),
  time_spent_seconds INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE assessment_responses (
  id UUID PRIMARY KEY,
  attempt_id UUID REFERENCES assessment_attempts(id) ON DELETE CASCADE,
  question_id UUID,
  response_type VARCHAR(50),
  response_data JSONB, -- {text: "...", audio_url: "...", selected_option: "..."}
  audio_transcript TEXT,
  submitted_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE assessment_scores (
  id UUID PRIMARY KEY,
  attempt_id UUID REFERENCES assessment_attempts(id) ON DELETE CASCADE,
  question_id UUID,
  raw_score INTEGER,
  max_score INTEGER,
  score_breakdown JSONB, -- [{criteria: "Fluency", score: 4, max: 5, feedback: "..."}, ...]
  ai_assessment JSONB,
  human_assessment JSONB,
  grading_status VARCHAR(50),
  graded_by UUID REFERENCES users(id),
  graded_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE assessment_summary (
  id UUID PRIMARY KEY,
  attempt_id UUID REFERENCES assessment_attempts(id) ON DELETE CASCADE,
  total_points INTEGER,
  max_points INTEGER,
  percent_score INTEGER,
  listening_score JSONB, -- {raw: 30, max: 40, percent: 75}
  speaking_score JSONB,
  reading_score JSONB,
  writing_score JSONB,
  pass_fail VARCHAR(20),
  feedback TEXT,
  recommendations TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 11. Speaking Review Queue
```sql
CREATE TABLE speaking_review_queue (
  id UUID PRIMARY KEY,
  assessment_response_id UUID REFERENCES assessment_responses(id),
  attempt_id UUID REFERENCES assessment_attempts(id),
  user_id UUID REFERENCES users(id),
  question_id UUID,
  audio_url VARCHAR(500),
  ai_score JSONB,
  status VARCHAR(50), -- 'pending', 'in_review', 'completed'
  assigned_to UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 12. Email Logs
```sql
CREATE TABLE email_logs (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  email_type VARCHAR(50), -- 'welcome', 'assessment_ready', 'subscription_renewal'
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50), -- 'sent', 'failed', 'bounced'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Indexing Strategy

```sql
-- User lookups
CREATE INDEX idx_users_email ON users(email);

-- Subscription queries
CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_end_date ON subscriptions(end_date);

-- Content navigation
CREATE INDEX idx_units_language_level ON units(language_id, level_id, skill_id);
CREATE INDEX idx_lesson_content_unit_id ON lesson_content(unit_id);

-- Assessment queries
CREATE INDEX idx_assessment_attempts_user_id ON assessment_attempts(user_id);
CREATE INDEX idx_assessment_attempts_status ON assessment_attempts(status);
CREATE INDEX idx_assessment_responses_attempt_id ON assessment_responses(attempt_id);
CREATE INDEX idx_assessment_scores_attempt_id ON assessment_scores(attempt_id);

-- Progress tracking
CREATE INDEX idx_user_progress_user_id ON user_unit_progress(user_id);
CREATE INDEX idx_user_progress_status ON user_unit_progress(status);

-- Speaking review queue
CREATE INDEX idx_speaking_queue_status ON speaking_review_queue(status);
CREATE INDEX idx_speaking_queue_assigned_to ON speaking_review_queue(assigned_to);
```

## Migration Strategy

Migrations will be organized as:
- `001_init_schema.sql` - Core tables
- `002_add_content_tables.sql` - Units, exercises, lessons
- `003_add_assessment_tables.sql` - Tests, exams, scoring
- `004_add_subscriptions.sql` - Payment and subscription management

Each migration is idempotent and can be run multiple times safely.

## Sample Data

Seed files:
- `languages.sql` - 7 languages with codes
- `proficiency_levels.sql` - A1-C2 levels for each language
- `skills.sql` - 4 skills
- `scoring_rubrics.sql` - IELTS-style rubrics

## Performance Optimization

1. **Connection Pooling**: Use PgBouncer for optimal connections
2. **Read Replicas**: For reporting queries
3. **Caching**: Redis for frequently accessed data
4. **Full-Text Search**: PostgreSQL FTS for searching lessons
5. **Partitioning**: Consider partitioning assessment_responses by date if >10M rows

## Backup Strategy

- Daily automated backups (AWS RDS)
- Monthly full backups exported to S3
- Transaction logs enabled for point-in-time recovery
- Test restore procedures monthly

---

**Next Step**: Create and run migrations to set up the database.
