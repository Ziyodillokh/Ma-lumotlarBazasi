// Backend ga so'rov yuborish funksiyalari
import {
  Course,
  Student,
  Teacher,
  Enrollment,
  Review,
  Category,
} from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Asosiy fetch funksiyasi
async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`API xatolik: ${res.status} — ${errorBody}`);
  }
  return res.json();
}

// COURSES
export const getCourses = () => apiFetch<Course[]>('/courses');
export const getCourse = (id: number) => apiFetch<Course>(`/courses/${id}`);
export const getCourseReviews = (id: number) =>
  apiFetch<Review[]>(`/courses/${id}/reviews`);
export const createCourse = (data: Partial<Course>) =>
  apiFetch<Course>('/courses', {
    method: 'POST',
    body: JSON.stringify(data),
  });

// STUDENTS
export const getStudents = () => apiFetch<Student[]>('/students');
export const getStudent = (id: number) => apiFetch<Student>(`/students/${id}`);
export const createStudent = (data: Partial<Student> & { parol: string }) =>
  apiFetch<Student>('/students', {
    method: 'POST',
    body: JSON.stringify(data),
  });

// TEACHERS
export const getTeachers = () => apiFetch<Teacher[]>('/teachers');
export const getTeacher = (id: number) => apiFetch<Teacher>(`/teachers/${id}`);

// CATEGORIES
export const getCategories = () => apiFetch<Category[]>('/categories');

// ENROLLMENTS
export const getEnrollments = () => apiFetch<Enrollment[]>('/enrollments');
export const enrollStudent = (student_id: number, course_id: number) =>
  apiFetch<Enrollment>('/enrollments', {
    method: 'POST',
    body: JSON.stringify({ student_id, course_id }),
  });

// REVIEWS
export const createReview = (data: {
  student_id: number;
  course_id: number;
  baho: number;
  izoh?: string;
}) =>
  apiFetch<Review>('/reviews', {
    method: 'POST',
    body: JSON.stringify(data),
  });
