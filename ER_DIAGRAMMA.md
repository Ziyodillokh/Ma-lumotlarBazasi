# ER DIAGRAMMA — Online Kurslar Platformasi

## 1. Jadvallar tavsifi

### 1.1. `students` (Talabalar)
| Maydon | Tur | Cheklov | Izoh |
|--------|-----|---------|------|
| id | SERIAL | PRIMARY KEY | Talaba ID |
| ism | VARCHAR(50) | NOT NULL | Talabaning ismi |
| familiya | VARCHAR(50) | NOT NULL | Talabaning familiyasi |
| email | VARCHAR(100) | UNIQUE, NOT NULL | Email manzil |
| parol | VARCHAR(255) | NOT NULL | Hashlangan parol |
| tugilgan_sana | DATE | | Tug'ilgan sana |
| royxatdan_otgan_sana | TIMESTAMP | DEFAULT NOW() | Ro'yxatdan o'tgan vaqt |

### 1.2. `teachers` (O'qituvchilar)
| Maydon | Tur | Cheklov | Izoh |
|--------|-----|---------|------|
| id | SERIAL | PRIMARY KEY | O'qituvchi ID |
| ism | VARCHAR(50) | NOT NULL | Ismi |
| familiya | VARCHAR(50) | NOT NULL | Familiyasi |
| email | VARCHAR(100) | UNIQUE, NOT NULL | Email |
| mutaxassislik | VARCHAR(100) | | Mutaxassisligi |
| tajriba_yillari | INTEGER | DEFAULT 0 | Tajriba yillari soni |
| bio | TEXT | | Qisqa ma'lumot |

### 1.3. `categories` (Kategoriyalar)
| Maydon | Tur | Cheklov | Izoh |
|--------|-----|---------|------|
| id | SERIAL | PRIMARY KEY | Kategoriya ID |
| nomi | VARCHAR(100) | NOT NULL UNIQUE | Kategoriya nomi |
| tavsifi | TEXT | | Qisqa tavsif |

### 1.4. `courses` (Kurslar)
| Maydon | Tur | Cheklov | Izoh |
|--------|-----|---------|------|
| id | SERIAL | PRIMARY KEY | Kurs ID |
| nomi | VARCHAR(150) | NOT NULL | Kurs nomi |
| tavsifi | TEXT | | To'liq tavsif |
| narxi | DECIMAL(10,2) | DEFAULT 0 | Narxi (so'mda) |
| teacher_id | INTEGER | FK -> teachers(id) | O'qituvchi |
| category_id | INTEGER | FK -> categories(id) | Kategoriya |
| yaratilgan_sana | TIMESTAMP | DEFAULT NOW() | Yaratilgan vaqt |
| daraja | VARCHAR(20) | DEFAULT 'boshlangich' | boshlang'ich/o'rta/yuqori |
| ortacha_baho | DECIMAL(3,2) | DEFAULT 0 | Reyting (trigger orqali) |

### 1.5. `lessons` (Darslar)
| Maydon | Tur | Cheklov | Izoh |
|--------|-----|---------|------|
| id | SERIAL | PRIMARY KEY | Dars ID |
| course_id | INTEGER | FK -> courses(id) | Tegishli kurs |
| sarlavha | VARCHAR(150) | NOT NULL | Dars sarlavhasi |
| davomiyligi | INTEGER | | Daqiqada |
| tartib_raqami | INTEGER | | Tartib raqami |

### 1.6. `enrollments` (Ro'yxatdan o'tishlar)
| Maydon | Tur | Cheklov | Izoh |
|--------|-----|---------|------|
| id | SERIAL | PRIMARY KEY | ID |
| student_id | INTEGER | FK -> students(id) | Talaba |
| course_id | INTEGER | FK -> courses(id) | Kurs |
| royxat_sanasi | TIMESTAMP | DEFAULT NOW() | Yozilgan sana |
| holati | VARCHAR(20) | DEFAULT 'active' | active/completed/cancelled |
| tugallash_foizi | DECIMAL(5,2) | DEFAULT 0 | 0-100% |

### 1.7. `reviews` (Izohlar)
| Maydon | Tur | Cheklov | Izoh |
|--------|-----|---------|------|
| id | SERIAL | PRIMARY KEY | ID |
| student_id | INTEGER | FK -> students(id) | Izoh muallifi |
| course_id | INTEGER | FK -> courses(id) | Qaysi kurs |
| baho | INTEGER | CHECK (1-5) | 1 dan 5 gacha |
| izoh | TEXT | | Matnli izoh |
| sana | TIMESTAMP | DEFAULT NOW() | Yozilgan sana |

## 2. Bog'liqliklar (Relations)

```
teachers (1) ─────< (Ko'p) courses
categories (1) ───< (Ko'p) courses
courses (1) ──────< (Ko'p) lessons
students (1) ─────< (Ko'p) enrollments >── (Ko'p) courses    [Ko'p-ko'p]
students (1) ─────< (Ko'p) reviews >───── (1) courses        [Ko'p-ko'p orqali]
```

## 3. Sxematik diagramma (ASCII)

```
                ┌──────────────┐
                │  categories  │
                │──────────────│
                │ id (PK)      │
                │ nomi         │
                └──────┬───────┘
                       │ 1
                       │
                       │ N
┌──────────────┐  ┌────┴─────┐  ┌──────────────┐
│   teachers   │  │ courses  │  │   lessons    │
│──────────────│  │──────────│  │──────────────│
│ id (PK)      │1 │ id (PK)  │1 │ id (PK)      │
│ ism, fam.    │──│ nomi     │──│ course_id FK │
│ email        │ N│ teacher  │ N│ sarlavha     │
└──────────────┘  │ category │  └──────────────┘
                  │ narxi    │
                  └────┬─────┘
                       │ 1
                       │
              ┌────────┴─────────┐
              │ N                │ N
        ┌─────┴──────┐    ┌──────┴──────┐
        │ enrollments│    │   reviews   │
        │────────────│    │─────────────│
        │ student FK │    │ student FK  │
        │ course FK  │    │ course FK   │
        │ holati     │    │ baho (1-5)  │
        │ tugallash% │    │ izoh        │
        └─────┬──────┘    └──────┬──────┘
              │ N                │ N
              │                  │
              │ 1                │ 1
        ┌─────┴──────────────────┴─────┐
        │          students            │
        │──────────────────────────────│
        │ id (PK), ism, familiya       │
        │ email (UNIQUE), parol        │
        └──────────────────────────────┘
```
