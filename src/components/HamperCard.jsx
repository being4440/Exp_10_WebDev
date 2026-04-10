import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

export default function HamperCard({ hamper }) {
  const { addToCart } = useCart();

  return (
    <section className={`scroll-section ${hamper.bgClass} flex flex-col md:flex-row items-center justify-center w-full px-6 md:px-20 py-24`}>
      <div className="w-full md:w-1/2 flex justify-center mb-10 md:mb-0 relative">
        <div className="relative group perspective-1000">
          <div className={`absolute -inset-8 opacity-40 blur-3xl rounded-full transition duration-1000 group-hover:opacity-60 bg-white`}></div>
          <img 
            src={hamper.image} 
            alt={hamper.title} 
            className="relative z-10 w-[300px] h-[400px] md:w-[420px] md:h-[550px] object-cover rounded-[2rem] shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:-translate-y-2"
          />
        </div>
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center max-w-lg md:pl-16">
        <h2 className="text-4xl md:text-6xl font-light mb-6 tracking-wide text-slate-800 leading-tight">
          {hamper.title}
        </h2>
        <p className="text-slate-600 text-lg md:text-xl font-light leading-relaxed mb-10">
          {hamper.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-3xl font-light text-slate-800">${hamper.price}</span>
          <button 
            onClick={() => addToCart(hamper)}
            className={`flex items-center gap-2 px-8 py-4 rounded-full bg-white/60 backdrop-blur-md shadow-sm hover:shadow-xl hover:bg-white border border-white/50 transition-all duration-300 ${hamper.accentClass} group relative overflow-hidden active:scale-95`}
          >
            <span className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors"></span>
            <Plus className="w-5 h-5 relative z-10" />
            <span className="text-lg font-medium tracking-wide text-slate-800 relative z-10">Add to Bag</span>
          </button>
        </div>
      </div>
    </section>
  );
}
