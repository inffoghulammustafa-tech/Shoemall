import React, { useState, useEffect, useRef } from 'react';
import { products as defaultProducts } from './data/products';
import {
  Product,
  Currency,
  CartItem,
  FilterCategory,
  SortOption,
  OrderDetails,
  PageType,
  OrderPreference,
  HeroSlide,
  ServiceBooking,
  ContactInquiry,
} from './types';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { Hero, DEFAULT_HERO_SLIDES } from './components/Hero';
import { PromoBanner } from './components/PromoBanner';
import { OrderPreferenceCard } from './components/OrderPreferenceCard';
import { ProductCatalog } from './components/ProductCatalog';
import { TrustSection } from './components/TrustSection';
import { ChildPageSection } from './components/ChildPageSection';
import { ServicesPage } from './components/ServicesPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { AdminPage } from './components/AdminPage';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { FloatingActionButtons } from './components/FloatingActionButtons';
import {
  syncOrderToSupabase,
  syncOrderStageToSupabase,
  syncBookingToSupabase,
  syncBookingStatusToSupabase,
  syncInquiryToSupabase,
  syncInquiryStatusToSupabase,
} from './lib/supabase/storeSync';

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const normalizeRouteToken = (raw: string): PageType | null => {
  const clean = raw.replace(/^#?\/+|\/+$/g, '').toLowerCase();
  if (clean === 'admin') return 'admin';
  if (clean === 'women') return 'women';
  if (clean === 'men') return 'men';
  if (clean === 'boys') return 'boys';
  if (clean === 'sports') return 'sports';
  if (clean === 'services') return 'services';
  if (clean === 'about') return 'about';
  if (clean === 'contact') return 'contact';
  return null;
};

const getPageFromLocation = (): PageType => {
  if (typeof window === 'undefined') return 'all';
  const fromPath = normalizeRouteToken(window.location.pathname);
  if (fromPath) return fromPath;
  const fromHash = normalizeRouteToken(window.location.hash);
  if (fromHash) return fromHash;
  const params = new URLSearchParams(window.location.search);
  const fromQuery = normalizeRouteToken(params.get('page') || '');
  if (fromQuery) return fromQuery;
  return 'all';
};

export const App: React.FC = () => {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [currentPage, setCurrentPage] = useState<PageType>(() => getPageFromLocation());
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(() =>
    readStorage<Product[]>('neonkicks_products', defaultProducts)
  );
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(() =>
    readStorage<HeroSlide[]>('neonkicks_hero_slides', DEFAULT_HERO_SLIDES)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>('neonkicks_cart', [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>('neonkicks_wishlist', [])
  );
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderPreference, setOrderPreference] = useState<OrderPreference | null>(() => {
    try {
      const saved = localStorage.getItem('veltri_order_preference');
      return saved ? (JSON.parse(saved) as OrderPreference) : null;
    } catch {
      return null;
    }
  });
  const [isOrderNotificationOpen, setIsOrderNotificationOpen] = useState(false);
  const hasTriggeredOrderCardRef = useRef(false);
  const [savedOrders, setSavedOrders] = useState<OrderDetails[]>(() =>
    readStorage<OrderDetails[]>('neonkicks_orders', [])
  );
  const [serviceBookings, setServiceBookings] = useState<ServiceBooking[]>(() =>
    readStorage<ServiceBooking[]>('neonkicks_service_bookings', [])
  );
  const [contactInquiries, setContactInquiries] = useState<ContactInquiry[]>(() =>
    readStorage<ContactInquiry[]>('neonkicks_contact_inquiries', [])
  );
  const [toast, setToast] = useState<{ message: string; type?: 'cyan' | 'crimson' } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('neonkicks_cart', JSON.stringify(cart));
    } catch {
      // safe fallback
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('neonkicks_wishlist', JSON.stringify(wishlist));
    } catch {
      // safe fallback
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('neonkicks_products', JSON.stringify(catalogProducts));
    } catch {
      // safe fallback
    }
  }, [catalogProducts]);

  useEffect(() => {
    try {
      localStorage.setItem('neonkicks_hero_slides', JSON.stringify(heroSlides));
    } catch {
      // safe fallback
    }
  }, [heroSlides]);

  useEffect(() => {
    try {
      localStorage.setItem('neonkicks_orders', JSON.stringify(savedOrders));
    } catch {
      // safe fallback
    }
  }, [savedOrders]);

  useEffect(() => {
    try {
      localStorage.setItem('neonkicks_service_bookings', JSON.stringify(serviceBookings));
    } catch {
      // safe fallback
    }
  }, [serviceBookings]);

  useEffect(() => {
    try {
      localStorage.setItem('neonkicks_contact_inquiries', JSON.stringify(contactInquiries));
    } catch {
      // safe fallback
    }
  }, [contactInquiries]);

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = localStorage.getItem('veltri_order_card_seen') === 'true';
    } catch {
      alreadySeen = false;
    }

    if (
      hasTriggeredOrderCardRef.current ||
      orderPreference ||
      currentPage === 'admin' ||
      alreadySeen
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      hasTriggeredOrderCardRef.current = true;
      try {
        localStorage.setItem('veltri_order_card_seen', 'true');
      } catch {
        // safe fallback
      }
      setIsOrderNotificationOpen(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [orderPreference, currentPage]);

  const showToast = (message: string, type: 'cyan' | 'crimson' = 'cyan') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleNavigatePage = (page: PageType) => {
    setCurrentPage(page);
    if (page === 'admin') {
      setIsOrderNotificationOpen(false);
    }
    const nextPath = page === 'all' ? '/' : `/${page}`;
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({ page }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    size?: number,
    color?: string,
    qty: number = 1
  ) => {
    const selectedSize = size || product.sizes[0] || 40;
    const selectedColor = color || product.colorways[0] || 'Default';

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].qty += qty;
        return updated;
      } else {
        return [...prevCart, { product, qty, selectedSize, selectedColor }];
      }
    });

    showToast(`Added ${product.name} (EU ${selectedSize}) to bag`, 'cyan');
  };

  const handleUpdateCartQty = (
    productId: string,
    size: number,
    color: string,
    delta: number
  ) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
          ) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveFromCart = (productId: string, size: number, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
          )
      )
    );
    showToast('Item removed from cart', 'crimson');
  };

  const handleClearCart = () => {
    setCart([]);
    showToast('Cart cleared', 'crimson');
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      if (prev.includes(product.id)) {
        showToast(`Removed from saved`, 'crimson');
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Saved to wishlist`, 'cyan');
        return [...prev, product.id];
      }
    });
  };

  const handleCloseOrderNotification = () => {
    hasTriggeredOrderCardRef.current = true;
    setIsOrderNotificationOpen(false);
    try {
      localStorage.setItem('veltri_order_card_seen', 'true');
    } catch {
      // safe fallback
    }
  };

  const handleSaveOrderPreference = (pref: OrderPreference) => {
    hasTriggeredOrderCardRef.current = true;
    setOrderPreference(pref);
    setIsOrderNotificationOpen(false);
    try {
      localStorage.setItem('veltri_order_preference', JSON.stringify(pref));
      localStorage.setItem('veltri_order_card_seen', 'true');
    } catch {
      // safe fallback
    }
    showToast(
      pref.mode === 'delivery'
        ? `Delivery location saved for ${pref.city}!`
        : `Pickup confirmed at ${pref.pickupOutlet || pref.city}!`,
      'cyan'
    );
  };

  const handleOrderComplete = (order: OrderDetails) => {
    const newOrder: OrderDetails = { ...order, statusStage: 1 };
    setCart([]);
    setSavedOrders((prev) => [newOrder, ...prev]);
    void syncOrderToSupabase(newOrder);
    showToast(`Order ${order.orderId} confirmed & ready to track!`, 'cyan');
  };

  // Admin & Store Operations Handlers
  const handleAddProduct = (product: Product) => {
    setCatalogProducts((prev) => [product, ...prev]);
    showToast(`Published ${product.name} to catalog!`, 'cyan');
  };

  const handleUpdateProduct = (productId: string, updates: Partial<Product>) => {
    setCatalogProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...updates } : p))
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setCatalogProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Product removed from catalog', 'crimson');
  };

  const handleResetCatalog = () => {
    setCatalogProducts(defaultProducts);
    showToast('Catalog restored to default footwear collection', 'cyan');
  };

  const handleUpdateOrderStage = (orderId: string, stage: 0 | 1 | 2 | 3) => {
    setSavedOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, statusStage: stage } : o))
    );
    void syncOrderStageToSupabase(orderId, stage);
    showToast(`Updated ${orderId} dispatch status`, 'cyan');
  };

  const handleSubmitBooking = (
    booking: Omit<ServiceBooking, 'id' | 'createdAt' | 'status'>
  ) => {
    const newBooking: ServiceBooking = {
      ...booking,
      id: `BK-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleString(),
      status: 'Pending',
    };
    setServiceBookings((prev) => [newBooking, ...prev]);
    void syncBookingToSupabase(newBooking);
    showToast('Service appointment logged in Admin Console!', 'cyan');
  };

  const handleToggleBookingStatus = (bookingId: string) => {
    setServiceBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const nextStatus = b.status === 'Pending' ? 'Completed' : 'Pending';
        void syncBookingStatusToSupabase(bookingId, nextStatus);
        return { ...b, status: nextStatus };
      })
    );
  };

  const handleSubmitInquiry = (
    inquiry: Omit<ContactInquiry, 'id' | 'createdAt' | 'status'>
  ) => {
    const newInquiry: ContactInquiry = {
      ...inquiry,
      id: `MSG-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleString(),
      status: 'New',
    };
    setContactInquiries((prev) => [newInquiry, ...prev]);
    void syncInquiryToSupabase(newInquiry);
    showToast('Message received by Support & Admin Desk!', 'cyan');
  };

  const handleToggleInquiryStatus = (inquiryId: string) => {
    setContactInquiries((prev) =>
      prev.map((m) => {
        if (m.id !== inquiryId) return m;
        const nextStatus = m.status === 'New' ? 'Resolved' : 'New';
        void syncInquiryStatusToSupabase(inquiryId, nextStatus);
        return { ...m, status: nextStatus };
      })
    );
  };

  const handleAddHeroSlide = (url: string, alt: string) => {
    setHeroSlides((prev) => [
      ...prev,
      { id: `slide-${Date.now()}`, url, alt },
    ]);
    showToast('Added new slide to Hero showcase!', 'cyan');
  };

  const handleRemoveHeroSlide = (slideId: string) => {
    setHeroSlides((prev) =>
      prev.length > 1 ? prev.filter((s) => s.id !== slideId) : prev
    );
    showToast('Slide removed from Hero showcase', 'crimson');
  };

  const handleResetHeroSlides = () => {
    setHeroSlides(DEFAULT_HERO_SLIDES);
    showToast('Hero slider restored to default 4 images', 'cyan');
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="nike-bg-theme relative min-h-screen text-black font-bold flex flex-col selection:bg-red-600 selection:text-white">
      {/* Background Particle Canvas */}
      <ParticleCanvas />

      {/* Navigation Header */}
      <Navbar
        currency={currency}
        onCurrencyChange={setCurrency}
        currentPage={currentPage}
        onNavigate={handleNavigatePage}
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        logoUrl="/assets/logo.png"
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        {currentPage === 'all' && (
          /* Main Parent Page (All Shoes Hub) */
          <>
            <Hero onNavigatePage={handleNavigatePage} slides={heroSlides} />

            <PromoBanner currency={currency} />

            <ProductCatalog
              products={catalogProducts}
              currency={currency}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              onNavigatePage={handleNavigatePage}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              sortOption={sortOption}
              onSortChange={setSortOption}
              wishlist={wishlist}
              onAddToCart={(p) => handleAddToCart(p)}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
            />

            <TrustSection savedOrders={savedOrders} />
          </>
        )}

        {/* Dedicated Services Page */}
        {currentPage === 'services' && (
          <ServicesPage
            onNavigatePage={handleNavigatePage}
            currency={currency}
            onSubmitBooking={handleSubmitBooking}
          />
        )}

        {/* Dedicated About Us Page */}
        {currentPage === 'about' && (
          <AboutPage onNavigatePage={handleNavigatePage} />
        )}

        {/* Dedicated Contact Page */}
        {currentPage === 'contact' && (
          <ContactPage
            onNavigatePage={handleNavigatePage}
            onSubmitInquiry={handleSubmitInquiry}
          />
        )}

        {/* Store Admin Console */}
        {currentPage === 'admin' && (
          <AdminPage
            currency={currency}
            products={catalogProducts}
            orders={savedOrders}
            heroSlides={heroSlides}
            serviceBookings={serviceBookings}
            contactInquiries={contactInquiries}
            onNavigatePage={handleNavigatePage}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onResetCatalog={handleResetCatalog}
            onUpdateOrderStage={handleUpdateOrderStage}
            onToggleBookingStatus={handleToggleBookingStatus}
            onToggleInquiryStatus={handleToggleInquiryStatus}
            onAddHeroSlide={handleAddHeroSlide}
            onRemoveHeroSlide={handleRemoveHeroSlide}
            onResetHeroSlides={handleResetHeroSlides}
          />
        )}

        {/* Dedicated Child Shoe Pages: Women, Men, Boys, or Sports */}
        {(currentPage === 'women' ||
          currentPage === 'men' ||
          currentPage === 'boys' ||
          currentPage === 'sports') && (
          <ChildPageSection
            pageType={currentPage}
            products={catalogProducts}
            currency={currency}
            onBackToAll={() => handleNavigatePage('all')}
            onNavigatePage={handleNavigatePage}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            wishlist={wishlist}
            onAddToCart={(p) => handleAddToCart(p)}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigatePage={handleNavigatePage} logoUrl="/assets/logo.png" />

      {/* Floating Action Buttons: Scroll to Top (Arrow) & WhatsApp Button */}
      <FloatingActionButtons />

      {/* Quick View Product Modal */}
      <ProductModal
        product={quickViewProduct}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, size, color, qty) => handleAddToCart(p, size, color, qty)}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        currency={currency}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist}
        products={catalogProducts}
        currency={currency}
        onAddToCart={(p) => {
          handleAddToCart(p);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
        onRemoveFromWishlist={handleToggleWishlist}
      />

      {/* Order Preference Notification Popup (auto-removes when filled or dismissed) */}
      <OrderPreferenceCard
        isOpen={isOrderNotificationOpen}
        onClose={handleCloseOrderNotification}
        savedPreference={orderPreference}
        onSavePreference={handleSaveOrderPreference}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        currency={currency}
        orderPreference={orderPreference}
        onOrderComplete={handleOrderComplete}
      />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-24 right-6 z-50 px-4 py-3 rounded-full text-xs font-black shadow-2xl flex items-center space-x-2 animate-in slide-in-from-bottom duration-200 border-2 ${
            toast.type === 'crimson'
              ? 'bg-[#fed828] border-blue-900 text-red-600 shadow-lg'
              : 'bg-blue-700 border-amber-400 text-white shadow-lg'
          }`}
        >
          <span>👟</span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default App;
