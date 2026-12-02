import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  MessageSquare,
  Images,
  Plus,
  Trash2,
  CheckCircle2,
  Lock,
  Unlock,
  Search,
  RotateCcw,
  Truck,
  ArrowLeft,
  DollarSign,
  AlertCircle,
  User,
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { verifyAdminCredentials } from '../lib/adminAuth';
import {
  Product,
  Currency,
  OrderDetails,
  HeroSlide,
  ServiceBooking,
  ContactInquiry,
  PageType,
  Gender,
  Category,
} from '../types';
import { formatCurrency, USD_TO_PKR } from '../data/products';

interface AdminPageProps {
  currency: Currency;
  products: Product[];
  orders: OrderDetails[];
  heroSlides: HeroSlide[];
  serviceBookings: ServiceBooking[];
  contactInquiries: ContactInquiry[];
  onNavigatePage: (page: PageType) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (productId: string, updates: Partial<Product>) => void;
  onDeleteProduct: (productId: string) => void;
  onResetCatalog: () => void;
  onUpdateOrderStage: (orderId: string, stage: 0 | 1 | 2 | 3) => void;
  onToggleBookingStatus: (bookingId: string) => void;
  onToggleInquiryStatus: (inquiryId: string) => void;
  onAddHeroSlide: (url: string, alt: string) => void;
  onRemoveHeroSlide: (slideId: string) => void;
  onResetHeroSlides: () => void;
}

type AdminTab = 'orders' | 'inventory' | 'inquiries' | 'slider';

const STAGE_LABELS: Record<number, string> = {
  0: 'Order Confirmed',
  1: '18-Point QC Passed',
  2: 'Courier Dispatched',
  3: 'Out for Delivery',
};

