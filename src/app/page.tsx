// src/app/page.tsx

import Link from 'next/link';
import Image from 'next/image'; // Import Image component

// ข้อมูลผลงานเด่น (ใช้รูปจาก /public/images/)
const featuredProjects = [
  {
    id: 1,
    title: 'แดชบอร์ดวิเคราะห์แผนการตลาด',
    category: 'Excel & Data Analysis',
    imageUrl: '/images/excel-dashboard.png', // <-- แก้ไข: ใช้รูปในเครื่อง
    link: '/portfolio/excel-dashboard',
  },
  {
    id: 2,
    title: 'เว็บแอปจัดการสต็อกสินค้า',
    category: 'Web Development (React)',
    imageUrl: '/images/stock-management-app.png', // <-- แก้ไข: ใช้รูปในเครื่อง
    link: '/portfolio/stock-management-app',
  },
  {
    id: 3,
    title: 'โปสเตอร์ประชาสัมพันธ์งานอีเวนต์',
    category: 'Graphic Design (Canva)',
    imageUrl: '/images/event-poster.jpg', // <-- แก้ไข: ใช้รูปในเครื่อง (นามสกุลไฟล์ .jpg หรือ .png ก็ได้)
    link: '/portfolio/event-poster',
  },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* 1. Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg shadow-xl mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
          ยินดีต้อนรับสู่ร้านรับทำการบ้านทุกอย่างของเรา
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
          เราช่วยเหลือนักศึกษามหาวิทยาลัยทุกระดับ ด้วยผลงานคุณภาพสูงและตรงเวลา ไม่ว่าจะเป็นงานเขียน Word, Excel, Canva, งานวิเคราะห์ข้อมูล, สรุปเนื้อหาจากรูปคลิปหรือไฟล์เสียง, เว็บเพจ หรือ เว็บแอป
        </p>
        <div className="space-x-4">
          <Link href="/portfolio" className="bg-white text-blue-700 hover:bg-gray-100 font-bold py-3 px-6 rounded-full shadow-lg transition duration-300 ease-in-out">
            ดูผลงานทั้งหมด
          </Link>
          <Link href="/contact" className="bg-transparent border border-white text-white hover:bg-white hover:text-blue-700 font-bold py-3 px-6 rounded-full shadow-lg transition duration-300 ease-in-out">
            ประเมินราคา/ติดต่อเรา
          </Link>
        </div>
      </section>

      {/* 2. Featured Projects Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">ผลงานเด่นของเรา</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <Link key={project.id} href={project.link} className="block group bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out overflow-hidden">
              
              <Image
                src={project.imageUrl} // <-- path ไปยัง /public/images/...
                alt={project.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                width={400}  // <-- ยังคงต้องใส่ width ของรูปจริง
                height={300} // <-- ยังคงต้องใส่ height ของรูปจริง
              />

              <div className="p-5">
                <p className="text-sm text-blue-600 font-semibold mb-1">{project.category}</p>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-300 ease-in-out">{project.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/portfolio" className="text-blue-700 hover:text-blue-900 font-semibold text-lg inline-flex items-center">
            ดูผลงานทั้งหมด
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4-4-4H3"></path></svg>
          </Link>
        </div>
      </section>

      {/* 3. About/Services Teaser Section */}
      <section className="bg-gray-50 py-12 rounded-lg shadow-md text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">บริการหลากหลาย ตอบโจทย์ทุกวิชา</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
          ไม่ว่าจะเป็นงานวิชาการเชิงลึก, การวิเคราะห์ข้อมูลที่ซับซ้อน, การออกแบบพรีเซนต์เทชั่นที่น่าสนใจ, หรืองานพัฒนาโปรแกรม เราพร้อมเป็นผู้ช่วยให้คุณบรรลุเป้าหมายทางการศึกษา
        </p>
        <Link href="/services" className="bg-blue-600 text-white hover:bg-blue-700 font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out">
          สำรวจบริการทั้งหมด
        </Link>
      </section>
    </div>
  );
}