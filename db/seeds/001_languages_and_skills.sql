-- 001_languages_and_skills.sql
-- Seed data for languages and skills

-- Delete existing data (for re-seeding)
DELETE FROM skills;
DELETE FROM languages;

-- Insert Languages
INSERT INTO languages (code, name_english, name_native, status) VALUES
  ('en', 'English', 'English', 'active'),
  ('zh', 'Chinese (Simplified)', '简体中文', 'active'),
  ('es', 'Spanish', 'Español', 'active'),
  ('de', 'German', 'Deutsch', 'beta'),
  ('ja', 'Japanese', '日本語', 'beta'),
  ('ko', 'Korean', '한국어', 'planned'),
  ('th', 'Thai', 'ไทย', 'planned');

-- Insert Skills
INSERT INTO skills (name, code, description) VALUES
  ('Listening', 'listening', 'Understand spoken English, comprehension exercises'),
  ('Speaking', 'speaking', 'Verbal communication, pronunciation, fluency'),
  ('Reading', 'reading', 'Text comprehension, vocabulary, grammar'),
  ('Writing', 'writing', 'Written expression, composition, structure');

-- Insert Proficiency Levels for English
INSERT INTO proficiency_levels (language_id, level_code, level_name, level_order, description) VALUES
  ((SELECT id FROM languages WHERE code = 'en'), 'A1', 'Beginner', 1, 'Basic understanding of common phrases and elementary knowledge'),
  ((SELECT id FROM languages WHERE code = 'en'), 'A2', 'Elementary', 2, 'Ability to deal with simple everyday situations'),
  ((SELECT id FROM languages WHERE code = 'en'), 'B1', 'Intermediate', 3, 'Can understand main points and produce connected text on familiar topics'),
  ((SELECT id FROM languages WHERE code = 'en'), 'B2', 'Upper Intermediate', 4, 'Can understand complex texts and express fluently without much searching'),
  ((SELECT id FROM languages WHERE code = 'en'), 'C1', 'Advanced', 5, 'Can use language flexibly and effectively for social, academic and professional purposes'),
  ((SELECT id FROM languages WHERE code = 'en'), 'C2', 'Mastery', 6, 'Can understand virtually everything and express with near-native fluency');

-- Insert Proficiency Levels for Chinese
INSERT INTO proficiency_levels (language_id, level_code, level_name, level_order, description) VALUES
  ((SELECT id FROM languages WHERE code = 'zh'), 'A1', 'Beginner', 1, '能理解日常用语，掌握基础知识'),
  ((SELECT id FROM languages WHERE code = 'zh'), 'A2', 'Elementary', 2, '能处理简单日常情况'),
  ((SELECT id FROM languages WHERE code = 'zh'), 'B1', 'Intermediate', 3, '能理解主要内容，能用汉语进行基本交流'),
  ((SELECT id FROM languages WHERE code = 'zh'), 'B2', 'Upper Intermediate', 4, '能理解复杂文本，流利表达想法'),
  ((SELECT id FROM languages WHERE code = 'zh'), 'C1', 'Advanced', 5, '能灵活有效地运用汉语进行社交、学术和专业交流'),
  ((SELECT id FROM languages WHERE code = 'zh'), 'C2', 'Mastery', 6, '能理解几乎所有内容，表达接近母语使用者水平');

-- Insert Proficiency Levels for Spanish
INSERT INTO proficiency_levels (language_id, level_code, level_name, level_order, description) VALUES
  ((SELECT id FROM languages WHERE code = 'es'), 'A1', 'Beginner', 1, 'Comprensión de frases de uso cotidiano, conocimiento elemental'),
  ((SELECT id FROM languages WHERE code = 'es'), 'A2', 'Elementary', 2, 'Capacidad de enfrentar situaciones simples de la vida diaria'),
  ((SELECT id FROM languages WHERE code = 'es'), 'B1', 'Intermediate', 3, 'Comprensión de los puntos principales, producción de textos conectados sobre temas familiares'),
  ((SELECT id FROM languages WHERE code = 'es'), 'B2', 'Upper Intermediate', 4, 'Comprensión de textos complejos, expresión fluida sin necesidad de buscar las palabras'),
  ((SELECT id FROM languages WHERE code = 'es'), 'C1', 'Advanced', 5, 'Uso flexible y efectivo del idioma para propósitos sociales, académicos y profesionales'),
  ((SELECT id FROM languages WHERE code = 'es'), 'C2', 'Mastery', 6, 'Comprensión de prácticamente todo, expresión con fluidez casi nativa');

-- Insert Proficiency Levels for German
INSERT INTO proficiency_levels (language_id, level_code, level_name, level_order, description) VALUES
  ((SELECT id FROM languages WHERE code = 'de'), 'A1', 'Beginner', 1, 'Grundlegendes Verständnis häufig gebrauchter Sätze'),
  ((SELECT id FROM languages WHERE code = 'de'), 'A2', 'Elementary', 2, 'Fähigkeit, einfache alltägliche Situationen zu bewältigen'),
  ((SELECT id FROM languages WHERE code = 'de'), 'B1', 'Intermediate', 3, 'Verständnis der Hauptpunkte, Produktion zusammenhängender Texte über vertraute Themen'),
  ((SELECT id FROM languages WHERE code = 'de'), 'B2', 'Upper Intermediate', 4, 'Verständnis komplexer Texte, fließende Ausdrucksweise ohne längeres Suchen nach Worten'),
  ((SELECT id FROM languages WHERE code = 'de'), 'C1', 'Advanced', 5, 'Flexible und effektive Sprachverwendung für soziale, akademische und berufliche Zwecke'),
  ((SELECT id FROM languages WHERE code = 'de'), 'C2', 'Mastery', 6, 'Verständnis von praktisch allem, Ausdrucksweise mit annähernd muttersprachlicher Flüssigkeit');

-- Insert Proficiency Levels for Japanese
INSERT INTO proficiency_levels (language_id, level_code, level_name, level_order, description) VALUES
  ((SELECT id FROM languages WHERE code = 'ja'), 'A1', 'Beginner', 1, '日常的なフレーズの基本的な理解'),
  ((SELECT id FROM languages WHERE code = 'ja'), 'A2', 'Elementary', 2, '簡単な日常的な状況に対応する能力'),
  ((SELECT id FROM languages WHERE code = 'ja'), 'B1', 'Intermediate', 3, '要点の理解、身近なテーマについての話の産出'),
  ((SELECT id FROM languages WHERE code = 'ja'), 'B2', 'Upper Intermediate', 4, '複雑なテキストの理解、言葉を探す必要なく流暢に表現できる'),
  ((SELECT id FROM languages WHERE code = 'ja'), 'C1', 'Advanced', 5, '社会的、学問的、職業的目的のための柔軟で効果的な言語使用'),
  ((SELECT id FROM languages WHERE code = 'ja'), 'C2', 'Mastery', 6, 'ほぼすべてを理解でき、ネイティブスピーカーに近い流暢さで表現できる');
