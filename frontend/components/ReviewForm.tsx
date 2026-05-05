'use client';

import { useState } from 'react';
import { createReview } from '@/lib/api';

interface Props {
  courseId: number;
  onCreated?: () => void;
}

export default function ReviewForm({ courseId, onCreated }: Props) {
  const [studentId, setStudentId] = useState('');
  const [baho, setBaho] = useState(5);
  const [izoh, setIzoh] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId) {
      setMessage('Talaba ID kerak');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      await createReview({
        student_id: Number(studentId),
        course_id: courseId,
        baho,
        izoh,
      });
      setMessage('Izohingiz qabul qilindi!');
      setIzoh('');
      setStudentId('');
      onCreated?.();
    } catch (e: any) {
      setMessage(`Xatolik: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold mb-4">Izoh qoldiring</h3>

      <div className="mb-3">
        <label className="block text-sm font-semibold mb-1">Talaba ID</label>
        <input
          type="number"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          className="w-full px-3 py-2 border rounded"
          required
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-semibold mb-1">Baho (1-5)</label>
        <select
          value={baho}
          onChange={(e) => setBaho(Number(e.target.value))}
          className="w-full px-3 py-2 border rounded"
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n} ⭐
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="block text-sm font-semibold mb-1">Izoh</label>
        <textarea
          value={izoh}
          onChange={(e) => setIzoh(e.target.value)}
          className="w-full px-3 py-2 border rounded"
          rows={3}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:bg-gray-400"
      >
        {loading ? 'Yuborilmoqda...' : 'Yuborish'}
      </button>

      {message && (
        <p
          className={`mt-2 text-sm ${
            message.startsWith('Xatolik') ? 'text-red-600' : 'text-green-600'
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
