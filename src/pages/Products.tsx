import { useState } from 'react';
import { type Product } from '../types';

interface ProductsProps {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateQuantity: (id: number, amount: number) => void;
  deleteProduct: (id: number) => void;
}

export default function Products({ products, addProduct, updateQuantity, deleteProduct }: ProductsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [quantity, setQuantity] = useState<number | ''>('');

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || price === '' || quantity === '') return;
    addProduct({ name, price: Number(price), quantity: Number(quantity) });
    setName(''); setPrice(''); setQuantity('');
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">      
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-4xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h1 className="text-2xl font-bold text-gray-800 ml-2">จัดการสินค้า</h1>
        <input 
          type="text" 
          placeholder="ค้นหาสินค้า" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-gray-50 border border-gray-100 px-5 py-2.5 rounded-2xl w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
        />
      </div>

      <div className="bg-white p-6 md:p-8 rounded-4xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h2 className="text-lg font-bold text-gray-700 mb-5">เพิ่มสินค้าใหม่</h2>
        <form onSubmit={handleAddProduct} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-500 mb-2">ชื่อสินค้า</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
          </div>
          <div className="w-full md:w-32">
            <label className="block text-sm font-medium text-gray-500 mb-2">ราคา (฿)</label>
            <input type="number" min="0" value={price} onChange={e => setPrice(Number(e.target.value))} required className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
          </div>
          <div className="w-full md:w-32">
            <label className="block text-sm font-medium text-gray-500 mb-2">จำนวนเริ่มต้น</label>
            <input type="number" min="0" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
          </div>
          <button type="submit" className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-2xl transition-all shadow-md shadow-blue-200">
            + เพิ่ม
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className={`p-6 rounded-4xl border-2 transition-all ${product.quantity === 0 ? 'bg-[#FFF1F2] border-rose-100' : 'bg-white border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.04)]'}`}>
            
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-xl text-gray-800">{product.name}</h3>
              {product.quantity === 0 && (
                <span className="bg-rose-500 text-white text-[11px] font-bold px-3 py-1 rounded-full tracking-wide">สินค้าหมด</span>
              )}
            </div>
            
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-sm text-gray-400 mb-1">ราคา</p>
                <p className="font-semibold text-gray-700">฿{product.price.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400 mb-1">คงเหลือ</p>
                <p className={`font-bold text-xl ${product.quantity === 0 ? 'text-rose-500' : 'text-blue-500'}`}>{product.quantity}</p>
              </div>
            </div>

            <div className="flex gap-2 items-center bg-gray-50/50 p-2 rounded-2xl border border-gray-100">
              <button onClick={() => updateQuantity(product.id, -1)} disabled={product.quantity === 0} className="flex-1 bg-white hover:bg-gray-100 text-gray-600 py-2 rounded-xl shadow-sm font-bold disabled:opacity-40 transition-colors">-</button>
              <button onClick={() => updateQuantity(product.id, 1)} className="flex-1 bg-white hover:bg-gray-100 text-gray-600 py-2 rounded-xl shadow-sm font-bold transition-colors">+</button>
              <button onClick={() => deleteProduct(product.id)} className="flex-1 bg-rose-50 hover:bg-rose-100 text-rose-600 py-2 rounded-xl shadow-sm font-semibold transition-colors">ลบ</button>
            </div>

          </div>
        ))}
        
        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center py-16 text-gray-400 bg-white rounded-4xl border-2 border-dashed border-gray-100">
            ไม่พบสินค้าในสต็อก
          </div>
        )}
      </div>

    </div>
  );
}