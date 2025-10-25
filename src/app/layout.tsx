// src/app/layout.tsx

import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // สามารถเปลี่ยน Font ได้
import './globals.css';

// Import Navbar และ Footer ที่เราสร้าง
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ร้านรับทำการบ้าน (ชื่อร้านคุณ)',
  description: 'รับทำทุกอย่าง Word, Excel, Web, App',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className={inter.className}>
        <Navbar /> {/* Navbar จะอยู่ทุกหน้า */}
        <main className="container mx-auto p-4 min-h-screen">
          {children} {/* {children} คือเนื้อหาของแต่ละหน้า */}
        </main>
        <Footer /> {/* Footer จะอยู่ทุกหน้า */}
      </body>
    </html>
  );
}