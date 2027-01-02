import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import WishlistProductCard from '../WishlistProductCard'

function ShopPageContent({
  filteredProducts,
  toggleWishlist,
  wishlist,
  selectedCategory,
  shopTabs,
  setSelectedCategory,
  sortBy,
  setSortBy,
}) {
  const selectedTab = shopTabs.find((tab) => tab.category === selectedCategory)
  const activeTab =
    selectedTab?.name ||
    shopTabs.find((tab) => tab.productCategory === selectedCategory)?.name ||
    'All'

  const isAll = selectedCategory === 'All'
  const headingCategory = isAll
    ? 'All Collections'
    : activeTab !== 'All'
      ? activeTab
      : selectedCategory.replace(/ Sarees$/, '')

  const productCount = filteredProducts.length
  const tabsRef = useRef(null)
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false })
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollButtons = () => {
    const el = tabsRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 2)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
  }

  useEffect(() => {
    updateScrollButtons()
    window.addEventListener('resize', updateScrollButtons)
    return () => window.removeEventListener('resize', updateScrollButtons)
  }, [shopTabs])

  const scrollTabs = (direction) => {
    const el = tabsRef.current
    if (!el) return
    el.scrollBy({ left: direction * 300, behavior: 'smooth' })
  }

  const handleMouseDown = (event) => {
    const el = tabsRef.current
    if (!el) return
    dragStateRef.current = {
      active: true,
      startX: event.pageX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    }
  }

  const handleMouseMove = (event) => {
    const state = dragStateRef.current
    const el = tabsRef.current
    if (!state.active || !el) return
    const deltaX = event.pageX - state.startX
    if (Math.abs(deltaX) > 6) {
      state.moved = true
    }
    if (state.moved) {
      el.scrollLeft = state.startScrollLeft - deltaX
    }
  }

  const handleMouseUp = () => {
    dragStateRef.current.active = false
    window.setTimeout(() => {
      dragStateRef.current.moved = false
    }, 50)
  }

  const handleMouseLeave = () => {
    dragStateRef.current.active = false
    dragStateRef.current.moved = false
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#fffaf0]">
        <svg
          className="pointer-events-none absolute -right-24 top-0 h-full w-[72%] opacity-[0.12] sm:w-1/2"
          viewBox="0 0 520 420"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="shop-diamonds" width="78" height="78" patternUnits="userSpaceOnUse">
              <path d="M39 1 77 39 39 77 1 39Z" stroke="#b88a3e" strokeWidth="1.2" />
              <path d="M39 21 57 39 39 57 21 39Z" stroke="#b88a3e" strokeWidth="1" />
              <circle cx="39" cy="39" r="3" fill="#b88a3e" />
            </pattern>
          </defs>
          <rect width="520" height="420" fill="url(#shop-diamonds)" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 pb-4 pt-6 sm:px-7 sm:pb-8 sm:pt-9">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#71645b] sm:mb-10 sm:text-base">
            <Link to="/" className="hover:text-[#2c1e19]">
              Home
            </Link>
            <ChevronRight size={17} aria-hidden="true" />
            {isAll ? (
              <span className="font-semibold text-[#2c1e19]">Collections</span>
            ) : (
              <>
                <Link to="/shop" className="hover:text-[#2c1e19]">
                  Collections
                </Link>
                <ChevronRight size={17} aria-hidden="true" />
                <span className="font-semibold text-[#2c1e19]">{activeTab}</span>
              </>
            )}
          </nav>

          <div className="max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#81622f] sm:text-sm">
              <span className="h-2.5 w-2.5 rotate-45 bg-[#b88a3e]" aria-hidden="true" />
              Doritaaga
            </span>
            <h1 className="font-serif text-[34px] font-semibold leading-[1.1] tracking-tight text-[#2c1e19] sm:text-5xl lg:text-[54px]">
              {isAll ? (
                <>
                  All <span className="text-[#b98791]">Collections</span>
                </>
              ) : (
                headingCategory
              )}
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm leading-6 text-[#6b5f55] sm:mt-4 sm:text-lg sm:leading-8">
              Handpicked weaves, curated by fabric and craft. Find the one that feels like you.
            </p>
          </div>
        </div>

        <div className="relative mt-4 border-b border-[#e5dcc8]">
          <div className="relative mx-auto max-w-7xl">
            <div
              ref={tabsRef}
              onScroll={updateScrollButtons}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseLeave}
              className={`flex select-none snap-x gap-2.5 overflow-x-auto px-4 pb-4 sm:gap-3 sm:px-7 md:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                canScrollLeft || canScrollRight ? 'md:cursor-grab md:active:cursor-grabbing' : ''
              }`}
            >
              {shopTabs.map((tab) => {
                const isActive = activeTab === tab.name
                return (
                  <button
                    key={tab.name}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      if (dragStateRef.current.moved) return
                      setSelectedCategory(tab.category)
                    }}
                    className={`shrink-0 snap-start rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                      isActive
                        ? 'border-[#b88a3e] bg-[#b88a3e] font-semibold text-[#2c1e19] shadow-sm'
                        : 'border-[#ded5c3] bg-[#fffdf7] text-[#493b32] hover:border-[#b88a3e] hover:text-[#85642e]'
                    }`}
                  >
                    {tab.name}
                  </button>
                )
              })}
            </div>

            {canScrollLeft && (
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden items-center bg-gradient-to-r from-[#fffaf0] via-[#fffaf0]/90 to-transparent pb-4 pl-2 pr-6 md:flex">
                <button
                  type="button"
                  onClick={() => scrollTabs(-1)}
                  aria-label="Scroll categories left"
                  className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#d6cbb5] bg-[#fffdf7] text-[#2c1e19] shadow-md transition hover:scale-105 hover:border-[#b88a3e] hover:text-[#85642e]"
                >
                  <ChevronLeft size={18} />
                </button>
              </div>
            )}

            {canScrollRight && (
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden items-center bg-gradient-to-l from-[#fffaf0] via-[#fffaf0]/90 to-transparent pb-4 pl-6 pr-2 md:flex">
                <button
                  type="button"
                  onClick={() => scrollTabs(1)}
                  aria-label="Scroll categories right"
                  className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#d6cbb5] bg-[#fffdf7] text-[#2c1e19] shadow-md transition hover:scale-105 hover:border-[#b88a3e] hover:text-[#85642e]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="shop-products"
        className="scroll-mt-28 border-t border-[#e2d9c5] bg-[#f4efdf] py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-7">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#81622f]">
                Explore the weave
              </span>
              <h2 className="mt-2 font-serif text-[26px] font-semibold tracking-tight text-[#2c1e19] sm:text-4xl">
                {isAll ? 'All sarees' : activeTab}
              </h2>
              <p className="mt-2 text-sm text-[#71645b]">
                {productCount} {productCount === 1 ? 'piece' : 'pieces'} in this collection
              </p>
            </div>

            <label htmlFor="shop-sort" className="flex items-center gap-2 text-sm text-[#71645b]">
              Sort by
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-xl border border-[#ddd4bf] bg-[#fffdf7] px-3 py-2.5 text-[#2c1e19] outline-none focus:border-[#b88a3e]"
              >
                <option value="featured">Featured</option>
                <option value="popular">Popularity</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>

          {productCount ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <WishlistProductCard
                  key={product.id}
                  product={product}
                  toggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#ddd4bf] bg-[#fffdf7] px-5 py-14 text-center text-[#71645b]">
              <p>No sarees in this collection yet.</p>
              {!isAll && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="rounded-full border border-[#b88a3e] px-5 py-2 text-sm font-semibold text-[#85642e] hover:bg-[#b88a3e] hover:text-[#2c1e19]"
                >
                  View all collections
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default ShopPageContent