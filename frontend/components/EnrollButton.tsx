'use client';

import { useState } from 'react';
import { enrollStudent } from '@/lib/api';

interface Props {
  courseId: number;
}

export default function EnrollButton({ courseId }: Props) {
  const [studentId, setStudentId] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleEnroll = async () => {
    if (!studentId) {
      setMessage('Talaba ID sini kiriting');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      await enrollStudent(Number(studentId), courseId);
      setMessage('Muvaffaqiyatli yozildingiz!');
      setStudentId('');
    } catch (e: any) {
      setMessage(`Xatolik: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-indigo-50 p-4 rounded-lg">
      <h3 className="font-bold text-lg mb-2">Kursga yozilish</h3>
      <div className="flex gap-2">
        <input
          type="number"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Talaba ID"
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          onClick={handleEnroll}
          disabled={loading}
          className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:bg-gray-400"
        >
          {loading ? 'Yuborilmoqda...' : 'Yozilish'}
        </button>
      </div>
      {message && (
        <p
          className={`mt-2 text-sm ${
            message.startsWith('Xatolik') ? 'text-red-600' : 'text-green-600'
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
