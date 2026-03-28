import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useInventory } from './hooks/useInventory';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

const NavItem = ({ to, label }: { to: string; label: string }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`font-semibold transition-colors px-4 py-2 rounded-lg ${
        isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-blue-500'
      }`}
    >
      {label}
    </Link>
  );
};

function App() {
  const inventoryProps = useInventory();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center pt-12 pb-10 px-4 font-sans">        
        <nav className="mb-10 flex gap-2 bg-white px-3 py-2 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-100">
          <NavItem to="/" label="Dashboard" />
          <NavItem to="/products" label="Manage Products" />
        </nav>

        <div className="w-full max-w-3xl">
          <Routes>
            <Route path="/" element={<Dashboard products={inventoryProps.products} />} />
            <Route path="/products" element={<Products {...inventoryProps} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;