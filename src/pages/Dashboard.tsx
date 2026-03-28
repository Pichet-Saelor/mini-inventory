import { type Product } from '../types';

interface DashboardProps {
  products: Product[];
}

export default function Dashboard({ products }: DashboardProps) {
  const totalItems = products.length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const outOfStock = products.filter((p) => p.quantity === 0).length;

  return (
    <div className="bg-white px-6 py-12 md:px-10 md:py-16 rounded-4xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center">
      
      <h1 className="text-5xl md:text-7xl font-bold text-gray-50 mb-10 tracking-wide select-none">
        Dashboard
      </h1>
      
      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-[#F0F6FF] p-8 rounded-2xl flex flex-col items-center justify-center transition-transform hover:scale-[1.02]">
          <span className="text-gray-400 text-sm font-medium mb-2">จำนวนสินค้าทั้งหมด</span>
          <div className="text-blue-500 font-bold text-4xl">
            {totalItems} <span className="text-lg font-medium">รายการ</span>
          </div>
        </div>

        <div className="flex-1 bg-[#F0FDF4] p-8 rounded-2xl flex flex-col items-center justify-center transition-transform hover:scale-[1.02]">
          <span className="text-gray-400 text-sm font-medium mb-2">มูลค่ารวมของสต็อก</span>
          <div className="text-emerald-500 font-bold text-4xl">
            ฿{totalValue.toLocaleString()}
          </div>
        </div>

        <div className="flex-1 bg-[#FFF1F2] p-8 rounded-2xl flex flex-col items-center justify-center transition-transform hover:scale-[1.02]">
          <span className="text-gray-400 text-sm font-medium mb-2">สินค้าที่ของหมด</span>
          <div className="text-rose-500 font-bold text-4xl">
            {outOfStock} <span className="text-lg font-medium">รายการ</span>
          </div>
        </div>

      </div>
    </div>
  );
}