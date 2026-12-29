import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'
import ImageWithFallback from './ImageWithFallback'

function ProductCard({ product, addToCart, toggleWishlist, isWishlisted, className = '' }) {
  const isOutOfStock = Number(product.stock) < 1
  const roundedRating = Math.round(Number(product.rating) || 0)

  return (
    <article
      className={`group flex w-[76vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-[#dfd4bf] bg-[#fffdf7] shadow-[0_8px_24px_rgba(44,30,25,0.05)] transition duration-400 hover:-translate-y-1 hover:border-[#b88a3e]/70 hover:shadow-[0_18px_40px_-16px_rgba(44,30,25,0.16)] md:w-auto md:max-w-none ${className}`}
    >
      <div className="relative aspect-[0.82] overflow-hidden bg-[#ede7db]">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`} className="block h-full w-full">
          <ImageWithFallback
            src={product.images[0]}
            alt={product.name}
            maxWidth={800}
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
          />
        </Link>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#2c1e19]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f7efe4] backdrop-blur-xs">
          {product.badge || 'Handwoven'}
        </span>
        {product.discount > 0 && (
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#009e78] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
            -{product.discount}%
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e6decb] bg-[#fffdf7]/95 shadow-sm backdrop-blur-xs transition hover:scale-105 ${
            isWishlisted ? 'text-[#b98791]' : 'text-[#493b32] hover:text-[#b98791]'
          }`}
        >
          <Heart size={19} strokeWidth={1.9} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <span className="truncate font-bold uppercase tracking-[0.14em] text-[#85642e]">
            {product.fabric || product.category}
          </span>
          <span className="shrink-0 text-[#7a6e63]">{product.category.replace(' Sarees', '')}</span>
        </div>

        <Link to={`/product/${product.id}`} className="mt-1.5 block">
          <h3
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="line-clamp-1 text-lg font-semibold tracking-tight text-[#2c1e19] transition group-hover:text-[#85642e]"
          >
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5"
            role="img"
            aria-label={`${product.rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={14}
                fill={star <= roundedRating ? 'currentColor' : 'none'}
                className={star <= roundedRating ? 'text-[#c8963e]' : 'text-[#d8cfbd]'}
              />
            ))}
            <span className="ml-1.5 text-xs font-medium text-[#71645b]">({product.reviews})</span>
          </div>
          {isOutOfStock ? (
            <span className="text-[11px] font-semibold text-[#85642e]">Preorder · 15d</span>
          ) : product.stock < 3 ? (
            <span className="text-[11px] font-semibold text-[#b4232b]">Only {product.stock} left!</span>
          ) : null}
        </div>

        <div className="mb-4 mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <strong className="text-lg font-bold tracking-tight text-[#2c1e19] sm:text-xl">
            {formatPrice(product.discountedPrice)}
          </strong>
          {product.discount > 0 && (
            <>
              <span className="text-xs text-[#817970] line-through sm:text-sm">
                {formatPrice(product.price)}
              </span>
              <span className="rounded-full bg-[#eaf7f1] px-2 py-0.5 text-[11px] font-semibold text-[#247b5c]">
                Save {formatPrice(product.price - product.discountedPrice)}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product, 1)}
          className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#2c1e19] px-4 text-xs font-semibold tracking-wide text-[#fffdf7] shadow-xs transition hover:bg-[#49352c] hover:shadow-md sm:text-sm"
        >
          <ShoppingBag size={16} />
          {isOutOfStock ? 'Preorder (15 days)' : 'Add to bag'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard
