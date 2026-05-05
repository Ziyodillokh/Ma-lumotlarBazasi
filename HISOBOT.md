# HISOBOT — Online Kurslar Platformasi

## 1. KIRISH

Bugungi raqamli davrda ta'lim sohasi tubdan o'zgarib bormoqda. Pandemiya oqibatlari va internetning keng tarqalishi online ta'limni avvalgidan ham muhim qildi. **Online Kurslar Platformasi** — bu talabalar va o'qituvchilarni bir joyga to'plovchi web platforma bo'lib, undan foydalangan holda har qanday joyda va vaqtda yangi bilim olish imkoniyati taqdim etiladi.

**Loyihaning maqsadi:** PostgreSQL ma'lumotlar bazasi, Node.js (NestJS) backend va Next.js frontend yordamida to'liq ishlaydigan online ta'lim platformasi yaratish.

**Dolzarbligi:**
- O'zbekistonda online ta'limga talab tobora ortib bormoqda
- Mahalliy o'qituvchilarning bilimlarini keng auditoriyaga yetkazish
- Talabalar uchun moslashuvchan o'qish jadvali

## 2. TIZIM TAHLILI

### 2.1. Funksional talablar
- Talabalar ro'yxatdan o'ta olishlari kerak
- O'qituvchilar kurs yaratishi mumkin
- Talabalar kurslarga yozilishlari mumkin
- Har bir kurs ostida darslar bo'lishi kerak
- Talabalar kurslarga izoh va baho qoldirishi mumkin
- Kurslar kategoriyalarga ajratilishi kerak
- Tugallash foizi avtomatik hisoblanishi
- Kursning o'rtacha bahosi avtomatik yangilanishi (TRIGGER)

### 2.2. Foydalanuvchilar
1. **Talaba** — kurslarni ko'radi, ro'yxatdan o'tadi, izoh qoldiradi
2. **O'qituvchi** — kurs yaratadi, darslarni qo'shadi, statistikani kuzatadi
3. **Administrator** — barcha jadvallarni boshqaradi

### 2.3. Texnologiyalar
| Qism | Texnologiya |
|------|-------------|
| Ma'lumotlar bazasi | PostgreSQL 14+ |
| Backend | Node.js + NestJS + TypeORM |
| Frontend | Next.js 14 (App Router) + React + TypeScript |
| Stillar | Tailwind CSS |
| API | REST |

## 3. ER DIAGRAMMA TAVSIFI

Loyihada **7 ta asosiy jadval** mavjud:

