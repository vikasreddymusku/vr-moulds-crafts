import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CheckoutModal from './CheckoutModal';

const CartDrawer: React.FC = () => {
  const { isCartOpen, toggleCart, items, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
    // Optionally close the cart drawer here, but typically checkout sits on top
    // toggleCart(); 
  };

  const handleCheckoutSuccess = () => {
    clearCart();
    setIsCheckoutOpen(false);
    toggleCart(); // Close cart drawer after successful purchase
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden">
        <div 
          className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" 
          onClick={toggleCart}
        />
        
        <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
          <div className="w-full h-full bg-white shadow-xl flex flex-col transform transition-transform">
            
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100 bg-brand-50/50">
              <h2 className="text-lg font-serif font-semibold text-brand-900">Your Cart</h2>
              <button onClick={toggleCart} className="text-brand-500 hover:text-brand-800 transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-brand-400 space-y-4">
                  <ShoppingBag size={48} className="opacity-50" />
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <button 
                    onClick={toggleCart}
                    className="mt-4 px-6 py-2 bg-brand-600 text-white rounded-full hover:bg-brand-700 transition-all text-sm font-medium"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 flex-shrink-0 bg-brand-50 rounded-lg overflow-hidden border border-brand-100">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-medium text-brand-900 line-clamp-2">{item.name}</h3>
                          <p className="text-xs text-brand-500 mt-1">{item.category}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-brand-200 rounded-md">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 hover:bg-brand-50 text-brand-600"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="px-2 text-xs font-medium text-brand-900 w-6 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 hover:bg-brand-50 text-brand-600"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-brand-900">₹{(item.price * item.quantity).toFixed(2)}</span>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-xs text-red-400 hover:text-red-600 underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-brand-100 bg-brand-50/30">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-base font-medium text-brand-600">Subtotal</span>
                  <span className="text-xl font-bold font-serif text-brand-900">₹{cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-brand-400 mb-6 text-center">Shipping and taxes calculated at checkout.</p>
                <button 
                  onClick={handleCheckout}
                  className="w-full py-3 bg-brand-800 text-white font-medium rounded-lg hover:bg-brand-900 active:scale-[0.99] transition-all shadow-md"
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        total={cartTotal}
        onSuccess={handleCheckoutSuccess}
      />
    </>
  );
};

export default CartDrawer;