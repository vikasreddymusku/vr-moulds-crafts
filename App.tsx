import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import { CartProvider, useCart } from './context/CartContext';
import { products, categories } from './data';
import { Star, ArrowRight, Instagram, Facebook, Twitter, Mail, Sparkles } from 'lucide-react';

// Sub-component for Product Card to keep App.tsx cleaner
const ProductCard: React.FC<{ product: typeof products[0] }> = ({ product }) => {
  const { addToCart } = useCart();
  
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-100 flex flex-col h-full relative">
      {/* New Badge */}
      {product.id.startsWith('new-') && (
        <div className="absolute top-0 left-0 bg-brand-600 text-white text-[10px] font-bold px-3 py-1 rounded-br-lg z-10 tracking-wider shadow-sm">
          NEW ARRIVAL
        </div>
      )}
      
      <div className="relative aspect-square overflow-hidden bg-brand-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        <button 
          onClick={() => addToCart(product)}
          className="absolute bottom-4 right-4 bg-white/90 backdrop-blur text-brand-900 p-3 rounded-full shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 font-semibold hover:bg-brand-600 hover:text-white"
        >
          Add to Cart
        </button>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="text-xs font-bold text-brand-500 uppercase tracking-wider mb-1">{product.category}</div>
        <h3 className="font-serif text-lg font-medium text-brand-900 mb-2 group-hover:text-brand-600 transition-colors">{product.name}</h3>
        
        <div className="flex items-center mb-3">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
            ))}
            <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
            <span className="text-xl font-bold text-brand-900">₹{product.price.toFixed(2)}</span>
            <button 
                onClick={() => addToCart(product)}
                className="bg-brand-900 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-brand-800 transition-colors shadow-sm active:scale-95 transform"
            >
                Buy Now
            </button>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
    <footer className="bg-brand-900 text-brand-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-bold text-white">VR MOULDS</h3>
                    <p className="text-brand-300 text-sm leading-relaxed">
                        Providing premium silicone moulds for artists, creators, and dreamers worldwide. Transform your imagination into reality.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Shop</h4>
                    <ul className="space-y-2 text-sm text-brand-300">
                        <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Moulds</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Tools & Accessories</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Support</h4>
                    <ul className="space-y-2 text-sm text-brand-300">
                        <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Stay Connected</h4>
                    <div className="flex space-x-4 mb-4">
                        <a href="#" className="p-2 bg-brand-800 rounded-full hover:bg-brand-700 transition-colors"><Instagram size={18} /></a>
                        <a href="#" className="p-2 bg-brand-800 rounded-full hover:bg-brand-700 transition-colors"><Facebook size={18} /></a>
                        <a href="#" className="p-2 bg-brand-800 rounded-full hover:bg-brand-700 transition-colors"><Twitter size={18} /></a>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-brand-300">
                        <Mail size={16} />
                        <span>hello@vrmoulds.com</span>
                    </div>
                </div>
            </div>
            <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-400">
                <p>&copy; 2024 VR Moulds. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>
);

const AppContent: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    return selectedCategory === 'All' 
      ? products 
      : products.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CartDrawer />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1616428782363-2331406e2343?auto=format&fit=crop&q=80&w=2000" 
              alt="Artistic Crafting Background" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-brand-900/30 backdrop-blur-[2px]"></div>
          </div>
          
          <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
            <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-sm font-medium tracking-widest uppercase mb-6 backdrop-blur-sm bg-white/10">
              New Collection 2024
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Create Art That Lasts
            </h1>
            <p className="text-lg md:text-xl text-brand-50 mb-10 max-w-2xl mx-auto font-light">
              Explore our premium collection of silicone moulds designed for resin artists, candle makers, and creators who demand perfection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#shop" className="px-8 py-4 bg-white text-brand-900 font-bold rounded-full hover:bg-brand-50 transition-colors shadow-lg flex items-center justify-center gap-2 group">
                Shop Collection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="px-8 py-4 bg-brand-900/50 backdrop-blur-md text-white font-bold rounded-full hover:bg-brand-900/70 border border-white/20 transition-colors">
                View Best Sellers
              </button>
            </div>
          </div>
        </section>

        {/* Features / Benefits */}
        <section className="py-20 bg-brand-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center max-w-3xl mx-auto">
                    <div className="p-6">
                        <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-700">
                            <Star size={28} />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-brand-900 mb-2">Premium Quality</h3>
                        <p className="text-brand-600">Durable, tear-resistant silicone that lasts for hundreds of castings.</p>
                    </div>
                    <div className="p-6">
                        <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-700">
                            <Sparkles size={28} />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-brand-900 mb-2">Mirror Finish</h3>
                        <p className="text-brand-600">All our moulds have a shiny interior surface for glossy results instantly.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Shop Section */}
        <section id="shop" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl font-bold text-brand-900 mb-4">Curated Collection</h2>
              <div className="w-20 h-1 bg-brand-200 mx-auto rounded-full mb-8"></div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap justify-center gap-3">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === cat 
                        ? 'bg-brand-800 text-white shadow-md' 
                        : 'bg-brand-50 text-brand-600 hover:bg-brand-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-20 text-brand-400">
                    <p>No products found in this category.</p>
                </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;