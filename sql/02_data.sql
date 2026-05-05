-- =====================================================
-- TEST MA'LUMOTLARI (INSERT)
-- =====================================================

-- TEACHERS
INSERT INTO teachers (ism, familiya, email, mutaxassislik, tajriba_yillari, bio) VALUES
('Akmal', 'Karimov', 'akmal.karimov@edu.uz', 'Web Development', 8, 'Frontend va backend mutaxassisi'),
('Dilshod', 'Rahimov', 'dilshod.rahimov@edu.uz', 'Data Science', 6, 'Python va ML bo''yicha tajribali'),
('Nigora', 'Yusupova', 'nigora.yusupova@edu.uz', 'Mobile Development', 5, 'iOS va Android dasturchi'),
('Sherzod', 'Toshmatov', 'sherzod.toshmatov@edu.uz', 'DevOps', 10, 'Docker, Kubernetes ekspert'),
('Madina', 'Olimova', 'madina.olimova@edu.uz', 'UI/UX Design', 4, 'Figma va Adobe XD ustasi'),
('Bobur', 'Sodiqov', 'bobur.sodiqov@edu.uz', 'Cybersecurity', 7, 'Etik xaker va xavfsizlik mutaxassisi'),
('Zarina', 'Hamidova', 'zarina.hamidova@edu.uz', 'Database', 9, 'PostgreSQL va Oracle DBA'),
('Otabek', 'Nurmatov', 'otabek.nurmatov@edu.uz', 'Game Development', 5, 'Unity va Unreal Engine'),
('Lola', 'Musayeva', 'lola.musayeva@edu.uz', 'AI/ML', 6, 'TensorFlow va PyTorch'),
('Jasur', 'Ergashev', 'jasur.ergashev@edu.uz', 'Cloud Computing', 8, 'AWS va Azure ekspert');

-- CATEGORIES
INSERT INTO categories (nomi, tavsifi) VALUES
('Web Dasturlash', 'HTML, CSS, JavaScript, React, Node.js'),
('Mobile Dasturlash', 'iOS, Android, Flutter, React Native'),
('Data Science', 'Python, R, SQL, Machine Learning'),
('DevOps', 'Docker, Kubernetes, CI/CD'),
('Dizayn', 'UI/UX, Figma, Adobe Creative'),
('Kiberxavfsizlik', 'Etik xaking, tarmoq xavfsizligi'),
('Ma''lumotlar bazasi', 'SQL, NoSQL, PostgreSQL, MongoDB'),
('O''yin Dasturlash', 'Unity, Unreal, 3D modellash'),
('Sun''iy Intellekt', 'Neural networks, Deep Learning'),
('Bulutli Texnologiyalar', 'AWS, Azure, GCP');

-- STUDENTS
INSERT INTO students (ism, familiya, email, parol, tugilgan_sana) VALUES
('Aziz', 'Akbarov', 'aziz@mail.uz', 'hash_parol_123', '2002-03-15'),
('Malika', 'Salimova', 'malika@mail.uz', 'hash_parol_456', '2001-07-22'),
('Bekzod', 'Yo''ldoshev', 'bekzod@mail.uz', 'hash_parol_789', '2003-11-10'),
('Sevara', 'Kamilova', 'sevara@mail.uz', 'hash_parol_111', '2000-05-30'),
('Davron', 'Rasulov', 'davron@mail.uz', 'hash_parol_222', '2002-09-18'),
('Nilufar', 'Ahmedova', 'nilufar@mail.uz', 'hash_parol_333', '2001-12-05'),
('Sardor', 'Mahmudov', 'sardor@mail.uz', 'hash_parol_444', '2003-04-25'),
('Gulnoza', 'Tursunova', 'gulnoza@mail.uz', 'hash_parol_555', '2002-08-14'),
('Javohir', 'Ismoilov', 'javohir@mail.uz', 'hash_parol_666', '2000-01-20'),
('Dildora', 'Qosimova', 'dildora@mail.uz', 'hash_parol_777', '2001-06-08'),
('Rustam', 'Aliyev', 'rustam@mail.uz', 'hash_parol_888', '2003-02-12'),
('Maftuna', 'Karimova', 'maftuna@mail.uz', 'hash_parol_999', '2002-10-03');

