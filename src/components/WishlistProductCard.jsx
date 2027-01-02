import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'
import ImageWithFallback from './ImageWithFallback'

function WishlistProductCard({ product, toggleWishlist, isWishlisted = true }) {
  return (
    <article
      className="relative min-w-0 overflow-hidden rounded-2xl border border-[#ddd4bf] bg-[#fffdf7] shadow-[0_6px_18px_rgba(44,30,25,0.05)]"
    >
      <div className="relative">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`} className="group block">
          <div className="relative aspect-[0.78] overflow-hidden bg-[#ede7db]">
            <ImageWithFallback
              src={product.images[0]}
              alt={product.name}
              maxWidth={700}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute left-2.5 top-2.5 rounded-full bg-[#2c1e19] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
              {product.badge || 'Handwoven'}
            </span>
            {product.discount > 0 && (
              <span className="absolute right-2.5 top-2.5 rounded-full bg-[#009e78] px-2.5 py-1 text-[10px] font-bold text-white">
                -{product.discount}%
              </span>
            )}
          </div>
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute bottom-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#fffdf7] shadow-md transition hover:scale-105 ${isWishlisted ? 'text-[#b98791]' : 'text-[#493b32]'}`}
        >
          <Heart size={19} fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={1.8} />
        </button>
      </div>
      <Link to={`/product/${product.id}`} className="block">
        <div className="px-3 pb-3.5 pt-2.5 sm:px-3.5">
          <div className="mb-1 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.12em] text-[#b98791] sm:text-[11px]">
            <span className="truncate font-bold">{product.fabric || product.category}</span>
            <span className="shrink-0 text-[#71645b]">{product.category.replace(' Sarees', '')}</span>
          </div>
          <h2 className="font-sans line-clamp-2 min-h-[2.4rem] text-sm font-medium leading-[1.35] text-[#2c1e19] sm:text-[15px] sm:font-semibold">
            {product.name}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <strong className="text-[15px] font-bold text-[#2c1e19] sm:text-base">{formatPrice(product.discountedPrice)}</strong>
            {product.discount > 0 && <span className="text-[11px] text-[#817970] line-through sm:text-xs">{formatPrice(product.price)}</span>}
          </div>
        </div>
      </Link>
    </article>
  )
}

export default WishlistProductCard
