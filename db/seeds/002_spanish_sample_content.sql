-- 002_spanish_sample_content.sql
-- Sample content for Spanish (Español) language MVP

-- Get IDs for Spanish language
DO $$
DECLARE
  spanish_lang_id UUID;
  spanish_a1_id UUID;
  spanish_a2_id UUID;
  spanish_b1_id UUID;
  reading_skill_id UUID;
  listening_skill_id UUID;
  speaking_skill_id UUID;
  writing_skill_id UUID;
BEGIN
  -- Get language IDs
  SELECT id INTO spanish_lang_id FROM languages WHERE code = 'es';
  SELECT id INTO spanish_a1_id FROM proficiency_levels WHERE level_code = 'A1' AND language_id = spanish_lang_id;
  SELECT id INTO spanish_a2_id FROM proficiency_levels WHERE level_code = 'A2' AND language_id = spanish_lang_id;
  SELECT id INTO spanish_b1_id FROM proficiency_levels WHERE level_code = 'B1' AND language_id = spanish_lang_id;

  -- Get skill IDs
  SELECT id INTO reading_skill_id FROM skills WHERE code = 'reading';
  SELECT id INTO listening_skill_id FROM skills WHERE code = 'listening';
  SELECT id INTO speaking_skill_id FROM skills WHERE code = 'speaking';
  SELECT id INTO writing_skill_id FROM skills WHERE code = 'writing';

  -- Spanish A1 - Reading Unit 1
  INSERT INTO units (language_id, level_id, skill_id, unit_number, title, description, content_type, learning_objectives, estimated_duration_minutes, display_order, is_published)
  VALUES (spanish_lang_id, spanish_a1_id, reading_skill_id, 1, 'Saludos y Presentaciones', 'Learn basic greetings and how to introduce yourself in Spanish', 'lesson',
    ARRAY['Understand basic Spanish greetings', 'Learn how to introduce yourself', 'Practice saying your name and nationality'],
    45, 1, true);

  -- Spanish A1 - Listening Unit 1
  INSERT INTO units (language_id, level_id, skill_id, unit_number, title, description, content_type, learning_objectives, estimated_duration_minutes, display_order, is_published)
  VALUES (spanish_lang_id, spanish_a1_id, listening_skill_id, 1, 'Escuchando Saludos', 'Listen to common Spanish greetings and responses', 'lesson',
    ARRAY['Recognize Spanish greetings when spoken', 'Understand formal vs informal greetings', 'Respond appropriately to greetings'],
    30, 2, true);

  -- Spanish A1 - Speaking Unit 1
  INSERT INTO units (language_id, level_id, skill_id, unit_number, title, description, content_type, learning_objectives, estimated_duration_minutes, display_order, is_published)
  VALUES (spanish_lang_id, spanish_a1_id, speaking_skill_id, 1, 'Pronunciación de Saludos', 'Practice pronunciation of basic Spanish greetings', 'practice',
    ARRAY['Pronounce Spanish greetings correctly', 'Practice intonation', 'Introduce yourself clearly'],
    40, 3, true);

  -- Spanish A1 - Writing Unit 1
  INSERT INTO units (language_id, level_id, skill_id, unit_number, title, description, content_type, learning_objectives, estimated_duration_minutes, display_order, is_published)
  VALUES (spanish_lang_id, spanish_a1_id, writing_skill_id, 1, 'Escribir sobre ti', 'Write simple sentences about yourself in Spanish', 'practice',
    ARRAY['Write simple introduction sentences', 'Use basic adjectives to describe yourself', 'Practice correct spelling'],
    45, 4, true);

  -- Spanish A1 - Reading Unit 2
  INSERT INTO units (language_id, level_id, skill_id, unit_number, title, description, content_type, learning_objectives, estimated_duration_minutes, display_order, is_published)
  VALUES (spanish_lang_id, spanish_a1_id, reading_skill_id, 2, 'Números y Colores', 'Learn Spanish numbers 0-100 and basic colors', 'lesson',
    ARRAY['Count in Spanish up to 100', 'Learn color names', 'Combine numbers and colors in sentences'],
    50, 5, true);

  -- Spanish A2 - Reading Unit 1
  INSERT INTO units (language_id, level_id, skill_id, unit_number, title, description, content_type, learning_objectives, estimated_duration_minutes, display_order, is_published)
  VALUES (spanish_lang_id, spanish_a2_id, reading_skill_id, 1, 'La Familia', 'Reading about family relationships and descriptions', 'lesson',
    ARRAY['Understand family vocabulary', 'Read and comprehend family descriptions', 'Use possessive adjectives correctly'],
    50, 1, true);

  -- Spanish B1 - Reading Unit 1
  INSERT INTO units (language_id, level_id, skill_id, unit_number, title, description, content_type, learning_objectives, estimated_duration_minutes, display_order, is_published)
  VALUES (spanish_lang_id, spanish_b1_id, reading_skill_id, 1, 'Historias Cortas', 'Read and understand short stories in Spanish', 'lesson',
    ARRAY['Understand narrative texts', 'Identify main ideas and details', 'Use context to infer meaning of new words'],
    60, 1, true);

  -- Spanish A1 Unit Test
  INSERT INTO unit_tests (unit_id, language_id, level_id, test_name, description, total_points, passing_score_percent, test_type, is_published)
  VALUES (
    (SELECT id FROM units WHERE language_id = spanish_lang_id AND skill_id = reading_skill_id AND level_id = spanish_a1_id AND unit_number = 1),
    spanish_lang_id, spanish_a1_id, 'Unit 1 Test - Saludos y Presentaciones', 'Test your understanding of Spanish greetings and introductions',
    50, 70, 'unit_test', true
  );

  -- Spanish Mock Exam (DELE style)
  INSERT INTO mock_exams (language_id, level_id, exam_name, exam_type, description, total_points, duration_minutes, is_published)
  VALUES (spanish_lang_id, spanish_a1_id, 'DELE', 'DELE A1', 'Practice test based on official DELE A1 exam format', 120, 120, true);

