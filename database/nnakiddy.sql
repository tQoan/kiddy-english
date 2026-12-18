-- NnaKiddy - Pre-IELTS / IELTS for Kids (6-12)
-- Database schema (PostgreSQL)
-- Run: psql -f nnakiddy.sql

CREATE TABLE students (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    avatar          VARCHAR(255),
    stars           INT NOT NULL DEFAULT 0,
    streak_days     INT NOT NULL DEFAULT 0,
    last_login_date DATE,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE lessons (
    id              SERIAL PRIMARY KEY,
    island_key      VARCHAR(30) NOT NULL, -- vocab, listening, reading, writing, game
    title           VARCHAR(150) NOT NULL,
    description     TEXT,
    level           VARCHAR(20) NOT NULL DEFAULT 'starter', -- starter, mover, flyer
    sort_order      INT NOT NULL, -- island/map order (1..5)
    is_locked_default BOOLEAN NOT NULL DEFAULT TRUE,
    star_reward     INT NOT NULL DEFAULT 10
);

CREATE TABLE questions (
    id              SERIAL PRIMARY KEY,
    lesson_id       INT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    type            VARCHAR(20) NOT NULL, -- mcq, fill, truefalse, image_choice
    prompt          TEXT NOT NULL,
    options         TEXT, -- JSON array for choices, e.g. ["apple","banana","cat"]
    correct_answer  TEXT NOT NULL,
    explanation     TEXT, -- kid-friendly explanation shown after answer
    audio_url       VARCHAR(255),
    image_url       VARCHAR(255),
    sort_order      INT NOT NULL DEFAULT 1
);

CREATE TABLE progress (
    id              SERIAL PRIMARY KEY,
    student_id      INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    lesson_id       INT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    status          VARCHAR(20) NOT NULL DEFAULT 'locked', -- locked, active, completed
    stars_earned    INT NOT NULL DEFAULT 0,
    score           INT, -- percent 0-100
    completed_at    TIMESTAMP,
    UNIQUE (student_id, lesson_id)
);

CREATE TABLE writing_submissions (
    id              SERIAL PRIMARY KEY,
    student_id      INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    lesson_id       INT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    prompt          TEXT NOT NULL,
    content         TEXT NOT NULL,
    word_count      INT NOT NULL DEFAULT 0,
    score           INT, -- 0-100 basic auto score
    feedback        TEXT,
    submitted_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vocabularies (
    id              SERIAL PRIMARY KEY,
    lesson_id       INT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    word            VARCHAR(80) NOT NULL,
    meaning_vi      VARCHAR(150) NOT NULL,
    example_en      TEXT,
    image_url       VARCHAR(255),
    audio_text      VARCHAR(80) -- text for Web Speech API
);

-- Seed: 5 islands in adventure order
INSERT INTO lessons (island_key, title, description, level, sort_order, is_locked_default, star_reward) VALUES
('vocab',     'Đảo Từ Vựng',   'Học từ mới qua hình ảnh và flashcard vui nhộn.', 'starter', 1, FALSE, 10),
('listening', 'Đảo Nghe Hiểu', 'Lắng nghe và chọn đáp án đúng cùng Kiddy Bunny.', 'starter', 2, FALSE, 10),
('reading',   'Đảo Đọc Truyện','Đọc truyện ngắn và trả lời câu hỏi thú vị.',     'mover',   3, TRUE,  15),
('writing',   'Đảo Chấm Viết', 'Viết câu tiếng Anh và nhận điểm ngay lập tức.',  'mover',   4, TRUE,  15),
('game',      'Vùng Đất Game', 'Chơi mini-game để ôn từ và luyện phản xạ.',      'flyer',   5, TRUE,  20);

-- Sample vocabularies for Island 1
INSERT INTO vocabularies (lesson_id, word, meaning_vi, example_en, audio_text) VALUES
(1, 'apple',  'quả táo',    'I eat an apple.',  'apple'),
(1, 'book',   'quyển sách', 'This is my book.', 'book'),
(1, 'cat',    'con mèo',    'The cat is cute.', 'cat'),
(1, 'star',   'ngôi sao',   'I see a star.',    'star'),
(1, 'school', 'trường học', 'I go to school.',  'school');

-- Sample questions for Island 2 (Listening)
INSERT INTO questions (lesson_id, type, prompt, options, correct_answer, explanation, sort_order) VALUES
(2, 'image_choice', 'Listen and choose: Which one is "apple"?', '["apple","banana","orange","grape"]', 'apple', 'Apple means "quả táo". Great job!', 1),
(2, 'fill',         'Listen and type the missing word: "I ___ a book."', NULL, 'have', 'We say "I have a book." (Tôi có một quyển sách).', 2),
(2, 'truefalse',    'Listen: "The cat is under the table." True or False?', '["True","False"]', 'True', 'Under means "ở dưới". The cat is under the table.', 3);

-- Sample student
INSERT INTO students (name, avatar, stars, streak_days, last_login_date) VALUES
('Minh An', 'bunny-1', 120, 3, CURRENT_DATE);

-- Sample progress for the sample student
INSERT INTO progress (student_id, lesson_id, status, stars_earned, score, completed_at) VALUES
(1, 1, 'completed', 30, 100, CURRENT_TIMESTAMP),
(1, 2, 'active',     0,  NULL, NULL),
(1, 3, 'locked',     0,  NULL, NULL),
(1, 4, 'locked',     0,  NULL, NULL),
(1, 5, 'locked',     0,  NULL, NULL);
