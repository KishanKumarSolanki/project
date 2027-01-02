import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../ProductCard'

function BestSellersSection({ bestSellers, addToCart, toggleWishlist, wishlist }) {
  return (
    <section className="overflow-x-clip bg-[#faf6ec]/75 py-12 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-7">
        <div className="mb-7 flex items-end justify-between gap-3 sm:mb-10 sm:gap-4">
          <div className="min-w-0 text-left">
            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#85642e] sm:text-xs">
              Curated Favourites
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-[28px] font-medium leading-tight tracking-tight text-[#2c1e19] sm:text-[42px]"
            >
              Signature Weaves
            </h2>
            <p className="mt-1.5 text-sm text-[#71645b] sm:text-base">
              Most cherished handloom drapes right now
            </p>
          </div>
          <Link
            to="/shop?sort=popular"
            className="group inline-flex shrink-0 items-center gap-1.5 border-b border-[#2c1e19]/60 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2c1e19] transition hover:border-[#85642e] hover:text-[#85642e] sm:text-xs"
          >
            View all
            <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3.5 overflow-x-auto overscroll-x-contain px-4 pb-3 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:gap-5 sm:px-0 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              isWishlisted={wishlist.includes(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default BestSellersSection
