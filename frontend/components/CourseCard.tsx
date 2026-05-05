import Link from 'next/link';
import { Course } from '@/types';

interface Props {
  course: Course;
}

export default function CourseCard({ course }: Props) {
  const oqituvchi = course.teacher
    ? `${course.teacher.ism} ${course.teacher.familiya}`
    : 'Noma\'lum';
  const kategoriya = course.category?.nomi || 'Umumiy';
  const baho = Number(course.ortacha_baho || 0).toFixed(1);

  return (
    <Link
      href={`/courses/${course.id}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-200 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-32 flex items-center justify-center">
        <span className="text-white text-xl font-bold px-4 text-center">
          {course.nomi}
        </span>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
            {kategoriya}
          </span>
          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
            {course.daraja}
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-2">
          O&apos;qituvchi: <span className="font-semibold">{oqituvchi}</span>
        </p>
        <p className="text-sm text-gray-700 line-clamp-2 mb-3">
          {course.tavsifi || ' '}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-yellow-500 text-sm">
            ⭐ {baho}
          </span>
          <span className="text-lg font-bold text-indigo-600">
            {Number(course.narxi).toLocaleString()} so&apos;m
          </span>
        </div>
      </div>
    </Link>
  );
}
