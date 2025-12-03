import React from 'react';
import { ShoppingBag, Menu, Search, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { toggleCart, cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-800 hover:bg-brand-50 rounded-md"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
            <a href="#" className="flex flex-col items-center md:items-start">
              <span className="font-serif text-2xl font-bold text-brand-900 tracking-tight">VR MOULDS</span>
              <span className="text-[10px] uppercase tracking-widest text-brand-500 hidden sm:block">Premium Craft Supplies</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-brand-900 hover:text-brand-600 transition-colors">Home</a>
            <a href="#shop" className="text-sm font-medium text-brand-900 hover:text-brand-600 transition-colors">Shop All</a>
            <a href="#new" className="text-sm font-medium text-brand-900 hover:text-brand-600 transition-colors">New Arrivals</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-brand-800 hover:bg-brand-50 rounded-full transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <button 
              onClick={toggleCart}
              className="p-2 text-brand-800 hover:bg-brand-50 rounded-full transition-colors relative"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-brand-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-brand-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 text-base font-medium text-brand-900 hover:bg-brand-50 rounded-md">Home</a>
            <a href="#shop" className="block px-3 py-2 text-base font-medium text-brand-900 hover:bg-brand-50 rounded-md">Shop All</a>
            <a href="#new" className="block px-3 py-2 text-base font-medium text-brand-900 hover:bg-brand-50 rounded-md">New Arrivals</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;