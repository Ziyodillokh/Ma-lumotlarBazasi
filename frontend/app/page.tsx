import { getCourses, getStudents, getTeachers } from '@/lib/api';
import CourseCard from '@/components/CourseCard';
import Link from 'next/link';
import { Course } from '@/types';

export default async function HomePage() {
  let courses: Course[] = [];
  let studentsCount = 0;
  let teachersCount = 0;

  try {
    const [c, s, t] = await Promise.all([
      getCourses(),
      getStudents(),
      getTeachers(),
    ]);
    courses = c;
    studentsCount = s.length;
    teachersCount = t.length;
  } catch (e) {
    console.error(e);
  }

  // Eng mashhur top-4 (rating bo'yicha)
  const topCourses = [...courses]
    .sort((a, b) => Number(b.ortacha_baho || 0) - Number(a.ortacha_baho || 0))
    .slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-2xl p-12 mb-12 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Bilim olishni boshlang
        </h1>
        <p className="text-xl mb-6 opacity-90">
          Eng yaxshi o&apos;qituvchilar bilan online kurslar
        </p>
        <Link
          href="/courses"
          className="inline-block px-8 py-3 bg-white text-indigo-700 font-bold rounded-full hover:bg-gray-100 transition"
        >
          Barcha kurslar
        </Link>
      </section>

      {/* STATISTIKA */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <div className="text-4xl font-bold text-indigo-600">
            {courses.length}
          </div>
          <div className="text-gray-600 mt-2">Jami kurslar</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <div className="text-4xl font-bold text-purple-600">
            {studentsCount}
          </div>
          <div className="text-gray-600 mt-2">Talabalar</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <div className="text-4xl font-bold text-pink-600">
            {teachersCount}
          </div>
          <div className="text-gray-600 mt-2">O&apos;qituvchilar</div>
        </div>
      </section>

      {/* ENG MASHHUR KURSLAR */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Eng mashhur kurslar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}
