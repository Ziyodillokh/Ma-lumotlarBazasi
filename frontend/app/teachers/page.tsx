'use client';

import { useEffect, useState } from 'react';
import { getTeachers } from '@/lib/api';
import { Teacher } from '@/types';

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTeachers()
      .then((t) => setTeachers(t))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">O&apos;qituvchilar</h1>
      {loading ? (
        <p className="text-center py-12">Yuklanmoqda...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
                {t.ism.charAt(0)}
                {t.familiya.charAt(0)}
              </div>
              <h3 className="text-xl font-bold">
                {t.ism} {t.familiya}
              </h3>
              <p className="text-indigo-600 text-sm mb-2">{t.mutaxassislik}</p>
              <p className="text-gray-600 text-sm mb-3">{t.bio}</p>
              <div className="flex justify-between text-sm">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                  Tajriba: {t.tajriba_yillari} yil
                </span>
                <span className="text-gray-500">{t.email}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
