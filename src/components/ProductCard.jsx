import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'
import ImageWithFallback from './ImageWithFallback'

function ProductCard({ product, addToCart, toggleWishlist, isWishlisted, className = '' }) {
  const isOutOfStock = Number(product.stock) < 1
  const roundedRating = Math.round(Number(product.rating) || 0)

  return (
    <article
      className={`group flex w-[74vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[6px] border border-[#e7decd] bg-[#fffdf9] shadow-[0_6px_20px_rgba(44,30,25,0.03)] transition duration-400 hover:-translate-y-0.5 hover:border-[#c9ab70] hover:shadow-[0_18px_36px_-18px_rgba(44,30,25,0.16)] md:w-auto md:max-w-none ${className}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#efe8da]">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`} className="block h-full w-full">
          <ImageWithFallback
            src={product.images[0]}
            alt={product.name}
            maxWidth={800}
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
          />
        </Link>
        <span className="pointer-events-none absolute left-3 top-3 rounded-[2px] bg-[#1f1712]/80 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f7efe4] backdrop-blur-xs">
          {product.badge || 'Handwoven'}
        </span>
        {product.discount > 0 && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-[2px] bg-[#009e78] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            -{product.discount}%
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-[#fffdf9]/90 shadow-xs backdrop-blur-xs transition hover:scale-105 ${
            isWishlisted ? 'text-[#b98791]' : 'text-[#493b32] hover:text-[#b98791]'
          }`}
        >
          <Heart size={17} strokeWidth={1.8} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em]">
          <span className="truncate font-semibold text-[#85642e]">
            {product.fabric || product.category}
          </span>
          <span className="shrink-0 text-[#8a7d71]">{product.category.replace(' Sarees', '')}</span>
        </div>

        <Link to={`/product/${product.id}`} className="mt-1.5 block">
          <h3
            style={{ fontFamily: "'Cardo', 'Playfair Display', Georgia, serif" }}
            className="line-clamp-1 text-lg font-normal tracking-tight text-[#2c1e19] transition group-hover:text-[#85642e]"
          >
            {product.name}
          </h3>
        </Link>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5"
            role="img"
            aria-label={`${product.rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={13}
                fill={star <= roundedRating ? 'currentColor' : 'none'}
                className={star <= roundedRating ? 'text-[#c8963e]' : 'text-[#ded5c4]'}
              />
            ))}
            <span className="ml-1 text-[11px] font-medium text-[#7c7065]">({product.reviews})</span>
          </div>
          {isOutOfStock ? (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#85642e]">
              Preorder · 15d
            </span>
          ) : product.stock < 3 ? (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#b4232b]">
              Only {product.stock} left
            </span>
          ) : null}
        </div>

        <div className="mb-3.5 mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <strong className="text-base font-bold tracking-tight text-[#2c1e19] sm:text-lg">
            {formatPrice(product.discountedPrice)}
          </strong>
          {product.discount > 0 && (
            <span className="text-xs text-[#8a7e72] line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product, 1)}
          className="mt-auto inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[3px] bg-[#241b16] px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#fffdf9] transition hover:bg-[#85642e]"
        >
          <ShoppingBag size={14} />
          {isOutOfStock ? 'Preorder (15 days)' : 'Add to bag'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard
