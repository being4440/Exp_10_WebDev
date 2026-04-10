import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import HamperCarousel from './components/HamperCarousel';
import CartSidebar from './components/CartSidebar';

function App() {
  return (
    <CartProvider>
      <main className="relative w-full h-screen bg-beige-50">
        <Navbar />
        <HamperCarousel />
        <CartSidebar />
      </main>
    </CartProvider>
  );
}

export default App;
