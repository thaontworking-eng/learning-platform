-- 003_subscription_plans.sql
-- Subscription plans seed data

DELETE FROM subscription_plans;

-- Free Trial Plan
INSERT INTO subscription_plans (name, price_cents, duration_days, currency, features)
VALUES (
  'Free Trial',
  0,
  30,
  'USD',
  jsonb_build_array(
    'All languages',
    'All proficiency levels',
    'All 4 skills (Listening, Speaking, Reading, Writing)',
    'AI-powered assessment',
    'Detailed feedback and scoring',
    'Mock exams',
    'Access to lessons and units'
  )
);

-- Monthly Plan - $5
INSERT INTO subscription_plans (name, price_cents, duration_days, currency, features)
VALUES (
  'Monthly',
  500,
  30,
  'USD',
  jsonb_build_array(
    'All languages',
    'All proficiency levels',
    'All 4 skills (Listening, Speaking, Reading, Writing)',
    'AI-powered assessment',
    'Detailed feedback and scoring',
    'Mock exams',
    'Access to lessons and units',
    'Unlimited practice',
    'Email support'
  )
);

-- Quarterly Plan - $12 (saves $3)
INSERT INTO subscription_plans (name, price_cents, duration_days, currency, features)
VALUES (
  'Quarterly',
  1200,
  90,
  'USD',
  jsonb_build_array(
    'All languages',
    'All proficiency levels',
    'All 4 skills (Listening, Speaking, Reading, Writing)',
    'AI-powered assessment',
    'Detailed feedback and scoring',
    'Mock exams',
    'Access to lessons and units',
    'Unlimited practice',
    'Priority email support',
    'Save 20%'
  )
);

-- Semi-Annual Plan - $20 (saves $10)
INSERT INTO subscription_plans (name, price_cents, duration_days, currency, features)
VALUES (
  'Semi-Annual',
  2000,
  180,
  'USD',
  jsonb_build_array(
    'All languages',
    'All proficiency levels',
    'All 4 skills (Listening, Speaking, Reading, Writing)',
    'AI-powered assessment',
    'Detailed feedback and scoring',
    'Mock exams',
    'Access to lessons and units',
    'Unlimited practice',
    'Priority email support',
    'Save 33%',
    'Progress analytics'
  )
);

-- Annual Plan - $35 (saves $25)
INSERT INTO subscription_plans (name, price_cents, duration_days, currency, features)
VALUES (
  'Annual',
  3500,
  365,
  'USD',
  jsonb_build_array(
    'All languages',
    'All proficiency levels',
    'All 4 skills (Listening, Speaking, Reading, Writing)',
    'AI-powered assessment',
    'Detailed feedback and scoring',
    'Mock exams',
    'Access to lessons and units',
    'Unlimited practice',
    'Priority email support',
    'Save 42%',
    'Progress analytics',
    'Personalized study plan',
    'Lifetime access to premium content'
  )
);