-- COURSES
INSERT INTO courses (nomi, tavsifi, narxi, teacher_id, category_id, daraja) VALUES
('React.js to''liq kurs', 'Zamonaviy React framework, hooks, Redux', 450000, 1, 1, 'orta'),
('Node.js Backend', 'REST API, Express, MongoDB', 500000, 1, 1, 'orta'),
('Python Data Science', 'Pandas, NumPy, ma''lumotlar tahlili', 600000, 2, 3, 'yuqori'),
('Flutter Mobile', 'Dart tilida kross-platforma ilovalar', 550000, 3, 2, 'orta'),
('Docker va Kubernetes', 'DevOps amaliyoti, konteynerlar', 700000, 4, 4, 'yuqori'),
('Figma UI/UX dizayn', 'Foydalanuvchi interfeysini loyihalash', 350000, 5, 5, 'boshlangich'),
('Etik Xaking', 'Kali Linux, penetratsion testlash', 800000, 6, 6, 'yuqori'),
('PostgreSQL DBA', 'Ma''lumotlar bazasi boshqaruvi', 650000, 7, 7, 'yuqori'),
('Unity 3D O''yin', '3D o''yinlar yaratish', 500000, 8, 8, 'orta'),
('TensorFlow ML', 'Neural networks bilan ishlash', 750000, 9, 9, 'yuqori'),
('AWS Cloud Practitioner', 'Bulutli xizmatlar asoslari', 600000, 10, 10, 'boshlangich'),
('JavaScript asoslari', 'Boshlovchilar uchun JS', 200000, 1, 1, 'boshlangich');

-- LESSONS
INSERT INTO lessons (course_id, sarlavha, davomiyligi, tartib_raqami) VALUES
(1, 'React kirish va JSX', 45, 1),
(1, 'Komponentlar va Props', 60, 2),
(1, 'State va Hooks', 75, 3),
(1, 'Router va Navigatsiya', 50, 4),
(2, 'Express asoslari', 55, 1),
(2, 'MongoDB ulash', 65, 2),
(3, 'Pandas DataFrame', 70, 1),
(3, 'NumPy massivlar', 60, 2),
(4, 'Dart tili asoslari', 50, 1),
(4, 'Widget tizimi', 65, 2),
(5, 'Docker konteynerlari', 80, 1),
(6, 'Figma interfeysi', 40, 1),
(8, 'PostgreSQL o''rnatish', 35, 1),
(8, 'SQL so''rovlar', 70, 2);

-- ENROLLMENTS
INSERT INTO enrollments (student_id, course_id, holati, tugallash_foizi) VALUES
(1, 1, 'active', 65),
(1, 3, 'active', 30),
(2, 1, 'completed', 100),
(2, 4, 'active', 85),
(3, 2, 'active', 45),
(3, 5, 'active', 20),
(4, 6, 'completed', 100),
(5, 7, 'active', 50),
(6, 8, 'active', 90),
(7, 9, 'cancelled', 15),
(8, 10, 'active', 60),
(9, 1, 'active', 75),
(10, 11, 'completed', 100),
(11, 2, 'active', 40),
(12, 3, 'active', 25),
(1, 12, 'completed', 100),
(2, 12, 'active', 95);

-- REVIEWS
INSERT INTO reviews (student_id, course_id, baho, izoh) VALUES
(2, 1, 5, 'Ajoyib kurs! O''qituvchi tushunarli tushuntiradi'),
(1, 1, 4, 'Yaxshi, lekin yana misollar kerak edi'),
(9, 1, 5, 'Tavsiya qilaman'),
(2, 4, 5, 'Flutter haqida ko''p narsa o''rgandim'),
(4, 6, 5, 'Dizayn bo''yicha eng yaxshi kurs'),
(6, 8, 4, 'PostgreSQL chuqur o''rganildi'),
(3, 2, 4, 'Backend qiziqarli'),
(10, 11, 5, 'AWS bo''yicha mukammal kurs'),
(1, 12, 5, 'JS asoslari yaxshi yoritilgan'),
(2, 12, 4, 'Boshlovchilar uchun ideal'),
(5, 7, 3, 'Murakkab, ko''proq amaliyot kerak'),
(8, 10, 5, 'TensorFlow bo''yicha eng yaxshi resurs');