1. **students** — talabalar haqida ma'lumot (ism, familiya, email, parol, tug'ilgan sana)
2. **teachers** — o'qituvchilar (ism, familiya, mutaxassislik, tajriba)
3. **categories** — kurs kategoriyalari (Web, Mobile, Data Science va h.k.)
4. **courses** — kurslar (nomi, narxi, daraja, o'qituvchi va kategoriya bilan bog'langan)
5. **lessons** — har bir kursning darslari
6. **enrollments** — talabaning kursga ro'yxatdan o'tishi (ko'p-ko'p bog'lanish)
7. **reviews** — kurslarga qoldirilgan izoh va baholar

### Bog'liqliklar:
- Bitta o'qituvchi — bir nechta kurs (1-N)
- Bitta kategoriya — bir nechta kurs (1-N)
- Bitta kurs — bir nechta dars (1-N)
- Talabalar va kurslar orasida ko'p-ko'p (M-N) bog'lanish `enrollments` orqali amalga oshadi
- `reviews` jadvali ham talaba va kurslarni bog'laydi

## 4. SQL SO'ROVLAR IZOHI

Loyihada **15 ta SELECT so'rov** ishlab chiqildi. Ulardan asosiylari:

| # | So'rov | Maqsadi |
|---|--------|---------|
| 1 | JOIN bilan kurslar | Frontend bosh sahifasida ko'rsatish uchun |
| 2 | TOP 5 mashhur kurs | Eng ko'p talabalari bor kurslar reytingi |
| 3 | O'qituvchi kurslari soni | Statistika uchun |
| 4 | HAVING bilan reyting filteri | Yuqori sifatli kurslarni topish |
| 8 | UNION bilan MAX/MIN | Eng qimmat va arzon kurslar |
| 9 | Subquery — talaba kurslari | Talaba profilida ishlatiladi |
| 12 | UNION (talabalar+o'qituvchilar emaillari) | Email rassilka uchun |
| 13 | LEFT JOIN bo'sh kurslar | Marketing — qaysi kurslarga reklama kerak |
| 15 | Ichma-ich subquery | Eng faol o'qituvchini topish |

**INDEX** lar `teacher_id`, `course_id`, `student_id` ustunlariga o'rnatilgan — JOIN va WHERE so'rovlari tezroq bajariladi.

**VIEW** lar:
- `active_enrollments` — faol talaba ro'yxatlari
- `course_statistics` — har bir kursning to'liq statistikasi

**TRIGGER** — `reviews` jadvaliga yangi izoh qo'shilganda yoki o'chirilganda `courses.ortacha_baho` avtomatik yangilanadi. Bu ma'lumotlarni doimo dolzarb saqlaydi.

**FUNCTION** — `get_student_courses(p_student_id)` — talabaning barcha kurslarini va tugallash foizini qaytaradi.

## 5. BACKEND ARXITEKTURASI

NestJS modulli arxitekturaga asoslangan. Har bir asosiy obyekt o'z modulida joylashgan:

```
src/
├── app.module.ts          (asosiy modul, TypeORM ulanishi)
├── main.ts                (CORS, ValidationPipe)
├── students/              (talabalar)
├── teachers/              (o'qituvchilar)
├── courses/               (kurslar)
├── categories/            (kategoriyalar)
├── lessons/               (darslar)
├── enrollments/           (yozilishlar)
└── reviews/               (izohlar)
```

Har bir modulda 4 qism mavjud:
- **Entity** — TypeORM dekoratorlari bilan jadval modeli
- **DTO** — kiruvchi ma'lumotlarni validatsiya qilish (`class-validator`)
- **Service** — biznes logika (CRUD operatsiyalar)
- **Controller** — REST API endpointlari

**API endpointlari:**
- `GET /api/courses` — barcha kurslar
- `GET /api/courses/:id` — bitta kurs
- `POST /api/courses` — yangi kurs
- `PUT /api/courses/:id` — yangilash
- `DELETE /api/courses/:id` — o'chirish
- `GET /api/students` , `POST /api/students` — talabalar
- `GET /api/teachers`, `POST /api/teachers` — o'qituvchilar
- `GET /api/enrollments`, `POST /api/enrollments`, `PUT /api/enrollments/:id`, `DELETE /api/enrollments/:id`
- `GET /api/courses/:id/reviews`, `POST /api/reviews`

CORS faqat `http://localhost:3000` dan ruxsat etilgan. Validatsiya `ValidationPipe` orqali avtomatik amalga oshadi.

## 6. FRONTEND TAVSIFI

Next.js 14 ning **App Router** arxitekturasi ishlatilgan. Stillar uchun **Tailwind CSS**.

### Sahifalar:

| URL | Tavsifi |
|-----|---------|
| `/` | Bosh sahifa — statistika va top-4 kurs |
| `/courses` | Barcha kurslar + kategoriya filteri |
| `/courses/[id]` | Bitta kurs sahifasi (darslar, izohlar, yozilish formasi) |
| `/students` | Talabalar jadvali |
| `/teachers` | O'qituvchilar kartochkalari |

### Komponentlar:
- `Navbar.tsx` — yuqori navigatsiya
- `CourseCard.tsx` — kurs kartochkasi (rang gradient bilan)
- `EnrollButton.tsx` — kursga yozilish formasi (client-side)
- `ReviewForm.tsx` — izoh qoldirish formasi (yulduzcha bahosi)

### `lib/api.ts`
Backend ga so'rov yuborish uchun barcha funksiyalarni o'z ichiga oladi. `NEXT_PUBLIC_API_URL` env o'zgaruvchisi orqali sozlanadi.

## 7. XULOSA

Mazkur loyiha doirasida:
- PostgreSQL bazasida 7 ta jadval va ular orasidagi to'liq bog'liqliklar yaratildi
- 15 ta murakkab SELECT so'rovlar, indexlar, viewlar, trigger va PL/pgSQL funksiyalari yozildi
- NestJS asosida modulli backend qurildi (TypeORM bilan)
- Next.js 14 (App Router) bilan responsive frontend ishlab chiqildi
- Tailwind CSS yordamida zamonaviy dizayn

**Kelajak rejalari:**
- JWT autentifikatsiya qo'shish
- To'lov tizimini integratsiyalash (Click, Payme)
- Video xosting (Cloudinary, Vimeo)
- Real-time chat o'qituvchi va talaba orasida
- Admin panel
- Sertifikat berish funksiyasi

Loyiha to'liq ishlaydigan, kengaytirish mumkin bo'lgan va zamonaviy texnologiyalardan foydalangan holda qurilgan.
