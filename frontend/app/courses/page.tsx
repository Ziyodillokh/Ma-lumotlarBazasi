'use client';

import { useEffect, useState } from 'react';
import { getCourses, getCategories } from '@/lib/api';
import { Course, Category } from '@/types';
import CourseCard from '@/components/CourseCard';

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filter, setFilter] = useState<number | 'all'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getCourses(), getCategories()])
      .then(([c, cat]) => {
        setCourses(c);
        setCategories(cat);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const filteredCourses =
    filter === 'all'
      ? courses
      : courses.filter((c) => c.category_id === filter);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Barcha kurslar</h1>

      {/* Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-full ${
            filter === 'all'
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-gray-300'
          }`}
        >
          Hammasi
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-4 py-2 rounded-full ${
              filter === cat.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white border border-gray-300'
            }`}
          >
            {cat.nomi}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center py-12 text-gray-500">Yuklanmoqda...</p>
      ) : filteredCourses.length === 0 ? (
        <p className="text-center py-12 text-gray-500">Kurslar topilmadi</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
