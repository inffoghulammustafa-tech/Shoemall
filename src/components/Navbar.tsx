import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, Trophy, Phone, Info, Wrench, Shield } from 'lucide-react';
import { Currency, PageType } from '../types';

interface NavbarProps {
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  logoUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  onCurrencyChange,
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  logoUrl = '/assets/logo.png',
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSelectPage = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-gradient-to-r from-[#fde047] via-[#fed828] to-[#fbbf24] border-b-4 border-blue-800 shadow-xl transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-2 sm:px-5 lg:px-6 h-16 sm:h-20 flex items-center justify-between gap-1.5 sm:gap-2">
        
        {/* Zone 1: Official Logo */}
        <button
          onClick={() => handleSelectPage('all')}
          className="flex items-center whitespace-nowrap shrink min-w-0 text-left py-1 group cursor-pointer"
          title="NEONKICKS - Official Store Home"
        >
          <img
            src={logoUrl}
            alt="NEONKICKS Official Logo"
            className="h-8 sm:h-11 lg:h-11 xl:h-13 w-auto max-w-[92px] sm:max-w-[160px] lg:max-w-[145px] xl:max-w-[190px] object-contain transform group-hover:scale-105 transition-transform duration-200"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Zone 2: Navigation Links (Desktop lg+) */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5 font-black text-[11px] xl:text-xs tracking-wide min-w-0">
          <button
            onClick={() => handleSelectPage('women')}
            className={`px-2 xl:px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'women'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-black hover:text-red-600'
            }`}
          >
            Women
          </button>

          <button
            onClick={() => handleSelectPage('men')}
            className={`px-2 xl:px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'men'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-black hover:text-red-600'
            }`}
          >
            Men
          </button>

          <button
            onClick={() => handleSelectPage('boys')}
            className={`px-2 xl:px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'boys'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-black hover:text-red-600'
            }`}
          >
            Boys
          </button>

          <button
            onClick={() => handleSelectPage('sports')}
            className={`px-2 xl:px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center space-x-1 cursor-pointer ${
              currentPage === 'sports'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-black hover:text-red-600'
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-red-600" />
            <span>Sports</span>
          </button>

          <button
            onClick={() => handleSelectPage('services')}
            className={`px-2 xl:px-2.5 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center space-x-1 border-2 cursor-pointer ${
              currentPage === 'services'
                ? 'bg-blue-700 text-white border-blue-950 shadow-md'
                : 'bg-white/90 text-black border-blue-800/30 hover:border-blue-800 hover:bg-white'
            }`}
          >
            <Wrench className="w-3 h-3 text-red-600" />
            <span>Services</span>
          </button>

          <button
            onClick={() => handleSelectPage('about')}
            className={`px-2 xl:px-2.5 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center space-x-1 border-2 cursor-pointer ${
              currentPage === 'about'
                ? 'bg-blue-700 text-white border-blue-950 shadow-md'
                : 'bg-white/90 text-black border-blue-800/30 hover:border-blue-800 hover:bg-white'
            }`}
          >
            <Info className="w-3 h-3 text-red-600" />
            <span>About</span>
          </button>

          <button
            onClick={() => handleSelectPage('contact')}
            className={`px-2 xl:px-2.5 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center space-x-1 border-2 cursor-pointer ${
              currentPage === 'contact'
                ? 'bg-blue-700 text-white border-blue-950 shadow-md'
                : 'bg-white/90 text-black border-blue-800/30 hover:border-blue-800 hover:bg-white'
            }`}
          >
            <Phone className="w-3 h-3 text-red-600" />
            <span>Contact</span>
          </button>

          <a
            href="/admin"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                handleSelectPage('admin');
              }
            }}
            className={`px-2 xl:px-2.5 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center space-x-1 border-2 cursor-pointer ${
              currentPage === 'admin'
                ? 'bg-blue-950 text-white border-white shadow-md'
                : 'bg-blue-900 text-white border-blue-950 hover:bg-blue-950'
            }`}
          >
            <Shield className="w-3 h-3 text-red-500" />
            <span>Admin</span>
          </a>
        </nav>

        {/* Zone 3: Actions & Controls (Fits cleanly on 320px+ mobile & fullscreen) */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          
          {/* Currency Toggle Switcher (USD / PKR) */}
          <div className="bg-white rounded-lg sm:rounded-xl p-0.5 sm:p-1 border-2 border-blue-900 flex items-center shadow-md shrink-0">
            <button
              onClick={() => onCurrencyChange('USD')}
              className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-black rounded-md sm:rounded-lg transition-all cursor-pointer ${
                currency === 'USD'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-black hover:text-red-600'
              }`}
              title="View prices in US Dollars"
            >
              USD
            </button>
            <button
              onClick={() => onCurrencyChange('PKR')}
              className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-black rounded-md sm:rounded-lg transition-all cursor-pointer ${
                currency === 'PKR'
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'text-black hover:text-red-600'
              }`}
              title="View prices in Pakistani Rupees"
            >
              PKR
            </button>
          </div>

          {/* Search Box XL Desktop */}
          <div className="relative hidden xl:block shrink-0">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-28 2xl:w-40 bg-white text-xs text-black font-black pl-7 pr-6 py-2 rounded-xl border-2 border-blue-900 focus:outline-none focus:border-red-600 shadow-sm placeholder:text-black/60"
            />
            <Search className="w-3.5 h-3.5 text-black absolute left-2 top-2.5" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2 top-2 text-black hover:text-red-600 text-xs font-black"
              >
                ✕
              </button>
            )}
          </div>

          {/* Compact Search Toggle for Mobile, Tablet & 1024px-1279px screens */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="xl:hidden p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white border-2 border-blue-900 text-black hover:text-red-600 shrink-0 cursor-pointer"
            aria-label="Toggle search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Wishlist Heart Button */}
          <button
            onClick={onOpenWishlist}
            className="relative p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-red-600 border-2 border-blue-950 text-white hover:bg-red-700 transition-all shadow-md shrink-0 cursor-pointer"
            aria-label="View Wishlist"
            title="Wishlist"
          >
            <Heart className="w-4 h-4 fill-white text-white" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white text-red-600 text-[10px] font-black rounded-full flex items-center justify-center border border-blue-950 shadow">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Button in Royal Blue */}
          <button
            onClick={onOpenCart}
            className="relative p-1.5 sm:px-2.5 sm:py-2 rounded-lg sm:rounded-xl bg-blue-700 hover:bg-blue-800 border-2 border-blue-950 text-white transition-all shadow-md flex items-center space-x-1 shrink-0 cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-4 h-4 text-white" />
            <span className="hidden sm:inline text-xs font-black">Bag</span>
            {cartCount > 0 && (
              <span className="w-4 h-4 sm:w-5 sm:h-5 bg-red-600 text-white text-[10px] sm:text-xs font-black rounded-full flex items-center justify-center border border-white font-mono">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile 3-Lines Pages Menu Toggle (Always visible below lg / 1024px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white border-2 border-blue-900 text-black hover:bg-blue-800 hover:text-white transition-colors shrink-0 shadow-md cursor-pointer"
            aria-label="Open Pages Menu"
            aria-expanded={mobileMenuOpen}
            title="Pages Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[2.75]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[2.75]" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Input (for screens below XL) */}
      {searchOpen && (
        <div className="xl:hidden px-4 pb-3 border-b-2 border-blue-900 bg-[#fed828]">
          <div className="relative max-w-xl mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search all shoe models..."
              className="w-full bg-white text-sm text-black font-black pl-9 pr-8 py-2 rounded-xl border-2 border-blue-900 focus:outline-none focus:border-red-600 placeholder:text-black/60"
              autoFocus
            />
            <Search className="w-4 h-4 text-black absolute left-3 top-2.5" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-2 text-black hover:text-red-600 text-xs font-black"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu (All Pages clearly accessible) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-gradient-to-b from-[#fed828] to-amber-200 border-t-2 border-blue-900 px-4 sm:px-6 py-5 space-y-4 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="space-y-2.5 font-black text-sm">
            <button
              onClick={() => handleSelectPage('all')}
              className={`block w-full text-left py-2.5 px-3.5 rounded-xl border-2 text-xs font-black transition-all cursor-pointer ${
                currentPage === 'all'
                  ? 'bg-blue-700 text-white border-blue-950 shadow-md'
                  : 'bg-white text-black border-blue-900 hover:bg-blue-50'
              }`}
            >
              🏠 Home — All Shoes Hub
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleSelectPage('women')}
                className={`py-2.5 px-3 rounded-xl border-2 text-xs font-black text-left cursor-pointer ${
                  currentPage === 'women'
                    ? 'bg-blue-700 text-white border-blue-950 shadow'
                    : 'bg-white text-black border-blue-900'
                }`}
              >
                Women&apos;s Shoes
              </button>

              <button
                onClick={() => handleSelectPage('men')}
                className={`py-2.5 px-3 rounded-xl border-2 text-xs font-black text-left cursor-pointer ${
                  currentPage === 'men'
                    ? 'bg-blue-700 text-white border-blue-950 shadow'
                    : 'bg-white text-black border-blue-900'
                }`}
              >
                Men&apos;s Shoes
              </button>

              <button
                onClick={() => handleSelectPage('boys')}
                className={`py-2.5 px-3 rounded-xl border-2 text-xs font-black text-left cursor-pointer ${
                  currentPage === 'boys'
                    ? 'bg-blue-700 text-white border-blue-950 shadow'
                    : 'bg-white text-black border-blue-900'
                }`}
              >
                Boys&apos; Sneakers
              </button>

              <button
                onClick={() => handleSelectPage('sports')}
                className={`py-2.5 px-3 rounded-xl border-2 text-xs font-black text-left cursor-pointer ${
                  currentPage === 'sports'
                    ? 'bg-blue-700 text-white border-blue-950 shadow'
                    : 'bg-white text-black border-blue-900'
                }`}
              >
                Sports &amp; Cleats
              </button>
            </div>

            <div className="pt-1 space-y-2">
              <button
                onClick={() => handleSelectPage('services')}
                className={`block w-full text-left py-2.5 px-3.5 rounded-xl border-2 cursor-pointer ${
                  currentPage === 'services'
                    ? 'bg-blue-700 text-white border-blue-950 shadow'
                    : 'bg-white text-black border-blue-900'
                }`}
              >
                🛠️ Services &amp; Care
              </button>

              <button
                onClick={() => handleSelectPage('about')}
                className={`block w-full text-left py-2.5 px-3.5 rounded-xl border-2 cursor-pointer ${
                  currentPage === 'about'
                    ? 'bg-blue-700 text-white border-blue-950 shadow'
                    : 'bg-white text-black border-blue-900'
                }`}
              >
                📖 About Our Brand
              </button>

              <button
                onClick={() => handleSelectPage('contact')}
                className={`block w-full text-left py-2.5 px-3.5 rounded-xl border-2 cursor-pointer ${
                  currentPage === 'contact'
                    ? 'bg-blue-700 text-white border-blue-950 shadow'
                    : 'bg-white text-black border-blue-900'
                }`}
              >
                📞 Contact &amp; Locations
              </button>

              <a
                href="/admin"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    handleSelectPage('admin');
                  }
                }}
                className={`block w-full text-left py-2.5 px-3.5 rounded-xl border-2 cursor-pointer ${
                  currentPage === 'admin'
                    ? 'bg-red-600 text-white border-blue-950 shadow'
                    : 'bg-blue-900 text-white border-blue-950'
                }`}
              >
                🛡️ Admin Console
              </a>
            </div>
          </div>

          <div className="pt-3 border-t-2 border-blue-900 flex items-center justify-between text-xs font-black text-black">
            <span>Currency: <strong className="text-red-600">{currency}</strong></span>
            <span className="text-black">1 USD = 280 PKR</span>
          </div>
        </div>
      )}
    </header>
  );
};
