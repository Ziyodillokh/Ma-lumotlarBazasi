# Online Kurslar Platformasi

Ma'lumotlar bazasi fani bo'yicha to'liq loyiha (PostgreSQL + NestJS + Next.js).

## Loyiha tarkibi

```
slide/
├── ER_DIAGRAMMA.md       — ER diagramma tavsifi
├── HISOBOT.md            — To'liq hisobot (o'zbek tilida)
├── TEST_SAVOLLAR.md      — 5 ta test savol
├── sql/
│   ├── 01_schema.sql     — CREATE TABLE va INDEX
│   ├── 02_data.sql       — Test ma'lumotlari (INSERT)
│   ├── 03_queries.sql    — 15 ta SELECT so'rov
│   └── 04_views_triggers_functions.sql
├── backend/              — NestJS backend
└── frontend/             — Next.js frontend
```

## Ishga tushirish

### 1. PostgreSQL bazasini yarating
```sql
CREATE DATABASE online_courses;
```

So'ngra navbat bo'yicha ishga tushiring:
```bash
psql -U postgres -d online_courses -f sql/01_schema.sql
psql -U postgres -d online_courses -f sql/02_data.sql
psql -U postgres -d online_courses -f sql/04_views_triggers_functions.sql
```

### 2. Backend (port 3001)
```bash
cd backend
cp .env.example .env       # .env faylini yarating
# .env ichida DB_TYPE va DB_PASSWORD ni moslang
npm install
npm run start:dev
```
API: http://localhost:3001/api

> **Demo rejimi:** PostgreSQL hali sozlanmagan bo'lsa, `.env` faylida `DB_TYPE=sqlite` qo'ying — server kerak bo'lmaydi va test ma'lumotlari avtomatik yuklanadi.

### 3. Frontend (port 3000)
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Sayt: http://localhost:3000

## Texnologiyalar

- **PostgreSQL** — ma'lumotlar bazasi
- **NestJS + TypeORM** — backend
- **Next.js 14 (App Router) + React + TypeScript** — frontend
- **Tailwind CSS** — stillar

## API endpoints

| Method | URL | Tavsifi |
|--------|-----|---------|
| GET | /api/courses | Barcha kurslar |
| GET | /api/courses/:id | Bitta kurs |
| POST | /api/courses | Yangi kurs |
| PUT | /api/courses/:id | Yangilash |
| DELETE | /api/courses/:id | O'chirish |
| GET | /api/courses/:id/reviews | Kurs izohlari |
| GET | /api/students | Talabalar |
| POST | /api/students | Yangi talaba |
| GET | /api/teachers | O'qituvchilar |
| POST | /api/teachers | Yangi o'qituvchi |
| GET | /api/enrollments | Ro'yxatlar |
| POST | /api/enrollments | Kursga yozilish |
| PUT | /api/enrollments/:id | Foiz yangilash |
| DELETE | /api/enrollments/:id | Kursdan chiqish |
| POST | /api/reviews | Yangi izoh |
| GET | /api/categories | Kategoriyalar |
