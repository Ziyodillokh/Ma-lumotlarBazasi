-- =====================================================
-- 15 TA SELECT SO'ROV (PostgreSQL)
-- =====================================================

-- 1. Barcha kurslarni o'qituvchi va kategoriya bilan ko'rsatish
SELECT
    c.id,
    c.nomi AS kurs_nomi,
    c.narxi,
    t.ism || ' ' || t.familiya AS oqituvchi,
    cat.nomi AS kategoriya
FROM courses c
LEFT JOIN teachers t ON c.teacher_id = t.id
LEFT JOIN categories cat ON c.category_id = cat.id
ORDER BY c.id;

-- 2. Eng ko'p talaba ro'yxatdan o'tgan top 5 kurs
SELECT
    c.nomi AS kurs_nomi,
    COUNT(e.id) AS talabalar_soni
FROM courses c
LEFT JOIN enrollments e ON c.id = e.course_id
GROUP BY c.id, c.nomi
ORDER BY talabalar_soni DESC
LIMIT 5;

-- 3. Har bir o'qituvchining kurslar soni
SELECT
    t.ism || ' ' || t.familiya AS oqituvchi,
    COUNT(c.id) AS kurslar_soni
FROM teachers t
LEFT JOIN courses c ON t.id = c.teacher_id
GROUP BY t.id, t.ism, t.familiya
ORDER BY kurslar_soni DESC;

-- 4. O'rtacha bahosi 4 dan yuqori kurslar
SELECT
    c.nomi AS kurs_nomi,
    ROUND(AVG(r.baho), 2) AS ortacha_baho,
    COUNT(r.id) AS izohlar_soni
FROM courses c
INNER JOIN reviews r ON c.id = r.course_id
GROUP BY c.id, c.nomi
HAVING AVG(r.baho) > 4
ORDER BY ortacha_baho DESC;

-- 5. "Web Dasturlash" kategoriyasidan kurslar
SELECT
    c.nomi,
    c.narxi,
    c.daraja
FROM courses c
INNER JOIN categories cat ON c.category_id = cat.id
WHERE cat.nomi = 'Web Dasturlash';

-- 6. ID si 1 bo'lgan kursga ro'yxatdan o'tgan talabalar
SELECT
    s.ism,
    s.familiya,
    s.email,
    e.tugallash_foizi,
    e.holati
FROM students s
INNER JOIN enrollments e ON s.id = e.student_id
WHERE e.course_id = 1;

-- 7. Hali tugallanmagan ro'yxatdan o'tishlar
SELECT
    s.ism || ' ' || s.familiya AS talaba,
    c.nomi AS kurs_nomi,
    e.tugallash_foizi,
    e.holati
FROM enrollments e
INNER JOIN students s ON e.student_id = s.id
INNER JOIN courses c ON e.course_id = c.id
WHERE e.holati != 'completed';

-- 8. Eng qimmat va eng arzon kurs
SELECT
    'Eng qimmat' AS turi,
    nomi,
    narxi
FROM courses
WHERE narxi = (SELECT MAX(narxi) FROM courses)
UNION
SELECT
    'Eng arzon' AS turi,
    nomi,
    narxi
FROM courses
WHERE narxi = (SELECT MIN(narxi) FROM courses);

-- 9. ID si 1 bo'lgan talabaning barcha kurslari (subquery)
SELECT
    nomi,
    narxi,
    daraja
FROM courses
WHERE id IN (
    SELECT course_id
    FROM enrollments
    WHERE student_id = 1
);

-- 10. So'nggi 30 kunda ro'yxatdan o'tgan talabalar
SELECT
    ism,
    familiya,
    email,
    royxatdan_otgan_sana
FROM students
WHERE royxatdan_otgan_sana >= NOW() - INTERVAL '30 days'
ORDER BY royxatdan_otgan_sana DESC;

-- 11. Har bir kursning o'rtacha bahosi
SELECT
    c.nomi,
    COALESCE(ROUND(AVG(r.baho), 2), 0) AS ortacha_baho,
    COUNT(r.id) AS izohlar_soni
FROM courses c
LEFT JOIN reviews r ON c.id = r.course_id
GROUP BY c.id, c.nomi
ORDER BY ortacha_baho DESC;

-- 12. UNION — talabalar va o'qituvchilar emaillari
SELECT email, 'talaba' AS roli FROM students
UNION
SELECT email, 'oqituvchi' AS roli FROM teachers
ORDER BY roli, email;

-- 13. LEFT JOIN — hech kim yozilmagan kurslar
SELECT
    c.id,
    c.nomi,
    c.narxi
FROM courses c
LEFT JOIN enrollments e ON c.id = e.course_id
WHERE e.id IS NULL;

-- 14. Tugallash foizi 80% dan yuqori talabalar
SELECT
    s.ism || ' ' || s.familiya AS talaba,
    c.nomi AS kurs_nomi,
    e.tugallash_foizi
FROM enrollments e
INNER JOIN students s ON e.student_id = s.id
INNER JOIN courses c ON e.course_id = c.id
WHERE e.tugallash_foizi > 80
ORDER BY e.tugallash_foizi DESC;

-- 15. Murakkab subquery — eng faol o'qituvchi (talabalari ko'p)
SELECT
    t.ism || ' ' || t.familiya AS oqituvchi,
    t.mutaxassislik,
    (
        SELECT COUNT(DISTINCT e.student_id)
        FROM enrollments e
        INNER JOIN courses c ON e.course_id = c.id
        WHERE c.teacher_id = t.id
    ) AS jami_talabalar
FROM teachers t
ORDER BY jami_talabalar DESC
LIMIT 5;