END $$;

-- Insert sample lesson content for Spanish A1 Reading Unit 1
WITH spanish_a1_reading_u1 AS (
  SELECT id FROM units
  WHERE language_id = (SELECT id FROM languages WHERE code = 'es')
    AND level_id = (SELECT id FROM proficiency_levels WHERE level_code = 'A1' AND language_id = (SELECT id FROM languages WHERE code = 'es'))
    AND skill_id = (SELECT id FROM skills WHERE code = 'reading')
    AND unit_number = 1
)
INSERT INTO lesson_content (unit_id, content_type, title, content, sequence_order)
SELECT
  id, 'text', 'Lesson 1: Saludos Básicos',
  jsonb_build_object(
    'title', 'Basic Spanish Greetings',
    'sections', jsonb_build_array(
      jsonb_build_object(
        'heading', 'Formal Greetings',
        'content', 'Buenos días (Good morning), Buenos tardes (Good afternoon), Buenas noches (Good evening/night)',
        'examples', jsonb_build_array(
          'Buenos días, ¿cómo está usted?',
          'Buenas tardes, señora'
        )
      ),
      jsonb_build_object(
        'heading', 'Informal Greetings',
        'content', 'Hola (Hello), ¿Qué tal? (How are you?), ¿Cómo estás? (How are you - informal)',
        'examples', jsonb_build_array(
          'Hola, ¿qué tal?',
          '¿Cómo estás?'
        )
      )
    )
  ),
  1
FROM spanish_a1_reading_u1;

-- Insert sample lesson content - Pronunciation
WITH spanish_a1_reading_u1 AS (
  SELECT id FROM units
  WHERE language_id = (SELECT id FROM languages WHERE code = 'es')
    AND level_id = (SELECT id FROM proficiency_levels WHERE level_code = 'A1' AND language_id = (SELECT id FROM languages WHERE code = 'es'))
    AND skill_id = (SELECT id FROM skills WHERE code = 'reading')
    AND unit_number = 1
)
INSERT INTO lesson_content (unit_id, content_type, title, content, sequence_order)
SELECT
  id, 'text', 'Lesson 2: Pronunciación',
  jsonb_build_object(
    'title', 'Spanish Pronunciation Guide',
    'vowels', jsonb_build_object(
      'a', 'ah (like in "father")',
      'e', 'eh (like in "bed")',
      'i', 'ee (like in "see")',
      'o', 'oh (like in "go")',
      'u', 'oo (like in "moon")'
    ),
    'consonants', jsonb_build_object(
      'j', 'like "h" in "hello"',
      'h', 'silent',
      'r', 'rolled r (advanced)',
      'll', 'like "y" in "yes"',
      'z', 'like "th" in "think" (Spain)'
    )
  ),
  2
FROM spanish_a1_reading_u1;

-- Insert sample test questions for Spanish A1 Unit Test
WITH unit_test_id AS (
  SELECT ut.id FROM unit_tests ut
  JOIN units u ON ut.unit_id = u.id
  JOIN languages l ON u.language_id = l.id
  WHERE l.code = 'es'
    AND u.skill_id = (SELECT id FROM skills WHERE code = 'reading')
    AND u.level_id = (SELECT id FROM proficiency_levels WHERE level_code = 'A1' AND language_id = l.id)
    AND u.unit_number = 1
)
INSERT INTO test_questions (unit_test_id, skill_id, question_type, question_text, options, correct_answer, points_value, sequence_order)
SELECT
  unit_test_id.id,
  (SELECT id FROM skills WHERE code = 'reading'),
  'multiple_choice',
  '¿Cuál es el saludo formal para la mañana?',
  jsonb_build_object(
    'a', 'Hola',
    'b', 'Buenos días',
    'c', 'Buenas noches',
    'd', '¿Qué tal?'
  ),
  jsonb_build_object('correct', 'b'),
  10,
  1
FROM unit_test_id;

-- Insert more test questions
WITH unit_test_id AS (
  SELECT ut.id FROM unit_tests ut
  JOIN units u ON ut.unit_id = u.id
  JOIN languages l ON u.language_id = l.id
  WHERE l.code = 'es'
    AND u.skill_id = (SELECT id FROM skills WHERE code = 'reading')
    AND u.level_id = (SELECT id FROM proficiency_levels WHERE level_code = 'A1' AND language_id = l.id)
    AND u.unit_number = 1
)
INSERT INTO test_questions (unit_test_id, skill_id, question_type, question_text, options, correct_answer, points_value, sequence_order)
SELECT
  unit_test_id.id,
  (SELECT id FROM skills WHERE code = 'reading'),
  'multiple_choice',
  '¿Cómo preguntas "¿Cómo estás?" de manera informal?',
  jsonb_build_object(
    'a', '¿Cómo está usted?',
    'b', '¿Qué tal?',
    'c', '¿Cómo está?',
    'd', 'Buenos días'
  ),
  jsonb_build_object('correct', 'b'),
  10,
  2
FROM unit_test_id;
