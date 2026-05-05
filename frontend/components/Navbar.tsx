import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          EduPlatform
        </Link>
        <div className="space-x-6">
          <Link href="/" className="hover:text-indigo-200 transition">
            Bosh sahifa
          </Link>
          <Link href="/courses" className="hover:text-indigo-200 transition">
            Kurslar
          </Link>
          <Link href="/teachers" className="hover:text-indigo-200 transition">
            O&apos;qituvchilar
          </Link>
          <Link href="/students" className="hover:text-indigo-200 transition">
            Talabalar
          </Link>
        </div>
      </div>
    </nav>
  );
}