export const AdminPage: React.FC<AdminPageProps> = ({
  currency,
  products,
  orders,
  heroSlides,
  serviceBookings,
  contactInquiries,
  onNavigatePage,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetCatalog,
  onUpdateOrderStage,
  onToggleBookingStatus,
  onToggleInquiryStatus,
  onAddHeroSlide,
  onRemoveHeroSlide,
  onResetHeroSlides,
}) => {
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_SECONDS = 30;
  const IDLE_LOCK_MS = 15 * 60 * 1000;

  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [isLocked, setIsLocked] = useState(true);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [authError, setAuthError] = useState('');

  // Inventory search & filters
  const [invSearch, setInvSearch] = useState('');
  const [invGenderFilter, setInvGenderFilter] = useState<'all' | Gender>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  // Add New Product state
  const [newName, setNewName] = useState('');
  const [newGender, setNewGender] = useState<Gender>('men');
  const [newCategory, setNewCategory] = useState<Category>('sports');
  const [newSubcategory, setNewSubcategory] = useState('Sneakers & Casuals');
  const [newPriceUSD, setNewPriceUSD] = useState('140');
  const [newBadge, setNewBadge] = useState('NEW DROP');
  const [newImage, setNewImage] = useState(
    'https://i.pinimg.com/736x/4a/af/83/4aaf834462b05bbb04a350b8aca50559.jpg'
  );
  const [newDesc, setNewDesc] = useState('');

  // Hero Slide input state
  const [slideUrl, setSlideUrl] = useState('');
  const [slideAlt, setSlideAlt] = useState('');

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => {
        if (prev <= 1) {
          setFailedAttempts(0);
          setAuthError('');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  useEffect(() => {
    if (isLocked) return;
    let idleTimer: number;
    const resetIdleTimer = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setIsLocked(true);
        setUsernameInput('');
        setPasswordInput('');
      }, IDLE_LOCK_MS);
    };
    const events: (keyof WindowEventMap)[] = ['mousemove', 'keydown', 'click', 'scroll'];
    events.forEach((evt) => window.addEventListener(evt, resetIdleTimer));
    resetIdleTimer();
    return () => {
      window.clearTimeout(idleTimer);
      events.forEach((evt) => window.removeEventListener(evt, resetIdleTimer));
    };
  }, [isLocked, IDLE_LOCK_MS]);

  const handleLockConsole = () => {
    setIsLocked(true);
    setUsernameInput('');
    setPasswordInput('');
    setShowPassword(false);
    setAuthError('');
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cooldownSeconds > 0 || isVerifying) return;

    const cleanUser = usernameInput.trim();
    if (!cleanUser || !passwordInput) {
      setAuthError('Please enter both admin username and lock code.');
      return;
    }

    setIsVerifying(true);
    setAuthError('');

    const isValid = await verifyAdminCredentials(cleanUser, passwordInput);
    setIsVerifying(false);

    if (isValid) {
      setIsLocked(false);
      setUsernameInput('');
      setPasswordInput('');
      setShowPassword(false);
      setFailedAttempts(0);
      setCooldownSeconds(0);
      setAuthError('');
    } else {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      setPasswordInput('');
      if (nextAttempts >= MAX_ATTEMPTS) {
        setCooldownSeconds(LOCKOUT_SECONDS);
        setAuthError(
          `Security lock triggered after ${MAX_ATTEMPTS} failed attempts. Wait ${LOCKOUT_SECONDS}s.`
        );
      } else {
        const remaining = MAX_ATTEMPTS - nextAttempts;
        setAuthError(
          `Invalid username or lock code. ${remaining} ${
            remaining === 1 ? 'attempt' : 'attempts'
          } remaining.`
        );
      }
    }
  };

  if (isLocked) {
    return (
      <div className="pt-28 pb-20 px-4 max-w-md mx-auto">
        <div className="bg-white rounded-3xl border-4 border-blue-900 shadow-2xl overflow-hidden">
          {/* Strong Royal Blue & Gold Security Header */}
          <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 px-6 py-7 text-center border-b-4 border-amber-400">
            <div className="w-16 h-16 rounded-2xl bg-[#fed828] border-2 border-white text-red-600 mx-auto flex items-center justify-center shadow-lg mb-3">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/90">
              VELTRIX ADMIN GATE
            </p>
            <h1 className="text-2xl font-black text-white font-display mt-1">
              Authorized Access Only
            </h1>
            <p className="text-xs font-bold text-white/80 mt-1">
              Verify your store credentials to unlock the Admin Console.
            </p>
          </div>

          <div className="p-6 sm:p-7 space-y-5">
            <form onSubmit={handleUnlock} className="space-y-4 text-left" noValidate>
              <div>
                <label
                  htmlFor="admin-username"
                  className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
                >
                  Admin Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-black/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-username"
                    type="text"
                    autoComplete="username"
                    disabled={cooldownSeconds > 0 || isVerifying}
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Enter admin username"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-amber-50 border-2 border-blue-900/30 text-sm font-black text-black placeholder:text-black/45 focus:bg-white focus:border-blue-800 focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-lock-code"
                  className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
                >
                  Admin Lock Code
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-black/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-lock-code"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    disabled={cooldownSeconds > 0 || isVerifying}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    onKeyUp={(e) => setCapsLockOn(e.getModifierState('CapsLock'))}
                    placeholder="Enter admin lock code"
                    className="w-full pl-10 pr-11 py-3 rounded-xl bg-amber-50 border-2 border-blue-900/30 text-sm font-black text-black placeholder:text-black/45 focus:bg-white focus:border-blue-800 focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide lock code' : 'Show lock code'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/65 hover:text-red-600 p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {capsLockOn && (
                  <p className="text-[11px] font-black text-red-600 mt-1">
                    Caps Lock is ON
                  </p>
                )}
              </div>

              {cooldownSeconds > 0 && (
                <div className="p-3 rounded-xl bg-amber-100 border-2 border-red-600 text-xs font-black text-red-600 flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Too many failed attempts. Try again in {cooldownSeconds}s.</span>
                </div>
              )}

              {authError && cooldownSeconds === 0 && (
                <div className="p-3 rounded-xl bg-red-50 border-2 border-red-600 text-xs font-black text-red-600 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={cooldownSeconds > 0 || isVerifying}
                className="btn-golden-red w-full py-3.5 rounded-xl text-sm font-black flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isVerifying ? (
                  <>
                    <Lock className="w-4 h-4 animate-pulse" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    <span>Unlock Admin Panel</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-3 border-t-2 border-blue-900/10 flex items-center justify-between gap-2">
              <span className="text-[11px] font-black text-black/65">
                Auto-locks on exit &amp; new tabs
              </span>
              <button
                type="button"
                onClick={() => onNavigatePage('all')}
                className="inline-flex items-center gap-1 text-xs font-black text-red-600 hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Storefront</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // KPI metrics
  const totalRevenueUSD = orders.reduce((acc, order) => {
    const orderUSD =
      order.currency === 'PKR' ? order.total / USD_TO_PKR : order.total;
    return acc + orderUSD;
  }, 0);

  const inStockCount = products.filter((p) => p.inStock).length;
  const openInquiriesCount =
    serviceBookings.filter((b) => b.status === 'Pending').length +
    contactInquiries.filter((m) => m.status === 'New').length;

  const filteredProducts = products.filter((p) => {
    const matchesGender =
      invGenderFilter === 'all' || p.gender === invGenderFilter;
    const q = invSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.subcategory || '').toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q);
    return matchesGender && matchesSearch;
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newImage.trim()) return;
    const price = Math.max(10, Number(newPriceUSD) || 120);

    const created: Product = {
      id: `custom-${Date.now()}`,
      gender: newGender,
      category: newCategory,
      subcategory: newSubcategory.trim() || 'Featured Footwear',
      name: newName.trim(),
      priceUSD: price,
      rating: 5,
      reviewsCount: 1,
      badge: newBadge.trim() || 'NEW DROP',
      image: newImage.trim(),
      desc:
        newDesc.trim() ||
        'Store-verified footwear model engineered for cushioning, durability, and traction.',
      features: [
        '18-Point QC Audited',
        'Reinforced Sole Stitching',
        'Breathable Comfort Lining',
      ],
      sizes:
        newGender === 'women'
          ? [36, 37, 38, 39, 40, 41]
          : newGender === 'boys'
          ? [30, 32, 34, 36, 38]
          : [40, 41, 42, 43, 44, 45],
      inStock: true,
      colorways: ['Signature Edition'],
      glowColor: 'gold',
    };

    onAddProduct(created);
    setNewName('');
    setNewDesc('');
    setShowAddForm(false);
  };

  const handleCreateSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slideUrl.trim()) return;
    onAddHeroSlide(
      slideUrl.trim(),
      slideAlt.trim() || `Featured Shoe Showcase ${heroSlides.length + 1}`
    );
    setSlideUrl('');
    setSlideAlt('');
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b-2 border-blue-900/20">
        <div>
          <button
            type="button"
            onClick={() => onNavigatePage('all')}
            className="inline-flex items-center gap-1.5 text-xs font-black text-red-600 hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Live Storefront</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-800 border-2 border-amber-400 text-amber-300 flex items-center justify-center shadow-md">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-black font-display tracking-tight">
                Store Admin Console
              </h1>
              <p className="text-xs sm:text-sm font-bold text-black/75">
                Manage orders, live catalog inventory, customer inquiries, and hero showcase slides.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleLockConsole}
            className="px-4 py-2.5 rounded-xl bg-[#fed828] border-2 border-blue-900 hover:bg-amber-300 text-xs font-black text-black flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
          >
            <Lock className="w-3.5 h-3.5 text-red-600" />
            <span>Lock Console</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
        <div className="bg-white rounded-2xl p-5 border-2 border-amber-400 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase text-black/70">
              Store Revenue
            </span>
            <DollarSign className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-black tabular-nums font-display">
            {formatCurrency(totalRevenueUSD, currency)}
          </p>
          <span className="text-[11px] font-bold text-red-600 block mt-1">
            Across {orders.length} recorded orders
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border-2 border-blue-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase text-black/70">
              Orders Placed
            </span>
            <ShoppingBag className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-black tabular-nums font-display">
            {orders.length}
          </p>
          <span className="text-[11px] font-bold text-black/75 block mt-1">
            Synced with live Order Tracker
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border-2 border-amber-400 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase text-black/70">
              Catalog Models
            </span>
            <Package className="w-4 h-4 text-black" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-black tabular-nums font-display">
            {products.length}
          </p>
          <span className="text-[11px] font-bold text-red-600 block mt-1">
            {inStockCount} in stock · {products.length - inStockCount} paused
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border-2 border-blue-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase text-black/70">
              Open Inquiries
            </span>
            <MessageSquare className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-black tabular-nums font-display">
            {openInquiriesCount}
          </p>
          <span className="text-[11px] font-bold text-black/75 block mt-1">
            {serviceBookings.length} bookings · {contactInquiries.length} messages
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-blue-950/10 rounded-2xl border-2 border-blue-800/30 mb-8">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'orders'
              ? 'bg-blue-800 text-white border border-amber-400 shadow'
              : 'text-black hover:bg-[#fed828]'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Orders & Dispatch ({orders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'inventory'
              ? 'bg-blue-800 text-white border border-amber-400 shadow'
              : 'text-black hover:bg-[#fed828]'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Inventory ({products.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('inquiries')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'inquiries'
              ? 'bg-blue-800 text-white border border-amber-400 shadow'
              : 'text-black hover:bg-[#fed828]'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>
            Bookings & Messages ({serviceBookings.length + contactInquiries.length})
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('slider')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === 'slider'
              ? 'bg-blue-800 text-white border border-amber-400 shadow'
              : 'text-black hover:bg-[#fed828]'
          }`}
        >
          <Images className="w-4 h-4" />
          <span>Hero Slider ({heroSlides.length})</span>
        </button>
      </div>

      {/* TAB 1: ORDERS & DISPATCH */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-3xl border-2 border-blue-800/30 shadow-lg p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl font-black text-black font-display">
                Customer Orders & QC Tracking Control
              </h2>
              <p className="text-xs font-bold text-black/75 mt-0.5">
                Updating an order's dispatch stage immediately updates the public Order Tracker on the homepage.
              </p>
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-14 bg-amber-50 rounded-2xl border-2 border-amber-300">
              <ShoppingBag className="w-10 h-10 text-red-600 mx-auto mb-3" />
              <h3 className="text-base font-black text-black">No customer orders yet</h3>
              <p className="text-xs font-bold text-black/75 mt-1 max-w-md mx-auto">
                Add any footwear item to your bag and complete Checkout to manage and track live orders here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const stage = order.statusStage ?? 1;
                return (
                  <div
                    key={order.orderId}
                    className="p-5 rounded-2xl bg-amber-50/70 border-2 border-blue-800/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono font-black text-red-600">
                          {order.orderId}
                        </span>
                        <span className="text-xs font-bold text-black/70">
                          · {order.date}
                        </span>
                        <span className="text-xs font-black text-black uppercase">
                          · {order.orderMode === 'pickup' ? 'Store Pickup' : 'Delivery'} ({order.paymentMethod.toUpperCase()})
                        </span>
                      </div>

                      <h4 className="text-base font-black text-black">
                        {order.customerName}{' '}
                        <span className="text-xs font-mono text-black/75">
                          ({order.phone})
                        </span>
                      </h4>

                      <p className="text-xs font-bold text-black/85">
                        {order.address}, {order.city}, {order.country}
                      </p>

                      <p className="text-xs font-bold text-black/75">
                        Items:{' '}
                        {order.items
                          .map(
                            (i) =>
                              `${i.product.name} (EU ${i.selectedSize} × ${i.qty})`
                          )
                          .join(', ')}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
                      <div className="sm:text-right">
                        <span className="text-[11px] font-bold text-black/70 block">
                          Order Total
                        </span>
                        <span className="text-lg font-black text-red-600 font-mono tabular-nums">
                          {order.currency === 'PKR'
                            ? `Rs. ${order.total.toLocaleString()}`
                            : `$${order.total.toFixed(2)}`}
                        </span>
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase text-black/70 block mb-1">
                          Dispatch Stage
                        </label>
                        <select
                          value={stage}
                          onChange={(e) =>
                            onUpdateOrderStage(
                              order.orderId,
                              Number(e.target.value) as 0 | 1 | 2 | 3
                            )
                          }
                          className="px-3 py-2 rounded-xl bg-white border-2 border-blue-800/40 text-xs font-black text-black focus:border-blue-700 focus:outline-none cursor-pointer"
                        >
                          {Object.entries(STAGE_LABELS).map(([val, label]) => (
                            <option key={val} value={val}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PRODUCTS & INVENTORY */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="bg-white rounded-3xl border-2 border-blue-800/30 shadow-lg p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-black/60 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={invSearch}
                  onChange={(e) => setInvSearch(e.target.value)}
                  placeholder="Search shoe name, SKU, or category..."
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 text-xs sm:text-sm font-bold text-black placeholder:text-black/50 focus:bg-white focus:border-blue-700 focus:outline-none"
                />
              </div>

              <select
                value={invGenderFilter}
                onChange={(e) =>
                  setInvGenderFilter(e.target.value as 'all' | Gender)
                }
                className="px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 text-xs font-black text-black focus:border-blue-700 focus:outline-none"
              >
                <option value="all">All Departments ({products.length})</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="boys">Boys</option>
                <option value="unisex">Unisex / Sports</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onResetCatalog}
                className="px-4 py-2.5 rounded-xl bg-[#fed828] border border-blue-900 hover:bg-amber-300 text-xs font-black text-black flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAddForm(!showAddForm)}
                className="btn-golden-red px-5 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{showAddForm ? 'Close Form' : 'Add New Shoe'}</span>
              </button>
            </div>
          </div>

          {/* Add New Shoe Form */}
          {showAddForm && (
            <form
              onSubmit={handleCreateProduct}
              className="bg-white rounded-3xl border-2 border-amber-400 shadow-xl p-6 sm:p-8 space-y-4"
            >
              <h3 className="text-lg font-black text-black font-display">
                Publish New Footwear Model to Storefront
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="font-black text-black block mb-1">
                    Shoe Model Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Apex Carbon Pro Runner"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 font-bold text-black placeholder:text-black/50 focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-black text-black block mb-1">
                    Department *
                  </label>
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as Gender)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 font-bold text-black focus:bg-white focus:border-blue-700 focus:outline-none"
                  >
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="boys">Boys</option>
                    <option value="unisex">Unisex / Sports</option>
                  </select>
                </div>

                <div>
                  <label className="font-black text-black block mb-1">
                    Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as Category)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 font-bold text-black focus:bg-white focus:border-blue-700 focus:outline-none"
                  >
                    <option value="sports">Sports</option>
                    <option value="casual">Casual</option>
                    <option value="formal">Formal</option>
                    <option value="fancy">Fancy</option>
                  </select>
                </div>

                <div>
                  <label className="font-black text-black block mb-1">
                    Subcategory
                  </label>
                  <input
                    type="text"
                    value={newSubcategory}
                    onChange={(e) => setNewSubcategory(e.target.value)}
                    placeholder="e.g. Football Cleats"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 font-bold text-black placeholder:text-black/50 focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-black text-black block mb-1">
                    Price (USD) *
                  </label>
                  <input
                    type="number"
                    min="10"
                    required
                    value={newPriceUSD}
                    onChange={(e) => setNewPriceUSD(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 font-bold text-black focus:bg-white focus:border-blue-700 focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label className="font-black text-black block mb-1">
                    Status Tag
                  </label>
                  <input
                    type="text"
                    value={newBadge}
                    onChange={(e) => setNewBadge(e.target.value)}
                    placeholder="e.g. NEW DROP"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 font-bold text-black placeholder:text-black/50 focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-black text-black block mb-1">
                    Image URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 font-bold text-black focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-black text-black block mb-1">
                    Short Description
                  </label>
                  <input
                    type="text"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="High-grip rubber outsole with breathable aero mesh..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-blue-800/30 font-bold text-black placeholder:text-black/50 focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 border-2 border-amber-400 text-white text-xs font-black cursor-pointer"
              >
                Publish Shoe to Storefront
              </button>
            </form>
          )}

          {/* Inventory List */}
          <div className="bg-white rounded-3xl border-2 border-blue-800/30 shadow-lg overflow-hidden">
            <div className="divide-y divide-blue-900/15">
              {filteredProducts.slice(0, 40).map((product) => (
                <div
                  key={product.id}
                  className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-amber-50/60 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-contain bg-amber-50 border border-amber-300 p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                        <span className="font-black text-red-600 uppercase">
                          {product.gender}
                        </span>
                        <span className="text-black/40">·</span>
                        <span className="font-bold text-black/75">
                          {product.subcategory || product.category}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-black text-black truncate">
                        {product.name}
                      </h4>
                      <span className="text-[11px] font-bold text-black/70">
                        Equivalent: {formatCurrency(product.priceUSD, 'PKR')}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black text-black">$</span>
                      <input
                        type="number"
                        min="1"
                        value={product.priceUSD}
                        onChange={(e) =>
                          onUpdateProduct(product.id, {
                            priceUSD: Math.max(1, Number(e.target.value) || 1),
                          })
                        }
                        aria-label={`Price USD for ${product.name}`}
                        className="w-20 px-2.5 py-1.5 rounded-lg bg-amber-50 border-2 border-blue-800/30 text-xs font-black text-black tabular-nums focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateProduct(product.id, { inStock: !product.inStock })
                      }
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-black cursor-pointer transition-colors ${
                        product.inStock
                          ? 'bg-blue-700 text-white border border-amber-400 hover:bg-blue-800'
                          : 'bg-red-100 text-red-600 border border-red-400 hover:bg-red-200'
                      }`}
                    >
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteProduct(product.id)}
                      className="p-2 rounded-lg text-black hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      aria-label={`Remove ${product.name}`}
                      title="Remove from catalog"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {filteredProducts.length > 40 && (
              <div className="px-6 py-3 bg-amber-50 border-t border-blue-900/15 text-xs font-bold text-black/75 text-center">
                Showing first 40 of {filteredProducts.length} matching models. Use search above to locate any specific shoe.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: BOOKINGS & CUSTOMER MESSAGES */}
      {activeTab === 'inquiries' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Service Bookings */}
          <div className="bg-white rounded-3xl border-2 border-blue-800/30 shadow-lg p-6">
            <h3 className="text-lg font-black text-black font-display mb-4">
              Service Appointments ({serviceBookings.length})
            </h3>
            {serviceBookings.length === 0 ? (
              <p className="text-xs font-bold text-black/70 py-8 text-center bg-amber-50 rounded-2xl border border-amber-300">
                No service bookings submitted yet. Requests submitted on the Services page will appear here.
              </p>
            ) : (
              <div className="space-y-3">
                {serviceBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-4 rounded-2xl bg-amber-50/70 border border-blue-800/30 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 text-xs">
                      <span className="font-black text-red-600 block">
                        {booking.serviceName}
                      </span>
                      <p className="font-black text-black">
                        {booking.customerName} · {booking.customerPhone}
                      </p>
                      {booking.notes && (
                        <p className="font-bold text-black/80">{booking.notes}</p>
                      )}
                      <span className="text-[10px] text-black/70 block">
                        {booking.createdAt}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBookingStatus(booking.id)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-black shrink-0 cursor-pointer ${
                        booking.status === 'Completed'
                          ? 'bg-blue-700 text-white border border-amber-400'
                          : 'bg-[#fed828] text-black border border-blue-900'
                      }`}
                    >
                      {booking.status}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Contact Messages */}
          <div className="bg-white rounded-3xl border-2 border-blue-800/30 shadow-lg p-6">
            <h3 className="text-lg font-black text-black font-display mb-4">
              Customer Contact Messages ({contactInquiries.length})
            </h3>
            {contactInquiries.length === 0 ? (
              <p className="text-xs font-bold text-black/70 py-8 text-center bg-amber-50 rounded-2xl border border-amber-300">
                No contact inquiries yet. Messages sent from the Contact page will appear here.
              </p>
            ) : (
              <div className="space-y-3">
                {contactInquiries.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-4 rounded-2xl bg-amber-50/70 border border-blue-800/30 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 text-xs">
                      <span className="font-black text-red-600 block">
                        {msg.category}
                      </span>
                      <p className="font-black text-black">
                        {msg.name} · {msg.phone}
                      </p>
                      <p className="font-bold text-black/80">{msg.message}</p>
                      <span className="text-[10px] text-black/70 block">
                        {msg.createdAt}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleInquiryStatus(msg.id)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-black shrink-0 cursor-pointer ${
                        msg.status === 'Resolved'
                          ? 'bg-blue-700 text-white border border-amber-400'
                          : 'bg-red-100 text-red-600 border border-red-400'
                      }`}
                    >
                      {msg.status}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: HERO SLIDER & SETTINGS */}
      {activeTab === 'slider' && (
        <div className="bg-white rounded-3xl border-2 border-blue-800/30 shadow-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-black font-display">
                Hero Showcase Slider Manager
              </h2>
              <p className="text-xs font-bold text-black/75 mt-0.5">
                All images render completely inside the fitted Blue & Golden hero showcase at native crispness.
              </p>
            </div>
            <button
              type="button"
              onClick={onResetHeroSlides}
              className="px-4 py-2 rounded-xl bg-[#fed828] border border-blue-900 hover:bg-amber-300 text-xs font-black text-black flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore Default 4 Slides</span>
            </button>
          </div>

          {/* Add Slide Form */}
          <form
            onSubmit={handleCreateSlide}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-amber-50 p-4 rounded-2xl border-2 border-amber-300"
          >
            <input
              type="url"
              required
              value={slideUrl}
              onChange={(e) => setSlideUrl(e.target.value)}
              placeholder="Paste image URL (https://...)"
              className="sm:col-span-6 px-3.5 py-2.5 rounded-xl bg-white border-2 border-blue-800/30 text-xs font-bold text-black placeholder:text-black/50 focus:border-blue-700 focus:outline-none"
            />
            <input
              type="text"
              value={slideAlt}
              onChange={(e) => setSlideAlt(e.target.value)}
              placeholder="Slide title / alt text"
              className="sm:col-span-4 px-3.5 py-2.5 rounded-xl bg-white border-2 border-blue-800/30 text-xs font-bold text-black placeholder:text-black/50 focus:border-blue-700 focus:outline-none"
            />
            <button
              type="submit"
              className="sm:col-span-2 btn-golden-red py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Slide</span>
            </button>
          </form>

          {/* Current Slides Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {heroSlides.map((slide, index) => (
              <div
                key={slide.id}
                className="rounded-2xl border-2 border-amber-400 bg-[#0a1d56] overflow-hidden flex flex-col justify-between shadow-lg"
              >
                <div className="h-56 w-full p-3 flex items-center justify-center bg-[#0a1d56]">
                  <img
                    src={slide.url}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl"
                  />
                </div>
                <div className="p-3 bg-white border-t border-amber-400 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono font-black text-red-600 block">
                      Slide 0{index + 1}
                    </span>
                    <p className="text-xs font-black text-black truncate">
                      {slide.alt}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={heroSlides.length <= 1}
                    onClick={() => onRemoveHeroSlide(slide.id)}
                    className="p-2 rounded-lg text-black hover:text-red-600 hover:bg-red-50 disabled:opacity-30 cursor-pointer"
                    aria-label={`Delete ${slide.alt}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-black pt-2">
            <CheckCircle2 className="w-4 h-4 text-red-600" />
            <span>Changes made here save automatically and update the Hero slider in real time.</span>
          </div>
        </div>
      )}
    </div>
  );
};
