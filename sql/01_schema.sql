-- =====================================================
-- ONLINE KURSLAR PLATFORMASI — PostgreSQL Sxema
-- =====================================================

-- Eski jadvallarni o'chirish (agar mavjud bo'lsa)
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS enrollments CASCADE;
DROP TABLE IF EXISTS lessons CASCADE;
DROP TABLE IF EXISTS courses CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS teachers CASCADE;
DROP TABLE IF EXISTS students CASCADE;

-- 1. STUDENTS — Talabalar jadvali
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    ism VARCHAR(50) NOT NULL,
    familiya VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    parol VARCHAR(255) NOT NULL,
    tugilgan_sana DATE,
    royxatdan_otgan_sana TIMESTAMP DEFAULT NOW()
);

-- 2. TEACHERS — O'qituvchilar jadvali
CREATE TABLE teachers (
    id SERIAL PRIMARY KEY,
    ism VARCHAR(50) NOT NULL,
    familiya VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mutaxassislik VARCHAR(100),
    tajriba_yillari INTEGER DEFAULT 0,
    bio TEXT
);

-- 3. CATEGORIES — Kurs kategoriyalari
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    nomi VARCHAR(100) NOT NULL UNIQUE,
    tavsifi TEXT
);

-- 4. COURSES — Kurslar jadvali
CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    nomi VARCHAR(150) NOT NULL,
    tavsifi TEXT,
    narxi DECIMAL(10, 2) DEFAULT 0,
    teacher_id INTEGER REFERENCES teachers(id) ON DELETE SET NULL,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    yaratilgan_sana TIMESTAMP DEFAULT NOW(),
    daraja VARCHAR(20) DEFAULT 'boshlangich',
    ortacha_baho DECIMAL(3, 2) DEFAULT 0
);

-- 5. LESSONS — Darslar jadvali
CREATE TABLE lessons (
    id SERIAL PRIMARY KEY,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    sarlavha VARCHAR(150) NOT NULL,
    davomiyligi INTEGER,
    tartib_raqami INTEGER
);

-- 6. ENROLLMENTS — Ro'yxatdan o'tishlar
CREATE TABLE enrollments (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    royxat_sanasi TIMESTAMP DEFAULT NOW(),
    holati VARCHAR(20) DEFAULT 'active',
    tugallash_foizi DECIMAL(5, 2) DEFAULT 0,
    UNIQUE(student_id, course_id)
);

-- 7. REVIEWS — Izohlar va baholar
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    baho INTEGER CHECK (baho BETWEEN 1 AND 5),
    izoh TEXT,
    sana TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- INDEKSLAR (Ishlash tezligini oshirish uchun)
-- =====================================================
CREATE INDEX idx_courses_teacher ON courses(teacher_id);
CREATE INDEX idx_courses_category ON courses(category_id);
CREATE INDEX idx_enrollments_student ON enrollments(student_id, course_id);
CREATE INDEX idx_reviews_course ON reviews(course_id);
CREATE INDEX idx_lessons_course ON lessons(course_id);
