'use client';

import { useEffect, useState } from 'react';
import { getStudents } from '@/lib/api';
import { Student } from '@/types';

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudents()
      .then((s) => setStudents(s))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Talabalar ro&apos;yxati</h1>
      {loading ? (
        <p className="text-center py-12">Yuklanmoqda...</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Ism Familiya</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Tug&apos;ilgan sana</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr
                  key={s.id}
                  className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                >
                  <td className="px-4 py-3">{s.id}</td>
                  <td className="px-4 py-3 font-semibold">
                    {s.ism} {s.familiya}
                  </td>
                  <td className="px-4 py-3 text-indigo-600">{s.email}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {s.tugilgan_sana
                      ? new Date(s.tugilgan_sana).toLocaleDateString('uz-UZ')
                      : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
