// src/components/Footer.tsx

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 mt-12">
      {/* เปลี่ยนจาก: "flex justify-between items-center" 
        เป็น: "flex flex-col items-center" 
      */}
      <div className="container mx-auto flex flex-col items-center">
        <p>© 2025 (ชื่อร้านของคุณ) - All Rights Reserved.</p>
        <p className="text-sm mt-1"> {/* (ปรับ mt-2 เป็น mt-1 ให้ชิดขึ้นนิดนึง) */}
          Developed by (ชื่อของคุณ)
        </p>
      </div>
    </footer>
  );
}