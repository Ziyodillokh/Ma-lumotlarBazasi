import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Student } from '../students/student.entity';
import { Teacher } from '../teachers/teacher.entity';
import { Category } from '../categories/category.entity';
import { Course } from '../courses/course.entity';
import { Lesson } from '../lessons/lesson.entity';
import { Enrollment } from '../enrollments/enrollment.entity';
import { Review } from '../reviews/review.entity';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger('Seed');

  constructor(
    @InjectRepository(Student) private studentsRepo: Repository<Student>,
    @InjectRepository(Teacher) private teachersRepo: Repository<Teacher>,
    @InjectRepository(Category) private categoriesRepo: Repository<Category>,
    @InjectRepository(Course) private coursesRepo: Repository<Course>,
    @InjectRepository(Lesson) private lessonsRepo: Repository<Lesson>,
    @InjectRepository(Enrollment) private enrollmentsRepo: Repository<Enrollment>,
    @InjectRepository(Review) private reviewsRepo: Repository<Review>,
  ) {}

  async onApplicationBootstrap() {
    // Faqat sqlite rejimda va jadvallar bo'sh bo'lsa seed qilamiz
    if (process.env.DB_TYPE !== 'sqlite') return;

    const teacherCount = await this.teachersRepo.count();
    if (teacherCount > 0) {
      this.logger.log("Ma'lumotlar mavjud — seeding o'tkazib yuborildi");
      return;
    }

    this.logger.log("Boshlang'ich ma'lumotlar yuklanmoqda...");

    // TEACHERS
    const teachers = await this.teachersRepo.save([
      { ism: 'Akmal', familiya: 'Karimov', email: 'akmal.karimov@edu.uz', mutaxassislik: 'Web Development', tajriba_yillari: 8, bio: 'Frontend va backend mutaxassisi' },
      { ism: 'Dilshod', familiya: 'Rahimov', email: 'dilshod.rahimov@edu.uz', mutaxassislik: 'Data Science', tajriba_yillari: 6, bio: 'Python va ML bo\'yicha tajribali' },
      { ism: 'Nigora', familiya: 'Yusupova', email: 'nigora.yusupova@edu.uz', mutaxassislik: 'Mobile Development', tajriba_yillari: 5, bio: 'iOS va Android dasturchi' },
      { ism: 'Sherzod', familiya: 'Toshmatov', email: 'sherzod.toshmatov@edu.uz', mutaxassislik: 'DevOps', tajriba_yillari: 10, bio: 'Docker, Kubernetes ekspert' },
      { ism: 'Madina', familiya: 'Olimova', email: 'madina.olimova@edu.uz', mutaxassislik: 'UI/UX Design', tajriba_yillari: 4, bio: 'Figma va Adobe XD ustasi' },
      { ism: 'Bobur', familiya: 'Sodiqov', email: 'bobur.sodiqov@edu.uz', mutaxassislik: 'Cybersecurity', tajriba_yillari: 7, bio: 'Etik xaker va xavfsizlik mutaxassisi' },
      { ism: 'Zarina', familiya: 'Hamidova', email: 'zarina.hamidova@edu.uz', mutaxassislik: 'Database', tajriba_yillari: 9, bio: 'PostgreSQL va Oracle DBA' },
      { ism: 'Otabek', familiya: 'Nurmatov', email: 'otabek.nurmatov@edu.uz', mutaxassislik: 'Game Development', tajriba_yillari: 5, bio: 'Unity va Unreal Engine' },
      { ism: 'Lola', familiya: 'Musayeva', email: 'lola.musayeva@edu.uz', mutaxassislik: 'AI/ML', tajriba_yillari: 6, bio: 'TensorFlow va PyTorch' },
      { ism: 'Jasur', familiya: 'Ergashev', email: 'jasur.ergashev@edu.uz', mutaxassislik: 'Cloud Computing', tajriba_yillari: 8, bio: 'AWS va Azure ekspert' },
    ]);

    // CATEGORIES
    const categories = await this.categoriesRepo.save([
      { nomi: 'Web Dasturlash', tavsifi: 'HTML, CSS, JavaScript, React, Node.js' },
      { nomi: 'Mobile Dasturlash', tavsifi: 'iOS, Android, Flutter, React Native' },
      { nomi: 'Data Science', tavsifi: 'Python, R, SQL, Machine Learning' },
      { nomi: 'DevOps', tavsifi: 'Docker, Kubernetes, CI/CD' },
      { nomi: 'Dizayn', tavsifi: 'UI/UX, Figma, Adobe Creative' },
      { nomi: 'Kiberxavfsizlik', tavsifi: 'Etik xaking, tarmoq xavfsizligi' },
      { nomi: "Ma'lumotlar bazasi", tavsifi: 'SQL, NoSQL, PostgreSQL, MongoDB' },
      { nomi: "O'yin Dasturlash", tavsifi: 'Unity, Unreal, 3D modellash' },
      { nomi: "Sun'iy Intellekt", tavsifi: 'Neural networks, Deep Learning' },
      { nomi: 'Bulutli Texnologiyalar', tavsifi: 'AWS, Azure, GCP' },
    ]);

    // STUDENTS
    const students = await this.studentsRepo.save([
      { ism: 'Aziz', familiya: 'Akbarov', email: 'aziz@mail.uz', parol: 'hash_parol_123', tugilgan_sana: '2002-03-15' },
      { ism: 'Malika', familiya: 'Salimova', email: 'malika@mail.uz', parol: 'hash_parol_456', tugilgan_sana: '2001-07-22' },
      { ism: 'Bekzod', familiya: "Yo'ldoshev", email: 'bekzod@mail.uz', parol: 'hash_parol_789', tugilgan_sana: '2003-11-10' },
      { ism: 'Sevara', familiya: 'Kamilova', email: 'sevara@mail.uz', parol: 'hash_parol_111', tugilgan_sana: '2000-05-30' },
      { ism: 'Davron', familiya: 'Rasulov', email: 'davron@mail.uz', parol: 'hash_parol_222', tugilgan_sana: '2002-09-18' },
      { ism: 'Nilufar', familiya: 'Ahmedova', email: 'nilufar@mail.uz', parol: 'hash_parol_333', tugilgan_sana: '2001-12-05' },
      { ism: 'Sardor', familiya: 'Mahmudov', email: 'sardor@mail.uz', parol: 'hash_parol_444', tugilgan_sana: '2003-04-25' },
      { ism: 'Gulnoza', familiya: 'Tursunova', email: 'gulnoza@mail.uz', parol: 'hash_parol_555', tugilgan_sana: '2002-08-14' },
      { ism: 'Javohir', familiya: 'Ismoilov', email: 'javohir@mail.uz', parol: 'hash_parol_666', tugilgan_sana: '2000-01-20' },
      { ism: 'Dildora', familiya: 'Qosimova', email: 'dildora@mail.uz', parol: 'hash_parol_777', tugilgan_sana: '2001-06-08' },
      { ism: 'Rustam', familiya: 'Aliyev', email: 'rustam@mail.uz', parol: 'hash_parol_888', tugilgan_sana: '2003-02-12' },
      { ism: 'Maftuna', familiya: 'Karimova', email: 'maftuna@mail.uz', parol: 'hash_parol_999', tugilgan_sana: '2002-10-03' },
    ]);

    // COURSES
    const courses = await this.coursesRepo.save([
      { nomi: 'React.js to\'liq kurs', tavsifi: 'Zamonaviy React framework, hooks, Redux', narxi: 450000, teacher_id: teachers[0].id, category_id: categories[0].id, daraja: 'orta' },
      { nomi: 'Node.js Backend', tavsifi: 'REST API, Express, MongoDB', narxi: 500000, teacher_id: teachers[0].id, category_id: categories[0].id, daraja: 'orta' },
      { nomi: 'Python Data Science', tavsifi: 'Pandas, NumPy, ma\'lumotlar tahlili', narxi: 600000, teacher_id: teachers[1].id, category_id: categories[2].id, daraja: 'yuqori' },
      { nomi: 'Flutter Mobile', tavsifi: 'Dart tilida kross-platforma ilovalar', narxi: 550000, teacher_id: teachers[2].id, category_id: categories[1].id, daraja: 'orta' },
      { nomi: 'Docker va Kubernetes', tavsifi: 'DevOps amaliyoti, konteynerlar', narxi: 700000, teacher_id: teachers[3].id, category_id: categories[3].id, daraja: 'yuqori' },
      { nomi: 'Figma UI/UX dizayn', tavsifi: 'Foydalanuvchi interfeysini loyihalash', narxi: 350000, teacher_id: teachers[4].id, category_id: categories[4].id, daraja: 'boshlangich' },
      { nomi: 'Etik Xaking', tavsifi: 'Kali Linux, penetratsion testlash', narxi: 800000, teacher_id: teachers[5].id, category_id: categories[5].id, daraja: 'yuqori' },
      { nomi: 'PostgreSQL DBA', tavsifi: 'Ma\'lumotlar bazasi boshqaruvi', narxi: 650000, teacher_id: teachers[6].id, category_id: categories[6].id, daraja: 'yuqori' },
      { nomi: 'Unity 3D O\'yin', tavsifi: '3D o\'yinlar yaratish', narxi: 500000, teacher_id: teachers[7].id, category_id: categories[7].id, daraja: 'orta' },
      { nomi: 'TensorFlow ML', tavsifi: 'Neural networks bilan ishlash', narxi: 750000, teacher_id: teachers[8].id, category_id: categories[8].id, daraja: 'yuqori' },
      { nomi: 'AWS Cloud Practitioner', tavsifi: 'Bulutli xizmatlar asoslari', narxi: 600000, teacher_id: teachers[9].id, category_id: categories[9].id, daraja: 'boshlangich' },
      { nomi: 'JavaScript asoslari', tavsifi: 'Boshlovchilar uchun JS', narxi: 200000, teacher_id: teachers[0].id, category_id: categories[0].id, daraja: 'boshlangich' },
    ]);

    // LESSONS
    await this.lessonsRepo.save([
      { course_id: courses[0].id, sarlavha: 'React kirish va JSX', davomiyligi: 45, tartib_raqami: 1 },
      { course_id: courses[0].id, sarlavha: 'Komponentlar va Props', davomiyligi: 60, tartib_raqami: 2 },
      { course_id: courses[0].id, sarlavha: 'State va Hooks', davomiyligi: 75, tartib_raqami: 3 },
      { course_id: courses[0].id, sarlavha: 'Router va Navigatsiya', davomiyligi: 50, tartib_raqami: 4 },
      { course_id: courses[1].id, sarlavha: 'Express asoslari', davomiyligi: 55, tartib_raqami: 1 },
      { course_id: courses[1].id, sarlavha: 'MongoDB ulash', davomiyligi: 65, tartib_raqami: 2 },
      { course_id: courses[2].id, sarlavha: 'Pandas DataFrame', davomiyligi: 70, tartib_raqami: 1 },
      { course_id: courses[2].id, sarlavha: 'NumPy massivlar', davomiyligi: 60, tartib_raqami: 2 },
      { course_id: courses[3].id, sarlavha: 'Dart tili asoslari', davomiyligi: 50, tartib_raqami: 1 },
      { course_id: courses[3].id, sarlavha: 'Widget tizimi', davomiyligi: 65, tartib_raqami: 2 },
      { course_id: courses[4].id, sarlavha: 'Docker konteynerlari', davomiyligi: 80, tartib_raqami: 1 },
      { course_id: courses[5].id, sarlavha: 'Figma interfeysi', davomiyligi: 40, tartib_raqami: 1 },
      { course_id: courses[7].id, sarlavha: 'PostgreSQL o\'rnatish', davomiyligi: 35, tartib_raqami: 1 },
      { course_id: courses[7].id, sarlavha: 'SQL so\'rovlar', davomiyligi: 70, tartib_raqami: 2 },
    ]);

    // ENROLLMENTS
    await this.enrollmentsRepo.save([
      { student_id: students[0].id, course_id: courses[0].id, holati: 'active', tugallash_foizi: 65 },
      { student_id: students[0].id, course_id: courses[2].id, holati: 'active', tugallash_foizi: 30 },
      { student_id: students[1].id, course_id: courses[0].id, holati: 'completed', tugallash_foizi: 100 },
      { student_id: students[1].id, course_id: courses[3].id, holati: 'active', tugallash_foizi: 85 },
      { student_id: students[2].id, course_id: courses[1].id, holati: 'active', tugallash_foizi: 45 },
      { student_id: students[2].id, course_id: courses[4].id, holati: 'active', tugallash_foizi: 20 },
      { student_id: students[3].id, course_id: courses[5].id, holati: 'completed', tugallash_foizi: 100 },
      { student_id: students[4].id, course_id: courses[6].id, holati: 'active', tugallash_foizi: 50 },
      { student_id: students[5].id, course_id: courses[7].id, holati: 'active', tugallash_foizi: 90 },
      { student_id: students[6].id, course_id: courses[8].id, holati: 'cancelled', tugallash_foizi: 15 },
      { student_id: students[7].id, course_id: courses[9].id, holati: 'active', tugallash_foizi: 60 },
      { student_id: students[8].id, course_id: courses[0].id, holati: 'active', tugallash_foizi: 75 },
      { student_id: students[9].id, course_id: courses[10].id, holati: 'completed', tugallash_foizi: 100 },
      { student_id: students[10].id, course_id: courses[1].id, holati: 'active', tugallash_foizi: 40 },
      { student_id: students[11].id, course_id: courses[2].id, holati: 'active', tugallash_foizi: 25 },
      { student_id: students[0].id, course_id: courses[11].id, holati: 'completed', tugallash_foizi: 100 },
      { student_id: students[1].id, course_id: courses[11].id, holati: 'active', tugallash_foizi: 95 },
    ]);

    // REVIEWS
    const reviewsData = [
      { student_id: students[1].id, course_id: courses[0].id, baho: 5, izoh: "Ajoyib kurs! O'qituvchi tushunarli tushuntiradi" },
      { student_id: students[0].id, course_id: courses[0].id, baho: 4, izoh: 'Yaxshi, lekin yana misollar kerak edi' },
      { student_id: students[8].id, course_id: courses[0].id, baho: 5, izoh: 'Tavsiya qilaman' },
      { student_id: students[1].id, course_id: courses[3].id, baho: 5, izoh: "Flutter haqida ko'p narsa o'rgandim" },
      { student_id: students[3].id, course_id: courses[5].id, baho: 5, izoh: "Dizayn bo'yicha eng yaxshi kurs" },
      { student_id: students[5].id, course_id: courses[7].id, baho: 4, izoh: "PostgreSQL chuqur o'rganildi" },
      { student_id: students[2].id, course_id: courses[1].id, baho: 4, izoh: 'Backend qiziqarli' },
      { student_id: students[9].id, course_id: courses[10].id, baho: 5, izoh: "AWS bo'yicha mukammal kurs" },
      { student_id: students[0].id, course_id: courses[11].id, baho: 5, izoh: 'JS asoslari yaxshi yoritilgan' },
      { student_id: students[1].id, course_id: courses[11].id, baho: 4, izoh: 'Boshlovchilar uchun ideal' },
      { student_id: students[4].id, course_id: courses[6].id, baho: 3, izoh: "Murakkab, ko'proq amaliyot kerak" },
      { student_id: students[7].id, course_id: courses[9].id, baho: 5, izoh: "TensorFlow bo'yicha eng yaxshi resurs" },
    ];
    await this.reviewsRepo.save(reviewsData);

    // O'rtacha bahoni hisoblab kurslarga yozish (SQLite da TRIGGER yo'q)
    for (const course of courses) {
      const courseReviews = reviewsData.filter((r) => r.course_id === course.id);
      if (courseReviews.length > 0) {
        const avg = courseReviews.reduce((s, r) => s + r.baho, 0) / courseReviews.length;
        await this.coursesRepo.update(course.id, { ortacha_baho: Math.round(avg * 100) / 100 });
      }
    }

    this.logger.log(`Seed yakunlandi: ${teachers.length} o'qituvchi, ${students.length} talaba, ${courses.length} kurs`);
  }
}
