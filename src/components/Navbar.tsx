// src/components/Navbar.tsx

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="font-bold text-xl">
          My Homework Shop
        </Link>
        <div className="space-x-4">
          <Link href="/" className="hover:text-gray-300">หน้าแรก</Link>
          <Link href="/portfolio" className="hover:text-gray-300">ผลงาน</Link>
          <Link href="/services" className="hover:text-gray-300">บริการ</Link>
          <Link href="/contact" className="hover:text-gray-300">ติดต่อเรา</Link>
        </div>
      </div>
    </nav>
  );
}