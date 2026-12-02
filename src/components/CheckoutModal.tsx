import React, { useState, useEffect } from 'react';
import { X, CheckCircle, ShieldCheck, Truck, CreditCard, Banknote, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Currency, OrderDetails, OrderPreference } from '../types';
import { formatCurrency, USD_TO_PKR } from '../data/products';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  currency: Currency;
  orderPreference?: OrderPreference | null;
  onOrderComplete: (order: OrderDetails) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  currency,
  orderPreference,
  onOrderComplete,
}) => {
  const [name, setName] = useState(orderPreference?.customerName || '');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState(orderPreference?.phone || '');
  const [address, setAddress] = useState(orderPreference?.address || '');
  const [city, setCity] = useState(orderPreference?.city || (currency === 'PKR' ? 'Karachi' : 'New York'));
  const [country, setCountry] = useState(orderPreference ? 'Pakistan' : (currency === 'PKR' ? 'Pakistan' : 'United States'));
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'jazzcash' | 'easypaisa' | 'paypal'>(
    currency === 'PKR' ? 'cod' : 'card'
  );
  const [submittedOrder, setSubmittedOrder] = useState<OrderDetails | null>(null);

  useEffect(() => {
    if (orderPreference) {
      setName(orderPreference.customerName);
      setPhone(orderPreference.phone);
      setAddress(orderPreference.address);
      setCity(orderPreference.city);
      setCountry('Pakistan');
    }
  }, [orderPreference, isOpen]);

  if (!isOpen) return null;

  const subtotalUSD = cart.reduce((sum, item) => sum + item.product.priceUSD * item.qty, 0);
  const shippingUSD = orderPreference?.mode === 'pickup' ? 0 : subtotalUSD >= 200 ? 0 : 15;
  const totalUSD = subtotalUSD + shippingUSD;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const orderId = `NK-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: OrderDetails = {
      orderId,
      customerName: name,
      email,
      phone,
      address,
      city,
      country,
      orderMode: orderPreference?.mode || 'delivery',
      pickupOutlet: orderPreference?.pickupOutlet,
      paymentMethod,
      currency,
      items: [...cart],
      subtotal: currency === 'PKR' ? Math.round(subtotalUSD * USD_TO_PKR) : subtotalUSD,
      shipping: currency === 'PKR' ? Math.round(shippingUSD * USD_TO_PKR) : shippingUSD,
      total: currency === 'PKR' ? Math.round(totalUSD * USD_TO_PKR) : totalUSD,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setSubmittedOrder(newOrder);
    onOrderComplete(newOrder);

    // Fire celebration confetti in golden, blue, red, white
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#1d4ed8', '#dc2626', '#ffffff'],
      });
    } catch {
      // safe fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div
        className="bg-white max-w-2xl w-full rounded-3xl border-4 border-blue-800 shadow-2xl relative overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b-2 border-blue-900 flex items-center justify-between bg-[#fed828]">
          <div className="flex items-center space-x-2">
            <span className="text-xl">👟</span>
            <h3 className="text-xl font-black text-black font-display">
              {submittedOrder ? 'Order Confirmed' : 'Checkout & Delivery'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-black hover:text-red-600 p-2 rounded-lg hover:bg-amber-300 transition-colors font-black cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {submittedOrder ? (
          /* Confirmation Receipt View */
          <div className="p-6 sm:p-8 space-y-6 text-center bg-white">
            <div className="w-16 h-16 rounded-full bg-blue-100 border-2 border-blue-700 text-red-600 mx-auto flex items-center justify-center shadow-lg">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-mono font-black text-red-600 uppercase tracking-wider block">
                Order Reference #{submittedOrder.orderId}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-black mt-1 font-display">
                Thank You, {submittedOrder.customerName}!
              </h2>
              <p className="text-xs sm:text-sm font-bold text-black mt-2 max-w-md mx-auto">
                Your footwear order is confirmed and QC-assigned. Use reference{' '}
                <strong className="text-red-600 font-mono">{submittedOrder.orderId}</strong>{' '}
                in our Order Tracker anytime.
              </p>
            </div>

            {/* Receipt Summary Box */}
            <div className="bg-amber-50 rounded-2xl p-4 sm:p-5 border-2 border-blue-800 text-left space-y-3 font-mono text-xs font-black">
              <div className="flex justify-between pb-2 border-b border-blue-900/20 text-black">
                <span>Estimated Delivery</span>
                <span className="text-red-600 font-bold">
                  {submittedOrder.country.toLowerCase().includes('pakistan') ? '2-4 Days (Express Courier)' : '5-7 Days (DHL Express)'}
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-blue-900/20 text-black">
                <span>Destination</span>
                <span className="text-black truncate max-w-xs">
                  {submittedOrder.address}, {submittedOrder.city}, {submittedOrder.country}
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-blue-900/20 text-black">
                <span>Payment Mode</span>
                <span className="text-red-600 uppercase font-black">
                  {submittedOrder.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between text-sm pt-1 font-black">
                <span className="text-black">Amount Total</span>
                <span className="text-red-600 text-base tabular-nums">
                  {currency === 'PKR'
                    ? `Rs. ${submittedOrder.total.toLocaleString()}`
                    : `$${submittedOrder.total.toFixed(2)}`}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-black text-sm rounded-xl shadow-xl border-2 border-amber-400 transition-all cursor-pointer"
            >
              Continue Shopping Shoes
            </button>
          </div>
        ) : (
          /* Checkout Input Form View */
          <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-6 bg-white">
            
            {/* Quick Order Summary Snippet */}
            <div className="bg-amber-50 p-4 rounded-2xl border-2 border-blue-800 flex justify-between items-center text-xs">
              <div>
                <span className="text-black block font-mono font-black">Bag Items ({cart.length})</span>
                <span className="text-black font-bold">{cart.map((c) => c.product.name).slice(0, 2).join(', ')}{cart.length > 2 ? ` + ${cart.length - 2} more` : ''}</span>
              </div>
              <div className="text-right">
                <span className="text-black block font-mono font-black">Total Due</span>
                <span className="text-lg font-black text-red-600 font-mono tabular-nums">
                  {formatCurrency(totalUSD, currency)}
                </span>
              </div>
            </div>

            {/* Shipping Details */}
            <div className="space-y-4">
              <h4 className="text-sm font-black text-black font-mono uppercase tracking-wider flex items-center gap-2">
                <Truck className="w-4 h-4 text-red-600" />
                <span>1. Shipping & Contact Information</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-black font-black block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tariq Mehmood"
                    className="w-full bg-amber-50 text-black font-bold p-2.5 rounded-xl border-2 border-blue-800/40 focus:border-blue-700 outline-none placeholder:text-black/50"
                  />
                </div>
                <div>
                  <label className="text-black font-black block mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +92 300 1234567"
                    className="w-full bg-amber-50 text-black font-bold p-2.5 rounded-xl border-2 border-blue-800/40 focus:border-blue-700 outline-none placeholder:text-black/50"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="text-black font-black block mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. customer@example.com"
                  className="w-full bg-amber-50 text-black font-bold p-2.5 rounded-xl border-2 border-blue-800/40 focus:border-blue-700 outline-none placeholder:text-black/50"
                />
              </div>

              <div className="text-xs">
                <label className="text-black font-black block mb-1">Street Address / House No. *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. House 14, Street 5, Phase 4 DHA"
                  className="w-full bg-amber-50 text-black font-bold p-2.5 rounded-xl border-2 border-blue-800/40 focus:border-blue-700 outline-none placeholder:text-black/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-black font-black block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lahore / Karachi / Islamabad"
                    className="w-full bg-amber-50 text-black font-bold p-2.5 rounded-xl border-2 border-blue-800/40 focus:border-blue-700 outline-none placeholder:text-black/50"
                  />
                </div>
                <div>
                  <label className="text-black font-black block mb-1">Country *</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. Pakistan or USA"
                    className="w-full bg-amber-50 text-black font-bold p-2.5 rounded-xl border-2 border-blue-800/40 focus:border-blue-700 outline-none placeholder:text-black/50"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-black text-black font-mono uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-red-600" />
                <span>2. Payment Option</span>
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 rounded-xl border-2 text-center font-black transition-all cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-amber-400 bg-blue-700 text-white shadow'
                      : 'border-blue-800/40 bg-amber-50 text-black hover:bg-amber-100'
                  }`}
                >
                  <Banknote className="w-4 h-4 mx-auto mb-1" />
                  <span>Cash on Delivery</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border-2 text-center font-black transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-amber-400 bg-blue-700 text-white shadow'
                      : 'border-blue-800/40 bg-amber-50 text-black hover:bg-amber-100'
                  }`}
                >
                  <CreditCard className="w-4 h-4 mx-auto mb-1" />
                  <span>Debit / Visa</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('easypaisa')}
                  className={`p-3 rounded-xl border-2 text-center font-black transition-all cursor-pointer ${
                    paymentMethod === 'easypaisa'
                      ? 'border-amber-400 bg-blue-700 text-white shadow'
                      : 'border-blue-800/40 bg-amber-50 text-black hover:bg-amber-100'
                  }`}
                >
                  <span className="block font-black text-sm">EP</span>
                  <span>EasyPaisa</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('jazzcash')}
                  className={`p-3 rounded-xl border-2 text-center font-black transition-all cursor-pointer ${
                    paymentMethod === 'jazzcash'
                      ? 'border-amber-400 bg-blue-700 text-white shadow'
                      : 'border-blue-800/40 bg-amber-50 text-black hover:bg-amber-100'
                  }`}
                >
                  <span className="block font-black text-sm">JC</span>
                  <span>JazzCash</span>
                </button>
              </div>

              {paymentMethod === 'cod' && (
                <p className="text-[11px] font-bold text-black bg-amber-100 p-2.5 rounded-xl border border-blue-800/40">
                  💡 <strong>Cash on Delivery (COD)</strong>: Pay in cash directly to the courier rider upon delivery at your doorstep anywhere in Pakistan.
                </p>
              )}
            </div>

            {/* Buyer Protection Trust Line */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-black text-black/80 bg-blue-50 py-2.5 px-3 rounded-xl border border-blue-800/30">
              <span>256-Bit Encrypted</span>
              <span>·</span>
              <span>Open-Parcel Inspection Allowed</span>
              <span>·</span>
              <span>7-Day Free Size Exchange</span>
            </div>

            {/* Submit Action Button in Blue & Gold */}
            <button
              type="submit"
              className="w-full py-4 bg-blue-700 hover:bg-blue-800 text-white font-black text-sm rounded-xl shadow-xl border-2 border-amber-400 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Confirm Footwear Order · {formatCurrency(totalUSD, currency)}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
