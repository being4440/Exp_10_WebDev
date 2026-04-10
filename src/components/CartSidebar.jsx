import { X, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartSidebar() {
  const { cartItems, isCartOpen, toggleCart, updateQuantity, removeFromCart, total } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 transition-opacity duration-300 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleCart}
      />
      
      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-2xl font-light text-slate-800">Your Bag</h2>
          <button onClick={toggleCart} className="p-2 rounded-full hover:bg-slate-50 transition-colors">
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
              <span className="text-lg font-light">Your bag is empty</span>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-center animate-fade-in-up">
                <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-xl shadow-sm" />
                <div className="flex-1 flex flex-col">
                  <span className="font-medium text-slate-800 mb-1">{item.title}</span>
                  <span className="text-slate-500 mb-3">${item.price}</span>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-slate-200 rounded-full bg-slate-50 overflow-hidden">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-1 px-3 hover:bg-slate-100 transition-colors active:bg-slate-200">
                        <Minus className="w-4 h-4 text-slate-600" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium">{item.qty}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-1 px-3 hover:bg-slate-100 transition-colors active:bg-slate-200">
                        <Plus className="w-4 h-4 text-slate-600" />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-400 hover:text-red-500 underline underline-offset-2 ml-auto">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50/50">
          <div className="flex justify-between items-center mb-6">
            <span className="text-lg text-slate-600">Subtotal</span>
            <span className="text-2xl font-light text-slate-800">${total}</span>
          </div>
          <button 
            disabled={cartItems.length === 0}
            className="w-full py-4 rounded-full bg-slate-800 text-white font-medium tracking-wide shadow-lg hover:bg-slate-700 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}
