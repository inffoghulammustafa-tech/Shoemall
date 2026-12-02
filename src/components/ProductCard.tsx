import React, { useState } from 'react';
import { Eye, Heart, ShoppingBag, Star, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatCurrency } from '../data/products';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  isWishlisted: boolean;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  onQuickView: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const [imageError, setImageError] = useState(false);
  const [addedAnim, setAddedAnim] = useState(false);
  const [showCrop, setShowCrop] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 900);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product);
  };

  const activeImageUrl = showCrop && product.refCrop ? product.refCrop : product.image;

  return (
    <div
      onClick={() => onQuickView(product)}
      className="realistic-shoe-card relative flex flex-col justify-between group cursor-pointer p-3 sm:p-4 rounded-3xl transition-all duration-300 hover:bg-blue-900/[0.04]"
    >
      {/* Product Image Area - Frameless, Realistic Floating Shoe, Extra Big Size */}
      <div className="relative w-full h-72 sm:h-84 flex items-center justify-center overflow-visible">
        
        {/* Soft Radial Ground Shadow for Hyper-Realistic 3D Footwear Depth */}
        <div className="absolute bottom-2 w-3/4 h-8 bg-blue-950/20 rounded-full blur-xl group-hover:scale-95 group-hover:opacity-40 transition-all duration-300 pointer-events-none" />

        {/* Authenticity / Status Badge (Floating Minimalist) */}
        <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5 pointer-events-none">
          <span className="text-[10px] font-mono font-black tracking-wider px-2.5 py-0.5 rounded-full bg-blue-800 border border-amber-400 text-white shadow-md">
            {product.badge}
          </span>
        </div>

        {/* Wishlist Heart Button - Clean Floating Pill */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 p-2.5 rounded-full bg-white/90 hover:bg-white text-black hover:text-red-600 transition-all z-10 shadow-lg border border-black/10 backdrop-blur-sm transform hover:scale-110"
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'fill-red-600 text-red-600' : 'stroke-current'
            }`}
          />
        </button>

        {/* Main Footwear Image - Big Size, Realistic Natural Shadow, Zero Box Frame */}
        {!imageError ? (
          <img
            src={activeImageUrl}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="shoe-real-image max-h-64 sm:max-h-76 w-auto object-contain mx-auto transition-transform duration-300 drop-shadow-[0_20px_28px_rgba(0,0,0,0.30)] select-none"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-black">
            <span className="text-5xl mb-2">👟</span>
            <span className="text-xs font-black">{product.name}</span>
          </div>
        )}

        {/* Floating Controls Overlay (Visible on Hover) */}
        <div className="absolute bottom-3 inset-x-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity z-10">
          {product.refCrop ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowCrop(!showCrop);
              }}
              className="px-3 py-1 rounded-full bg-black/85 hover:bg-black text-[10px] font-black text-white flex items-center gap-1 shadow-lg backdrop-blur-sm"
              title="Toggle HD Studio Photo vs Moodboard Sheet Tile"
            >
              <ImageIcon className="w-3 h-3 text-yellow-300" />
              <span>{showCrop ? 'Full HD' : 'Sheet Tile'}</span>
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-3.5 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-black text-xs flex items-center space-x-1 shadow-xl ml-auto transform hover:scale-105 transition-transform"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Full View</span>
          </button>
        </div>
      </div>

      {/* Realistic Product Details (Clean, Borderless, Bold Black & Red) */}
      <div className="pt-3 px-1 flex-1 flex flex-col justify-between">
        <div>
          {/* Subcategory & Rating */}
          <div className="flex items-center justify-between text-xs mb-1 font-mono">
            <span className="capitalize text-[11px] text-red-600 font-black truncate max-w-[180px]">
              {product.subcategory || `${product.gender} · ${product.category}`}
            </span>
            <div className="flex items-center space-x-1 shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span className="text-black text-xs font-black">{product.rating}.0</span>
              <span className="text-black/60 text-[10px] font-bold">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title in Bold Black */}
          <h4 className="text-base sm:text-lg font-black text-black group-hover:text-red-600 transition-colors line-clamp-1 font-display">
            {product.name}
          </h4>

          {/* Short description in Bold Black */}
          <p className="text-xs text-black/80 mt-1 line-clamp-2 leading-relaxed font-bold">
            {product.desc}
          </p>

          {/* Sizes Indicator */}
          <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-black font-black font-mono">
            <span>Sizes:</span>
            <span className="text-red-600">EU {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}</span>
          </div>
        </div>

        {/* Price & Add to Cart Baseline */}
        <div className="mt-4 pt-2.5 border-t border-blue-900/15 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-black/80 block uppercase font-black tracking-wider">
              Price
            </span>
            <span className="text-lg sm:text-xl font-black text-red-600 font-mono tabular-nums">
              {formatCurrency(product.priceUSD, currency)}
            </span>
          </div>

          {/* Add to Cart Button in Royal Blue with Golden Border */}
          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`px-4 py-2.5 rounded-full text-xs font-black shadow-lg transition-all duration-200 flex items-center space-x-1.5 whitespace-nowrap ${
              product.inStock
                ? 'bg-blue-700 hover:bg-blue-800 text-white border-2 border-amber-400 transform active:scale-95 hover:shadow-xl cursor-pointer'
                : 'bg-white text-black border border-black/30 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-4 h-4 text-white" />
            <span>
              {!product.inStock ? 'Out of Stock' : addedAnim ? 'Added!' : 'Add to Cart'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
