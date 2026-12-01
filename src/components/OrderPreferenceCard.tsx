import React, { useState, useEffect } from 'react';
import {
  X,
  Bike,
  ShoppingBag,
  ArrowRight,
  Clock,
  Store,
  MapPin,
  CheckCircle2,
  User,
  Phone,
  Building2,
  LogIn,
  ChevronLeft,
} from 'lucide-react';
import { OrderMode, OrderPreference } from '../types';

interface OrderPreferenceCardProps {
  isOpen: boolean;
  onClose: () => void;
  savedPreference: OrderPreference | null;
  onSavePreference: (pref: OrderPreference) => void;
}

const PICKUP_OUTLETS = [
  {
    id: 'lahore-dha',
    name: 'Lahore — DHA Phase 5 Flagship Outlet',
    address: 'Plot 42, CCA Sector C, DHA Phase 5, Lahore',
    hours: 'Open 24/7 · Ready in ~20 mins',
  },
  {
    id: 'karachi-clifton',
    name: 'Karachi — Clifton Block 4 Store',
    address: 'Marine Promenade, Block 4 Clifton, Karachi',
    hours: 'Open 24/7 · Ready in ~25 mins',
  },
  {
    id: 'islamabad-f7',
    name: 'Islamabad — F-7 Markaz Jinnah Super',
    address: 'Shop 12, Ground Floor, F-7 Markaz, Islamabad',
    hours: 'Open 24/7 · Ready in ~20 mins',
  },
];

const SAVED_ADDRESSES = [
  {
    label: 'Home',
    customerName: 'Ali Hamza',
    phone: '+92 300 4512890',
    city: 'Lahore',
    address: 'House 18-B, Street 4, Gulberg III',
    landmark: 'Near Liberty Roundabout',
  },
  {
    label: 'Office',
    customerName: 'Ali Hamza',
    phone: '+92 321 9841204',
    city: 'Karachi',
    address: 'Suite 402, Emerald Tower, Clifton Block 5',
    landmark: 'Opposite Dolmen Mall',
  },
];

