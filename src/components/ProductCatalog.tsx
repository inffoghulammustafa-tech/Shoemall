import React from 'react';
import { ArrowUpDown, ArrowRight, Trophy } from 'lucide-react';
import { Product, Currency, FilterCategory, SortOption, PageType } from '../types';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  products: Product[];
  currency: Currency;
  activeFilter: FilterCategory;
  onFilterChange: (f: FilterCategory) => void;
  onNavigatePage: (page: PageType) => void;
  searchQuery: string;
  onClearSearch: () => void;
  sortOption: SortOption;
  onSortChange: (s: SortOption) => void;
  wishlist: string[];
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  onQuickView: (p: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  currency,
  activeFilter,
  onFilterChange,
  onNavigatePage,
  searchQuery,
  onClearSearch,
  sortOption,
  onSortChange,
  wishlist,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  // Apply search query filter
  let filtered = products.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.subcategory?.toLowerCase().includes(q) ||
      p.gender.toLowerCase().includes(q) ||
      p.features.some((f) => f.toLowerCase().includes(q))
    );
  });

  // Apply category filter
  if (activeFilter === 'women') {
    filtered = filtered.filter((p) => p.gender === 'women');
  } else if (activeFilter === 'men') {
    filtered = filtered.filter((p) => p.gender === 'men');
  } else if (activeFilter === 'boys') {
    filtered = filtered.filter((p) => p.gender === 'boys');
  } else if (activeFilter === 'sports') {
    filtered = filtered.filter((p) => p.category === 'sports' || p.fromImage === 4 || p.fromImage === 5 || p.fromImage === 6);
  } else if (activeFilter === 'fancy') {
    filtered = filtered.filter((p) => p.category === 'fancy');
  }

  // Apply sorting
  filtered = [...filtered].sort((a, b) => {
    if (sortOption === 'price-asc') return a.priceUSD - b.priceUSD;
    if (sortOption === 'price-desc') return b.priceUSD - a.priceUSD;
    if (sortOption === 'rating') return b.rating - a.rating;
    return 0;
  });

  const womenCount = products.filter((p) => p.gender === 'women').length;
  const menCount = products.filter((p) => p.gender === 'men').length;
  const boysCount = products.filter((p) => p.gender === 'boys').length;
  const sportsCount = products.filter((p) => p.category === 'sports' || p.fromImage === 4 || p.fromImage === 5 || p.fromImage === 6).length;

  return (
    <section id="catalog" className="relative z-10 py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* 4 Child Pages Category Filter Pills (clean floating pills without heavy boxes) */}
      {!searchQuery.trim() && (
        <div className="mb-10 text-center">
          <span className="text-xs font-mono font-black uppercase tracking-widest text-red-600 block mb-2">
            SPECIALIZED COLLECTIONS
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-black font-display mb-6">
            Explore Dedicated Departments
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigatePage('women')}
              className="px-6 py-3 rounded-full font-black bg-[#fed828] hover:bg-amber-300 text-black border-2 border-blue-900 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center space-x-2 text-xs sm:text-sm cursor-pointer"
            >
              <span>Women&apos;s Footwear</span>
              <span className="text-[11px] font-mono text-red-600">({womenCount})</span>
            </button>

            <button
              onClick={() => onNavigatePage('men')}
              className="px-6 py-3 rounded-full font-black bg-blue-700 hover:bg-blue-800 text-white border-2 border-amber-400 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center space-x-2 text-xs sm:text-sm cursor-pointer"
            >
              <span>Men&apos;s Footwear</span>
              <span className="text-[11px] font-mono text-white">({menCount})</span>
            </button>

            <button
              onClick={() => onNavigatePage('boys')}
              className="px-6 py-3 rounded-full font-black bg-[#fed828] hover:bg-amber-300 text-black border-2 border-blue-900 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center space-x-2 text-xs sm:text-sm cursor-pointer"
            >
              <span>Boys&apos; Sneakers</span>
              <span className="text-[11px] font-mono text-red-600">({boysCount})</span>
            </button>

            <button
              onClick={() => onNavigatePage('sports')}
              className="px-6 py-3 rounded-full font-black bg-blue-700 hover:bg-blue-800 text-white border-2 border-amber-400 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center space-x-2 text-xs sm:text-sm cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-red-500" />
              <span>Sports Cleats &amp; Gear</span>
              <span className="text-[11px] font-mono text-white">({sportsCount})</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Controls Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 mb-8 pb-4 border-b-2 border-blue-900/20">
        <div>
          <div className="flex items-center space-x-3">
            <h2 className="text-3xl sm:text-4xl font-black text-black font-display tracking-tight">
              ALL FOOTWEAR <span className="text-red-600">CATALOGUE</span>
            </h2>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-800 border border-amber-400 text-white font-black shadow">
              {filtered.length} Items
            </span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-black mt-1">
            Displaying realistic footwear photography in{' '}
            <strong className="text-red-600">
              {currency === 'PKR' ? 'Pakistani Rupees (PKR)' : 'US Dollars (USD)'}
            </strong>
            {searchQuery && (
              <span>
                {' '}· Matching &quot;<span className="text-red-600">{searchQuery}</span>&quot;
              </span>
            )}
          </p>
        </div>

        {/* Filter Tabs & Sort Selection */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Segmented Filter Buttons */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-blue-950/10 border border-blue-800/25 rounded-full backdrop-blur-sm">
            <button
              onClick={() => onFilterChange('all')}
              className={`px-4 py-1.5 text-xs font-black rounded-full transition-all cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'text-black hover:text-red-600'
              }`}
            >
              All ({products.length})
            </button>
            <button
              onClick={() => onFilterChange('women')}
              className={`px-4 py-1.5 text-xs font-black rounded-full transition-all cursor-pointer ${
                activeFilter === 'women'
                  ? 'bg-[#fed828] text-black border border-blue-900 shadow-md'
                  : 'text-black hover:text-red-600'
              }`}
            >
              Women ({womenCount})
            </button>
            <button
              onClick={() => onFilterChange('men')}
              className={`px-4 py-1.5 text-xs font-black rounded-full transition-all cursor-pointer ${
                activeFilter === 'men'
                  ? 'bg-blue-700 text-white shadow-md'
                  : 'text-black hover:text-red-600'
              }`}
            >
              Men ({menCount})
            </button>
            <button
              onClick={() => onFilterChange('boys')}
              className={`px-4 py-1.5 text-xs font-black rounded-full transition-all cursor-pointer ${
                activeFilter === 'boys'
                  ? 'bg-[#fed828] text-black border border-blue-900 shadow-md'
                  : 'text-black hover:text-red-600'
              }`}
            >
              Boys ({boysCount})
            </button>
            <button
              onClick={() => onFilterChange('sports')}
              className={`px-4 py-1.5 text-xs font-black rounded-full transition-all cursor-pointer ${
                activeFilter === 'sports'
                  ? 'bg-blue-700 text-white shadow-md'
                  : 'text-black hover:text-red-600'
              }`}
            >
              Sports ({sportsCount})
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-white text-xs font-black text-black rounded-full px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-700 cursor-pointer appearance-none shadow-md border-2 border-blue-800"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-black absolute right-3 top-2.5 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Grid of Realistic Big Footwear */}
      {filtered.length === 0 ? (
        <div className="p-16 text-center rounded-3xl my-8 bg-white/80 border-2 border-blue-800">
          <span className="text-6xl block mb-3">👟</span>
          <h3 className="text-2xl font-black text-black mb-2">No Shoes Match Search</h3>
          <p className="text-sm font-bold text-black mb-6 max-w-sm mx-auto">
            Try adjusting your query or resetting all filters.
          </p>
          <button
            onClick={() => {
              onFilterChange('all');
              onClearSearch();
            }}
            className="px-6 py-3 bg-blue-700 text-white border-2 border-amber-400 font-black text-xs rounded-full shadow-lg hover:bg-blue-800 transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currency={currency}
              isWishlisted={wishlist.includes(product.id)}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </section>
  );
};
