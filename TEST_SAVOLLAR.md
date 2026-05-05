# 5 TA TEST SAVOL

## SAVOL 1
**PostgreSQL da SERIAL ma'lumot turi nima vazifasini bajaradi?**

A) Matn satrlarini saqlaydi
B) ✅ **Avtomatik o'sib boruvchi (auto-increment) butun son ustun yaratadi**
C) Sana va vaqtni saqlaydi
D) JSON ma'lumotlarni saqlaydi

**To'g'ri javob: B**

---

## SAVOL 2
**Quyidagi SQL so'rov nima qaytaradi?**
```sql
SELECT c.nomi, AVG(r.baho) AS ortacha
FROM courses c
LEFT JOIN reviews r ON c.id = r.course_id
GROUP BY c.nomi
HAVING AVG(r.baho) > 4;
```

A) Barcha kurslar va ularning baholari
B) ✅ **O'rtacha bahosi 4 dan yuqori bo'lgan kurslarning nomi va o'rtacha bahosi**
C) Faqat 4 dan yuqori baho qo'ygan talabalar
D) Eng yuqori bahoga ega bitta kurs

**To'g'ri javob: B**

---

## SAVOL 3
**NestJS da `@Entity()` dekoratori qaysi vazifani bajaradi?**

A) HTTP route ni belgilaydi
B) Modulni eksport qiladi
C) ✅ **TypeORM ga klassni ma'lumotlar bazasi jadvali sifatida ishlatishni bildiradi**
D) Servicega bog'lanish hosil qiladi

**To'g'ri javob: C**

---

## SAVOL 4
**Talabalar va kurslar orasidagi `enrollments` jadvali qanday bog'liqlik turini amalga oshiradi?**

A) 1-1 (one-to-one)
B) 1-ko'p (one-to-many)
C) ✅ **Ko'p-ko'p (many-to-many)**
D) Bog'liqlik yo'q

**To'g'ri javob: C** — chunki bitta talaba bir nechta kursga yozilishi mumkin va bitta kursda bir nechta talaba bo'lishi mumkin. `enrollments` — bog'lovchi (junction) jadval.

---

## SAVOL 5
**Quyidagi qaysi SQL elementi yangi izoh qo'shilganda kursning o'rtacha bahosini avtomatik yangilash uchun ishlatiladi?**

A) VIEW
B) INDEX
C) ✅ **TRIGGER**
D) SEQUENCE

**To'g'ri javob: C** — TRIGGER (`AFTER INSERT/UPDATE/DELETE`) jadvalda biror amal sodir bo'lganda avtomatik bajariladigan funksiyani ishga tushiradi. Bizning loyihada `trg_update_course_rating` aynan shu vazifani bajaradi.