export const OrderPreferenceCard: React.FC<OrderPreferenceCardProps> = ({
  isOpen,
  onClose,
  savedPreference,
  onSavePreference,
}) => {
  const [selectedMode, setSelectedMode] = useState<OrderMode | null>(
    savedPreference?.mode ?? null
  );
  const [showLoginView, setShowLoginView] = useState(false);

  // Fillable form fields
  const [customerName, setCustomerName] = useState(savedPreference?.customerName || '');
  const [phone, setPhone] = useState(savedPreference?.phone || '');
  const [city, setCity] = useState(savedPreference?.city || 'Lahore');
  const [address, setAddress] = useState(savedPreference?.address || '');
  const [landmark, setLandmark] = useState(savedPreference?.landmark || '');
  const [pickupOutlet, setPickupOutlet] = useState(
    savedPreference?.pickupOutlet || PICKUP_OUTLETS[0].name
  );
  const [pickupTime, setPickupTime] = useState(
    savedPreference?.pickupTime || 'Ready in ~20-30 mins'
  );

  // Login / quick lookup fields
  const [loginContact, setLoginContact] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(false);

  useEffect(() => {
    if (savedPreference) {
      setSelectedMode(savedPreference.mode);
      setCustomerName(savedPreference.customerName);
      setPhone(savedPreference.phone);
      setCity(savedPreference.city);
      setAddress(savedPreference.address);
      setLandmark(savedPreference.landmark || '');
      if (savedPreference.pickupOutlet) setPickupOutlet(savedPreference.pickupOutlet);
      if (savedPreference.pickupTime) setPickupTime(savedPreference.pickupTime);
    }
  }, [savedPreference]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectMode = (mode: OrderMode) => {
    setSelectedMode(mode);
    setShowLoginView(false);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMode) return;

    const chosenOutletObj = PICKUP_OUTLETS.find((o) => o.name === pickupOutlet);

    const payload: OrderPreference = {
      mode: selectedMode,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city:
        selectedMode === 'pickup'
          ? pickupOutlet.split('—')[0].trim()
          : city.trim(),
      address:
        selectedMode === 'pickup'
          ? chosenOutletObj?.address || pickupOutlet
          : address.trim(),
      landmark: selectedMode === 'delivery' ? landmark.trim() : undefined,
      pickupOutlet: selectedMode === 'pickup' ? pickupOutlet : undefined,
      pickupTime: selectedMode === 'pickup' ? pickupTime : undefined,
      savedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    onSavePreference(payload);
    onClose();
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginContact.trim()) return;
    setLoggedInUser(true);
  };

  const handleUseSavedAddress = (saved: (typeof SAVED_ADDRESSES)[0]) => {
    setSelectedMode('delivery');
    setCustomerName(saved.customerName);
    setPhone(saved.phone);
    setCity(saved.city);
    setAddress(saved.address);
    setLandmark(saved.landmark);
    setShowLoginView(false);
  };

  return (
    <div
      id="order-location-card"
      role="dialog"
      aria-modal="true"
      aria-label="Order Mode and Location Notification"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/45 backdrop-blur-[2px] overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-white rounded-[28px] border border-neutral-200/90 shadow-[0_24px_70px_rgba(0,0,0,0.22)] p-5 sm:p-8 my-auto max-h-[92vh] overflow-y-auto animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-300"
      >
        {/* Top Row: OPEN 24/7 Pill + Close Button */}
        <div className="flex items-center justify-between gap-4 mb-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-extrabold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
            <span>OPEN 24/7</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] text-neutral-700 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 cursor-pointer"
            aria-label="Dismiss notification"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Heading & Subtitle */}
        {!showLoginView ? (
          <>
            <div className="mb-6">
              <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight leading-[1.12] font-display max-w-md">
                How would you like your order?
              </h2>
              <p className="text-neutral-500 text-sm sm:text-base font-medium mt-2">
                Choose one to set your location.
              </p>
            </div>

            {/* Two Side-by-Side Selection Cards matching reference image */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Delivery */}
              <button
                type="button"
                onClick={() => handleSelectMode('delivery')}
                className={`group rounded-2xl p-5 sm:p-6 text-left transition-all duration-200 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  selectedMode === 'delivery'
                    ? 'bg-amber-50/70 border-2 border-red-600 shadow-md'
                    : 'bg-[#FAFAFA] hover:bg-white border-neutral-200/90 hover:border-amber-400 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-center text-neutral-900">
                    <Bike className="w-6 h-6 stroke-[2]" />
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      selectedMode === 'delivery'
                        ? 'text-red-600 translate-x-0.5'
                        : 'text-neutral-400 group-hover:text-neutral-800 group-hover:translate-x-0.5'
                    }`}
                  />
                </div>

                <h3 className="text-xl font-black text-neutral-950 mt-5 font-display">
                  Delivery
                </h3>
                <p className="text-sm text-neutral-500 font-medium mt-0.5">
                  Fresh kicks at your door
                </p>

                <div className="mt-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-neutral-200 text-xs font-bold text-neutral-800 shadow-2xs">
                    <Clock className="w-3.5 h-3.5 text-neutral-700" />
                    <span>~30 mins</span>
                  </span>
                </div>
              </button>

              {/* Card 2: Pickup */}
              <button
                type="button"
                onClick={() => handleSelectMode('pickup')}
                className={`group rounded-2xl p-5 sm:p-6 text-left transition-all duration-200 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  selectedMode === 'pickup'
                    ? 'bg-amber-50/70 border-2 border-red-600 shadow-md'
                    : 'bg-[#FAFAFA] hover:bg-white border-neutral-200/90 hover:border-amber-400 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-200/80 shadow-xs flex items-center justify-center text-neutral-900">
                    <ShoppingBag className="w-6 h-6 stroke-[2]" />
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      selectedMode === 'pickup'
                        ? 'text-red-600 translate-x-0.5'
                        : 'text-neutral-400 group-hover:text-neutral-800 group-hover:translate-x-0.5'
                    }`}
                  />
                </div>

                <h3 className="text-xl font-black text-neutral-950 mt-5 font-display">
                  Pickup
                </h3>
                <p className="text-sm text-neutral-500 font-medium mt-0.5">
                  Collect from a nearby outlet
                </p>

                <div className="mt-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-neutral-200 text-xs font-bold text-neutral-800 shadow-2xs">
                    <Store className="w-3.5 h-3.5 text-neutral-700" />
                    <span>Skip the wait</span>
                  </span>
                </div>
              </button>
            </div>

            {/* Interactive Fillable Section when user chooses Delivery or Pickup */}
            {selectedMode && (
              <form
                onSubmit={handleSubmitForm}
                className="mt-6 pt-6 border-t border-neutral-200 space-y-4 animate-in fade-in duration-200"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-black text-neutral-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-red-600" />
                    <span>
                      {selectedMode === 'delivery'
                        ? 'Fill Your Delivery Address Details'
                        : 'Fill Your Store Pickup Details'}
                    </span>
                  </h4>
                  <button
                    type="button"
                    onClick={() => setSelectedMode(null)}
                    className="text-xs font-bold text-neutral-500 hover:text-neutral-900 underline cursor-pointer"
                  >
                    Clear choice
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="pref-name"
                      className="text-xs font-extrabold text-neutral-800 block mb-1.5"
                    >
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                      <input
                        id="pref-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Bilal Ahmed"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-300 text-sm font-bold text-neutral-900 focus:bg-white focus:border-red-600 focus:outline-none placeholder:text-neutral-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="pref-phone"
                      className="text-xs font-extrabold text-neutral-800 block mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                      <input
                        id="pref-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +92 300 1234567"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-300 text-sm font-bold text-neutral-900 focus:bg-white focus:border-red-600 focus:outline-none placeholder:text-neutral-400"
                      />
                    </div>
                  </div>
                </div>

                {selectedMode === 'delivery' ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label
                          htmlFor="pref-city"
                          className="text-xs font-extrabold text-neutral-800 block mb-1.5"
                        >
                          City *
                        </label>
                        <div className="relative">
                          <Building2 className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                          <select
                            id="pref-city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-300 text-sm font-bold text-neutral-900 focus:bg-white focus:border-red-600 focus:outline-none"
                          >
                            <option value="Lahore">Lahore</option>
                            <option value="Karachi">Karachi</option>
                            <option value="Islamabad">Islamabad</option>
                            <option value="Rawalpindi">Rawalpindi</option>
                            <option value="Faisalabad">Faisalabad</option>
                            <option value="Multan">Multan</option>
                            <option value="Peshawar">Peshawar</option>
                            <option value="Other">Other City</option>
                          </select>
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="pref-address"
                          className="text-xs font-extrabold text-neutral-800 block mb-1.5"
                        >
                          Complete Delivery Address (House / Street / Sector) *
                        </label>
                        <input
                          id="pref-address"
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="e.g. House 24, Street 7, DHA Phase 4"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-300 text-sm font-bold text-neutral-900 focus:bg-white focus:border-red-600 focus:outline-none placeholder:text-neutral-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="pref-landmark"
                        className="text-xs font-extrabold text-neutral-800 block mb-1.5"
                      >
                        Nearby Landmark / Rider Instructions (Optional)
                      </label>
                      <input
                        id="pref-landmark"
                        type="text"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder="e.g. Opposite Main Park Gate, call on arrival"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-300 text-sm font-bold text-neutral-900 focus:bg-white focus:border-red-600 focus:outline-none placeholder:text-neutral-400"
                      />
                    </div>
                  </>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="pref-outlet"
                        className="text-xs font-extrabold text-neutral-800 block mb-1.5"
                      >
                        Choose Outlet Location *
                      </label>
                      <select
                        id="pref-outlet"
                        value={pickupOutlet}
                        onChange={(e) => setPickupOutlet(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-300 text-sm font-bold text-neutral-900 focus:bg-white focus:border-red-600 focus:outline-none"
                      >
                        {PICKUP_OUTLETS.map((outlet) => (
                          <option key={outlet.id} value={outlet.name}>
                            {outlet.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="pref-time"
                        className="text-xs font-extrabold text-neutral-800 block mb-1.5"
                      >
                        Preferred Pickup Time *
                      </label>
                      <select
                        id="pref-time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-300 text-sm font-bold text-neutral-900 focus:bg-white focus:border-red-600 focus:outline-none"
                      >
                        <option value="Ready in ~20-30 mins">Ready in ~20-30 mins</option>
                        <option value="Today Afternoon (2 PM - 5 PM)">Today Afternoon (2 PM - 5 PM)</option>
                        <option value="Today Evening (6 PM - 10 PM)">Today Evening (6 PM - 10 PM)</option>
                        <option value="Tomorrow Morning">Tomorrow Morning</option>
                      </select>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-golden-red w-full py-3.5 px-6 rounded-xl text-sm font-black flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {selectedMode === 'delivery'
                      ? 'Save Delivery Location'
                      : 'Confirm Outlet Pickup'}
                  </span>
                </button>
              </form>
            )}

            {/* Bottom Login Prompt matching reference image */}
            <p className="text-center text-sm text-neutral-500 font-medium mt-6">
              Ordered before?{' '}
              <button
                type="button"
                onClick={() => setShowLoginView(true)}
                className="font-black text-neutral-950 underline decoration-[#F59E0B] decoration-2 underline-offset-4 hover:text-red-600 transition-colors cursor-pointer"
              >
                Log in
              </button>{' '}
              to use saved addresses.
            </p>
          </>
        ) : (
          /* Quick Login & Saved Addresses View inside Card */
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowLoginView(false)}
                className="inline-flex items-center gap-1 text-xs font-black text-neutral-600 hover:text-neutral-950 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            </div>

            <div>
              <h3 className="text-2xl font-black text-neutral-950 font-display">
                Sign in for saved addresses
              </h3>
              <p className="text-sm text-neutral-500 font-medium mt-1">
                Enter your phone number or email to fill your saved delivery location quickly.
              </p>
            </div>

            {!loggedInUser ? (
              <form onSubmit={handleLoginSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="login-contact"
                    className="text-xs font-extrabold text-neutral-800 block mb-1.5"
                  >
                    Phone Number or Email *
                  </label>
                  <input
                    id="login-contact"
                    type="text"
                    required
                    value={loginContact}
                    onChange={(e) => setLoginContact(e.target.value)}
                    placeholder="e.g. +92 300 4512890 or name@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-300 text-sm font-bold text-neutral-900 focus:bg-white focus:border-red-600 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-golden-red w-full py-3 rounded-xl text-sm font-black flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Load Saved Addresses</span>
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <p className="text-xs font-extrabold text-emerald-700">
                  Signed in as {loginContact} — choose a saved address to fill:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SAVED_ADDRESSES.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleUseSavedAddress(item)}
                      className="text-left p-4 rounded-2xl bg-[#FAFAFA] hover:bg-amber-50 border border-neutral-200 hover:border-red-600 transition-all cursor-pointer"
                    >
                      <span className="text-xs font-black uppercase text-red-600 block">
                        {item.label} · {item.city}
                      </span>
                      <p className="text-sm font-black text-neutral-950 mt-1">
                        {item.customerName}
                      </p>
                      <p className="text-xs text-neutral-600 font-medium mt-0.5">
                        {item.address}
                      </p>
                      <p className="text-xs text-neutral-500 font-mono mt-1">
                        {item.phone}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
