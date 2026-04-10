import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { toggleCart, cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-white/20 transition-all duration-300">
      <div className="text-xl font-light tracking-widest text-slate-800 uppercase">
        Aesthetic Hampers
      </div>
      <button 
        onClick={toggleCart} 
        className="relative flex items-center justify-center p-2 rounded-full hover:bg-black/5 transition-colors"
      >
        <ShoppingBag className="w-6 h-6 text-slate-800" strokeWidth={1.5} />
        {totalItems > 0 && (
          <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-xs text-white bg-slate-800 rounded-full shadow-md">
            {totalItems}
          </span>
        )}
      </button>
    </nav>
  );
}
