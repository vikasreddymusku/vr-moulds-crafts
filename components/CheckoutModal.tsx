import React, { useState } from 'react';
import { X, ShieldCheck, Truck, ExternalLink } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onSuccess: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, total, onSuccess }) => {
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'success'>('details');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    phone: '',
  });

  // ---------------------------------------------------------------------------
  // 💳 RAZORPAY CONFIGURATION (LIVE-READY)
  // ---------------------------------------------------------------------------

  // Frontend Razorpay key (LIVE key ID from Razorpay dashboard)
  const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID;

  // Optional: base URL for your backend (e.g. https://api.vrmoulds.in)
  // If not set, it will call relative /api/create-order
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

  if (!isOpen) return null;

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openRazorpayCheckout = async () => {
    if (!RAZORPAY_KEY_ID) {
      alert('Razorpay key is not configured. Please set VITE_RAZORPAY_KEY_ID in .env.local');
      return;
    }

    setStep('processing');

    try {
      const amountInPaise = Math.round(total * 100); // ₹ -> paise

      // Create order on your backend
      const response = await fetch(`${API_BASE_URL}/api/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountInPaise,
          currency: 'INR',
          receipt: `order_rcpt_${Date.now()}`,
          notes: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: `${formData.address}, ${formData.city} - ${formData.zip}`,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.orderId) {
        console.error('Order create error:', data);
        alert('Unable to create order. Please try again.');
        setStep('payment');
        return;
      }

      const options: any = {
        key: RAZORPAY_KEY_ID,
        amount: amountInPaise,
        currency: 'INR',
        name: 'VR Moulds & Crafts',
        description: 'Order Payment',
        order_id: data.orderId,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        notes: {
          shipping_address: `${formData.address}, ${formData.city} - ${formData.zip}`,
        },
        theme: {
          color: '#1f2937',
        },
        handler: function (_response: any) {
          // In production you should verify payment on backend using webhook/signature
          setStep('success');

          setTimeout(() => {
            onSuccess();
            setStep('details');
          }, 4000);
        },
        modal: {
          ondismiss: function () {
            // User closed Razorpay popup
            setStep('payment');
          },
        },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error(err);
      alert('Something went wrong starting the payment. Please try again.');
      setStep('payment');
    }
  };

  const handleRazorpayPayClick = () => {
    // Basic guard – should already be filled from Step 1
    if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.zip) {
      alert('Please fill your shipping details first.');
      setStep('details');
      return;
    }
    openRazorpayCheckout();
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        
        {/* Backdrop */}
        <div 
          className="fixed inset-0 transition-opacity bg-black/60 backdrop-blur-sm" 
          onClick={step === 'processing' || step === 'success' ? undefined : onClose}
        />

        {/* Modal Panel */}
        <div className="inline-block w-full max-w-lg my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-2xl rounded-2xl relative z-10">
          
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-brand-100 bg-brand-50">
            <h3 className="text-xl font-serif font-bold text-brand-900 flex items-center gap-2">
              {step === 'success' ? <ShieldCheck className="text-green-600" /> : <ShieldCheck className="text-brand-600" />}
              {step === 'details' && 'Shipping Details'}
              {step === 'payment' && 'Secure Payment'}
              {step === 'processing' && 'Processing Payment'}
              {step === 'success' && 'Order Confirmed'}
            </h3>
            {step !== 'processing' && step !== 'success' && (
              <button onClick={onClose} className="text-brand-400 hover:text-brand-800 transition-colors">
                <X size={24} />
              </button>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            
            {/* Step 1: Shipping Details */}
            {step === 'details' && (
              <form onSubmit={handleDetailsSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-700 mb-1">Full Name</label>
                    <input 
                      required name="name" type="text" value={formData.name} onChange={handleChange}
                      className="w-full px-4 py-2 bg-white text-black border border-brand-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-700 mb-1">Phone</label>
                    <input 
                      required name="phone" type="tel" value={formData.phone} onChange={handleChange}
                      className="w-full px-4 py-2 bg-white text-black border border-brand-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-700 mb-1">Email</label>
                  <input 
                    required name="email" type="email" value={formData.email} onChange={handleChange}
                    className="w-full px-4 py-2 bg-white text-black border border-brand-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-700 mb-1">Address</label>
                  <input 
                    required name="address" type="text" value={formData.address} onChange={handleChange}
                    className="w-full px-4 py-2 bg-white text-black border border-brand-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                    placeholder="Street, House No."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-700 mb-1">City</label>
                    <input 
                      required name="city" type="text" value={formData.city} onChange={handleChange}
                      className="w-full px-4 py-2 bg-white text-black border border-brand-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-700 mb-1">Pincode</label>
                    <input 
                      required name="zip" type="text" value={formData.zip} onChange={handleChange}
                      className="w-full px-4 py-2 bg-white text-black border border-brand-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-100 flex justify-between items-center">
                  <div>
                    <span className="text-sm text-brand-500">Total Amount:</span>
                    <div className="text-2xl font-bold text-brand-900">₹{total.toFixed(2)}</div>
                  </div>
                  <button 
                    type="submit" 
                    className="bg-brand-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-brand-900 transition-colors shadow-lg"
                  >
                    Next
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Payment Method */}
            {step === 'payment' && (
              <div className="space-y-6">
                <div className="bg-brand-50 p-4 rounded-lg border border-brand-100 text-center">
                  <p className="text-sm text-brand-600 mb-1">Total Amount to Pay</p>
                  <p className="text-4xl font-serif font-bold text-brand-900">
                    ₹{total.toFixed(2)}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-gray-600 text-center">
                    You’ll be redirected to Razorpay&apos;s secure payment gateway to complete your order.
                  </p>
                  
                  <button
                    onClick={handleRazorpayPayClick}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-brand-900 text-white rounded-lg shadow-lg hover:bg-brand-800 active:bg-brand-950 transition-all group"
                  >
                    <span>Pay securely with</span>
                    <span className="font-bold italic text-xl">Razorpay</span>
                    <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <div className="flex justify-center mt-2">
                    <span className="text-xs text-green-600 inline-flex items-center gap-1 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                      <ShieldCheck size={12} /> Secure UPI / Card / Netbanking via Razorpay
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-brand-100 flex justify-start">
                  <button
                    onClick={() => setStep('details')}
                    className="text-sm text-brand-500 hover:text-brand-800 underline"
                  >
                    &larr; Edit shipping details
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Processing */}
            {step === 'processing' && (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ExternalLink size={20} className="text-brand-600" />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-brand-900 mb-2">Opening payment gateway...</h4>
                <p className="text-brand-500">
                  Please wait while we connect you to Razorpay&apos;s secure checkout.
                </p>
              </div>
            )}

            {/* Step 4: Success */}
            {step === 'success' && (
              <div className="py-8 flex flex-col items-center justify-center text-center animate-fade-in-up">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <Truck size={40} />
                </div>
                <h4 className="text-2xl font-serif font-bold text-brand-900 mb-2">Order Confirmed!</h4>
                <p className="text-brand-600 mb-6 max-w-xs mx-auto">
                  Thank you, <span className="font-bold">{formData.name}</span>! We have received your order details.
                </p>
                <div className="text-xs text-brand-400">Closing window...</div>
              </div>
            )}

          </div>
          
          {/* Footer - Secure Badge */}
          <div className="bg-brand-50 px-6 py-3 border-t border-brand-100 flex items-center justify-center gap-2 text-xs text-brand-400">
            <ShieldCheck size={14} /> 
            <span>Verified Secure Payment via Razorpay</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
