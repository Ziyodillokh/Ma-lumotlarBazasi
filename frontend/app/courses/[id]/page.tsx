'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getCourse, getCourseReviews } from '@/lib/api';
import { Course, Review } from '@/types';
import EnrollButton from '@/components/EnrollButton';
import ReviewForm from '@/components/ReviewForm';

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = Number(params.id);

  const [course, setCourse] = useState<Course | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    Promise.all([getCourse(courseId), getCourseReviews(courseId)])
      .then(([c, r]) => {
        setCourse(c);
        setReviews(r);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (courseId) loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  if (loading) return <p className="text-center py-12">Yuklanmoqda...</p>;
  if (!course) return <p className="text-center py-12">Kurs topilmadi</p>;

  const oqituvchi = course.teacher
    ? `${course.teacher.ism} ${course.teacher.familiya}`
    : 'Noma\'lum';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Asosiy ma'lumot */}
      <div className="lg:col-span-2">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-8 mb-6">
          <span className="bg-white/20 text-xs px-3 py-1 rounded-full">
            {course.category?.nomi || 'Umumiy'}
          </span>
          <h1 className="text-4xl font-bold mt-3 mb-2">{course.nomi}</h1>
          <p className="opacity-90">O&apos;qituvchi: {oqituvchi}</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-2xl font-bold">
              {Number(course.narxi).toLocaleString()} so&apos;m
            </span>
            <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
              ⭐ {Number(course.ortacha_baho || 0).toFixed(1)}
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
              {course.daraja}
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-2xl font-bold mb-3">Kurs haqida</h2>
          <p className="text-gray-700">{course.tavsifi || 'Tavsif mavjud emas'}</p>
        </div>

        {/* Darslar */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-2xl font-bold mb-3">Darslar ro&apos;yxati</h2>
          {course.lessons && course.lessons.length > 0 ? (
            <ul className="space-y-2">
              {course.lessons
                .sort((a, b) => (a.tartib_raqami || 0) - (b.tartib_raqami || 0))
                .map((lesson) => (
                  <li
                    key={lesson.id}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded"
                  >
                    <span>
                      <span className="font-bold mr-2">
                        {lesson.tartib_raqami}.
                      </span>
                      {lesson.sarlavha}
                    </span>
                    <span className="text-sm text-gray-500">
                      {lesson.davomiyligi} daqiqa
                    </span>
                  </li>
                ))}
            </ul>
          ) : (
            <p className="text-gray-500">Darslar hali qo&apos;shilmagan</p>
          )}
        </div>

        {/* Izohlar */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-3">
            Izohlar ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="text-gray-500">Hozircha izohlar yo&apos;q</p>
          ) : (
            <div className="space-y-3">
              {reviews.map((r) => (
                <div key={r.id} className="border-b pb-3">
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold">
                      {r.student
                        ? `${r.student.ism} ${r.student.familiya}`
                        : 'Talaba'}
                    </span>
                    <span className="text-yellow-500">
                      {'⭐'.repeat(r.baho)}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm">{r.izoh}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Yon panel */}
      <aside className="space-y-6">
        <EnrollButton courseId={course.id} />
        <ReviewForm courseId={course.id} onCreated={loadData} />
      </aside>
    </div>
  );
}
