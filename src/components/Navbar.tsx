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
    <header className="fixed top-0 left-0 w-full z-40 bg-[#fed828] border-b-4 border-red-600 shadow-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        
        {/* Zone 1: Official Logo (Frameless & Big, Camera Removed) */}
        <button
          onClick={() => handleSelectPage('all')}
          className="flex items-center whitespace-nowrap shrink-0 text-left py-1 group"
          title="NEONKICKS - Official Store Home"
        >
          <img
            src={logoUrl}
            alt="NEONKICKS Official Logo"
            className="h-12 sm:h-14 md:h-16 w-auto max-w-[200px] sm:max-w-[250px] md:max-w-[290px] object-contain transform group-hover:scale-105 transition-transform duration-200"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-3 xl:space-x-5 font-black text-xs sm:text-sm tracking-wide">
          {/* Quick Direct Link: Women */}
          <button
            onClick={() => handleSelectPage('women')}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center space-x-1 ${
              currentPage === 'women'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-black hover:text-red-600'
            }`}
          >
            <span>Women</span>
          </button>

          {/* Quick Direct Link: Men */}
          <button
            onClick={() => handleSelectPage('men')}
            className={`px-2 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center space-x-1 ${
              currentPage === 'men'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-black hover:text-red-600'
            }`}
          >
            <span>Men</span>
          </button>

          {/* Quick Direct Link: Boys */}
          <button
            onClick={() => handleSelectPage('boys')}
            className={`px-2 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center space-x-1 ${
              currentPage === 'boys'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-black hover:text-red-600'
            }`}
          >
            <span>Boys</span>
          </button>

          {/* Quick Direct Link: Sports */}
          <button
            onClick={() => handleSelectPage('sports')}
            className={`px-2 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center space-x-1 ${
              currentPage === 'sports'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-black hover:text-red-600'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Sports</span>
          </button>

          {/* NEW PAGE: Services Page */}
          <button
            onClick={() => handleSelectPage('services')}
            className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center space-x-1 border-2 ${
              currentPage === 'services'
                ? 'bg-emerald-600 text-white border-black shadow-md'
                : 'bg-white/80 text-black border-transparent hover:border-black hover:bg-white'
            }`}
          >
            <Wrench className="w-3.5 h-3.5 text-red-600" />
            <span>Services</span>
          </button>

          {/* NEW PAGE: About Us Page */}
          <button
            onClick={() => handleSelectPage('about')}
            className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center space-x-1 border-2 ${
              currentPage === 'about'
                ? 'bg-red-600 text-white border-black shadow-md'
                : 'bg-white/80 text-black border-transparent hover:border-black hover:bg-white'
            }`}
          >
            <Info className="w-3.5 h-3.5 text-emerald-700" />
            <span>About</span>
          </button>

          {/* NEW PAGE: Contact Page */}
          <button
            onClick={() => handleSelectPage('contact')}
            className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center space-x-1 border-2 cursor-pointer ${
              currentPage === 'contact'
                ? 'bg-emerald-600 text-white border-black shadow-md'
                : 'bg-white/80 text-black border-transparent hover:border-black hover:bg-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-red-600" />
            <span>Contact</span>
          </button>

          {/* Admin Console Page */}
          <button
            onClick={() => handleSelectPage('admin')}
            className={`px-3 py-1 rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center space-x-1 border-2 cursor-pointer ${
              currentPage === 'admin'
                ? 'bg-black text-amber-400 border-black shadow-md'
                : 'bg-black/90 text-white border-transparent hover:bg-black'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>Admin</span>
          </button>
        </nav>

        {/* Zone 3: Actions & Controls (Red and Green Buttons) */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          
          {/* Currency Toggle Switcher (USD / PKR) in Red and Green */}
          <div className="bg-white rounded-xl p-1 border-2 border-black flex items-center shadow-md">
            <button
              onClick={() => onCurrencyChange('USD')}
              className={`px-2.5 py-1 text-xs font-black rounded-lg transition-all ${
                currency === 'USD'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-black hover:text-red-600'
              }`}
              title="View prices in US Dollars"
            >
              USD
            </button>
            <button
              onClick={() => onCurrencyChange('PKR')}
              className={`px-2.5 py-1 text-xs font-black rounded-lg transition-all ${
                currency === 'PKR'
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'text-black hover:text-red-600'
              }`}
              title="View prices in Pakistani Rupees"
            >
              PKR
            </button>
          </div>

          {/* Search Box Desktop */}
          <div className="relative hidden md:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search shoes..."
              className="w-32 xl:w-44 bg-white text-xs text-black font-black pl-8 pr-3 py-2 rounded-xl border-2 border-black focus:outline-none focus:border-red-600 shadow-sm placeholder:text-gray-500"
            />
            <Search className="w-3.5 h-3.5 text-black absolute left-2.5 top-2.5" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-2 text-black hover:text-red-600 text-xs font-black"
              >
                ✕
              </button>
            )}
          </div>

          {/* Mobile Search Toggle */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="md:hidden p-2 rounded-xl bg-white border-2 border-black text-black hover:text-red-600"
            aria-label="Toggle search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Wishlist Button in Bold Red */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2.5 rounded-xl bg-red-600 border-2 border-black text-white hover:bg-red-700 transition-all shadow-md"
            aria-label="View Wishlist"
            title="Wishlist"
          >
            <Heart className="w-4 h-4 fill-white text-white" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white text-red-600 text-[10px] font-black rounded-full flex items-center justify-center border border-black shadow">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Button in Bold Green */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 border-2 border-black text-white transition-all shadow-md flex items-center space-x-1.5"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-4 h-4 text-white" />
            <span className="hidden sm:inline text-xs font-black">Bag</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 bg-red-600 text-white text-xs font-black rounded-full flex items-center justify-center border border-white font-mono">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white border-2 border-black text-black hover:bg-yellow-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Input */}
      {searchOpen && (
        <div className="md:hidden px-4 pb-3 border-b-2 border-black bg-[#fed828]">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search all shoe models..."
              className="w-full bg-white text-sm text-black font-black pl-9 pr-3 py-2 rounded-xl border-2 border-black focus:outline-none focus:border-red-600 placeholder:text-gray-500"
              autoFocus
            />
            <Search className="w-4 h-4 text-black absolute left-3 top-2.5" />
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu - Yellow background with Red & Green boxes */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#fed828] border-t-2 border-black px-6 py-5 space-y-4 shadow-2xl">
          <div className="space-y-2 font-black text-sm">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleSelectPage('women')}
                className={`py-2 px-3 rounded-xl border-2 text-xs font-black text-left ${
                  currentPage === 'women'
                    ? 'bg-emerald-600 text-white border-black'
                    : 'bg-white text-black border-black'
                }`}
              >
                Women's Shoes
              </button>

              <button
                onClick={() => handleSelectPage('men')}
                className={`py-2 px-3 rounded-xl border-2 text-xs font-black text-left ${
                  currentPage === 'men'
                    ? 'bg-red-600 text-white border-black'
                    : 'bg-white text-black border-black'
                }`}
              >
                Men's Shoes
              </button>

              <button
                onClick={() => handleSelectPage('boys')}
                className={`py-2 px-3 rounded-xl border-2 text-xs font-black text-left ${
                  currentPage === 'boys'
                    ? 'bg-emerald-600 text-white border-black'
                    : 'bg-white text-black border-black'
                }`}
              >
                Boys' Sneakers
              </button>

              <button
                onClick={() => handleSelectPage('sports')}
                className={`py-2 px-3 rounded-xl border-2 text-xs font-black text-left ${
                  currentPage === 'sports'
                    ? 'bg-red-600 text-white border-black'
                    : 'bg-white text-black border-black'
                }`}
              >
                Sports & Cleats
              </button>
            </div>

            {/* New Pages in Mobile Menu */}
            <div className="pt-2 space-y-2">
              <button
                onClick={() => handleSelectPage('services')}
                className={`block w-full text-left py-2 px-3 rounded-xl border-2 ${
                  currentPage === 'services'
                    ? 'bg-emerald-600 text-white border-black'
                    : 'bg-white text-black border-black'
                }`}
              >
                🛠️ Services & Care
              </button>

              <button
                onClick={() => handleSelectPage('about')}
                className={`block w-full text-left py-2 px-3 rounded-xl border-2 ${
                  currentPage === 'about'
                    ? 'bg-red-600 text-white border-black'
                    : 'bg-white text-black border-black'
                }`}
              >
                📖 About Our Brand
              </button>

              <button
                onClick={() => handleSelectPage('contact')}
                className={`block w-full text-left py-2 px-3 rounded-xl border-2 ${
                  currentPage === 'contact'
                    ? 'bg-emerald-600 text-white border-black'
                    : 'bg-white text-black border-black'
                }`}
              >
                📞 Contact & Locations
              </button>

              <button
                onClick={() => handleSelectPage('admin')}
                className={`block w-full text-left py-2 px-3 rounded-xl border-2 ${
                  currentPage === 'admin'
                    ? 'bg-red-600 text-white border-black'
                    : 'bg-black text-amber-400 border-black'
                }`}
              >
                🛡️ Admin Console
              </button>
            </div>
          </div>

          <div className="pt-3 border-t-2 border-black flex items-center justify-between text-xs font-black text-black">
            <span>Currency: <strong className="text-red-600">{currency}</strong></span>
            <span className="text-emerald-800">1 USD = 280 PKR</span>
          </div>
        </div>
      )}
    </header>
  );
};
