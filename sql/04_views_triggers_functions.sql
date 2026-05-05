-- =====================================================
-- VIEWS — Ko'rinishlar
-- =====================================================

-- VIEW 1: Faol ro'yxatdan o'tishlar
CREATE OR REPLACE VIEW active_enrollments AS
SELECT
    e.id,
    s.ism || ' ' || s.familiya AS talaba,
    s.email AS talaba_email,
    c.nomi AS kurs_nomi,
    e.tugallash_foizi,
    e.royxat_sanasi
FROM enrollments e
INNER JOIN students s ON e.student_id = s.id
INNER JOIN courses c ON e.course_id = c.id
WHERE e.holati = 'active';

-- VIEW 2: Kurs statistikasi
CREATE OR REPLACE VIEW course_statistics AS
SELECT
    c.id AS course_id,
    c.nomi AS kurs_nomi,
    t.ism || ' ' || t.familiya AS oqituvchi,
    COUNT(DISTINCT e.student_id) AS talabalar_soni,
    COALESCE(ROUND(AVG(r.baho), 2), 0) AS ortacha_baho,
    COUNT(DISTINCT r.id) AS izohlar_soni,
    c.narxi
FROM courses c
LEFT JOIN teachers t ON c.teacher_id = t.id
LEFT JOIN enrollments e ON c.id = e.course_id
LEFT JOIN reviews r ON c.id = r.course_id
GROUP BY c.id, c.nomi, t.ism, t.familiya, c.narxi;

-- =====================================================
-- TRIGGER — Reviews qo'shilganda/o'chirilganda
-- courses.ortacha_baho ni avtomatik yangilash
-- =====================================================

CREATE OR REPLACE FUNCTION update_course_rating()
RETURNS TRIGGER AS $$
DECLARE
    target_course_id INTEGER;
BEGIN
    -- INSERT yoki UPDATE bo'lsa NEW dan, DELETE bo'lsa OLD dan course_id olinadi
    IF (TG_OP = 'DELETE') THEN
        target_course_id := OLD.course_id;
    ELSE
        target_course_id := NEW.course_id;
    END IF;

    -- O'rtacha bahoni hisoblab, courses jadvalini yangilash
    UPDATE courses
    SET ortacha_baho = COALESCE(
        (SELECT ROUND(AVG(baho)::numeric, 2)
         FROM reviews
         WHERE course_id = target_course_id),
        0
    )
    WHERE id = target_course_id;

    IF (TG_OP = 'DELETE') THEN
        RETURN OLD;
    ELSE
        RETURN NEW;
    END IF;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_update_course_rating ON reviews;

CREATE TRIGGER trg_update_course_rating
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_course_rating();

-- =====================================================
-- FUNCTION — Talabaning kurslari va tugallash foizi
-- =====================================================

CREATE OR REPLACE FUNCTION get_student_courses(p_student_id INTEGER)
RETURNS TABLE (
    course_id INTEGER,
    kurs_nomi VARCHAR,
    oqituvchi TEXT,
    tugallash_foizi DECIMAL,
    holati VARCHAR
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        c.id AS course_id,
        c.nomi AS kurs_nomi,
        (t.ism || ' ' || t.familiya)::TEXT AS oqituvchi,
        e.tugallash_foizi,
        e.holati
    FROM enrollments e
    INNER JOIN courses c ON e.course_id = c.id
    LEFT JOIN teachers t ON c.teacher_id = t.id
    WHERE e.student_id = p_student_id
    ORDER BY e.royxat_sanasi DESC;
END;
$$ LANGUAGE plpgsql;

-- Foydalanish misoli:
-- SELECT * FROM get_student_courses(1);

-- =====================================================
-- Qo'shimcha FUNCTION — Kursning umumiy daromadi
-- =====================================================

CREATE OR REPLACE FUNCTION get_course_revenue(p_course_id INTEGER)
RETURNS DECIMAL AS $$
DECLARE
    total_revenue DECIMAL;
BEGIN
    SELECT COALESCE(COUNT(e.id) * c.narxi, 0)
    INTO total_revenue
    FROM courses c
    LEFT JOIN enrollments e ON c.id = e.course_id
    WHERE c.id = p_course_id
    GROUP BY c.id, c.narxi;

    RETURN COALESCE(total_revenue, 0);
END;
$$ LANGUAGE plpgsql;

-- Foydalanish: SELECT get_course_revenue(1);
