// TypeScript interfeyslari (backend response turlariga mos)

export interface Teacher {
  id: number;
  ism: string;
  familiya: string;
  email: string;
  mutaxassislik?: string;
  tajriba_yillari?: number;
  bio?: string;
}

export interface Category {
  id: number;
  nomi: string;
  tavsifi?: string;
}

export interface Student {
  id: number;
  ism: string;
  familiya: string;
  email: string;
  tugilgan_sana?: string;
  royxatdan_otgan_sana?: string;
}

export interface Lesson {
  id: number;
  course_id: number;
  sarlavha: string;
  davomiyligi?: number;
  tartib_raqami?: number;
}

export interface Review {
  id: number;
  student_id: number;
  course_id: number;
  baho: number;
  izoh?: string;
  sana?: string;
  student?: Student;
}

export interface Course {
  id: number;
  nomi: string;
  tavsifi?: string;
  narxi: number;
  teacher_id?: number;
  category_id?: number;
  yaratilgan_sana?: string;
  daraja?: string;
  ortacha_baho?: number;
  teacher?: Teacher;
  category?: Category;
  lessons?: Lesson[];
  reviews?: Review[];
}

export interface Enrollment {
  id: number;
  student_id: number;
  course_id: number;
  royxat_sanasi?: string;
  holati: string;
  tugallash_foizi: number;
  student?: Student;
  course?: Course;
}
