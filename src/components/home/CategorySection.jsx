import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageWithFallback from '../ImageWithFallback'
import { CharkhaMotif } from './CharkhaMotif'

const REAL_CATEGORY_GALLERY = [
  '/images/hero-maroon-brocade.jpg',
  '/images/hero-banarasi-duo.jpg',
  '/images/hero-cream-lotus.jpg',
  '/images/hero-magenta-linen.jpg',
  '/images/hero-rainbow-weave.jpg',
  'https://res.cloudinary.com/s5vbx3l6/image/upload/f_auto,q_auto:good,c_limit,w_1200/v1796017335/20250722_155012.jpg',
  '/images/DSC_0437.webp',
  '/images/DSC_0448.webp',
  '/images/DSC_0453.webp',
  '/images/DSC_0639.webp',
  '/images/Screenshot_20261005_171115_Gallery.webp',
  '/images/Screenshot_20261005_171121_Gallery.webp',
]

const CATEGORY_IMAGE_KEYWORDS = [
  { keywords: ['banarasi', 'brocade', 'zari', 'bridal'], image: '/images/hero-maroon-brocade.jpg' },
  { keywords: ['banarsi', 'kanjivaram', 'silk weave'], image: '/images/hero-banarasi-duo.jpg' },
  { keywords: ['kora', 'organza', 'tissue', 'prism'], image: '/images/hero-rainbow-weave.jpg' },
  { keywords: ['linen', 'chanderi', 'maheshwari', 'cotton', 'mulmul'], image: '/images/hero-magenta-linen.jpg' },
  { keywords: ['tussar', 'lotus', 'matka', 'muslin', 'ivory', 'cream', 'silk'], image: '/images/hero-cream-lotus.jpg' },
  {
    keywords: ['buti', 'palette', 'festive', 'wedding', 'handloom'],
    image:
      'https://res.cloudinary.com/s5vbx3l6/image/upload/f_auto,q_auto:good,c_limit,w_1200/v1796017335/20250722_155012.jpg',
  },
]

function resolveCategoryImage(category, products = [], index = 0) {
  const directImage = typeof category?.image === 'string' ? category.image.trim() : ''
  if (directImage) return directImage

  const normalizedName = String(category?.name || '').trim().toLowerCase()

  if (normalizedName && Array.isArray(products) && products.length > 0) {
    const pickProductImage = (item) =>
      Array.isArray(item?.images) ? item.images.find((src) => typeof src === 'string' && src.trim()) : ''

    const exactMatch = products.find(
      (item) => String(item?.category || '').trim().toLowerCase() === normalizedName && pickProductImage(item),
    )
    if (exactMatch) return pickProductImage(exactMatch)

    const partialMatch = products.find((item) => {
      const itemCategory = String(item?.category || '').trim().toLowerCase()
      return (
        itemCategory &&
        (itemCategory.includes(normalizedName) || normalizedName.includes(itemCategory)) &&
        pickProductImage(item)
      )
    })
    if (partialMatch) return pickProductImage(partialMatch)
  }

  const keywordMatch = CATEGORY_IMAGE_KEYWORDS.find(({ keywords }) =>
    keywords.some((kw) => normalizedName.includes(kw)),
  )
  if (keywordMatch) return keywordMatch.image

  const hash = normalizedName
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), Math.abs(index))
  return REAL_CATEGORY_GALLERY[hash % REAL_CATEGORY_GALLERY.length]
}

function CategorySection({ categories, products = [] }) {
  const sectionRef = useRef(null)
  const scrollRef = useRef(null)
  const scrollPosRef = useRef(0)
  const expectedScrollLeftRef = useRef(0)
  const halfWidthRef = useRef(0)
  const isHoveredRef = useRef(false)
  const isTouchingRef = useRef(false)
  const isUserScrollingRef = useRef(false)
  const resumeTimerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  const visibleCategories = categories.slice(0, 10)
  const shouldLoop = visibleCategories.length > 1
  const displayCategories = shouldLoop ? [...visibleCategories, ...visibleCategories] : visibleCategories

  useEffect(() => {
    const section = sectionRef.current
    const container = scrollRef.current
    if (!section || !container || !shouldLoop) return undefined

    const updateHalfWidth = () => {
      halfWidthRef.current = container.scrollWidth / 2
    }
    updateHalfWidth()

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(updateHalfWidth)
      : null
    resizeObserver?.observe(container)

    const intersectionObserver = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          ([entry]) => setIsVisible(entry.isIntersecting),
          { threshold: 0.05 },
        )
      : null
    intersectionObserver?.observe(section)

    return () => {
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
    }
  }, [shouldLoop, visibleCategories.length])

  useEffect(() => {
    const container = scrollRef.current
    if (!container || !shouldLoop || !isVisible) return undefined

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return undefined

    let frameId
    let lastTime = performance.now()
    const pixelsPerSecond = 38

    const step = (now) => {
      const delta = Math.min(now - lastTime, 50)
      lastTime = now

      if (
        !document.hidden &&
        !isHoveredRef.current &&
        !isTouchingRef.current &&
        !isUserScrollingRef.current
      ) {
        const halfWidth = halfWidthRef.current
        if (halfWidth > 0) {
          scrollPosRef.current += (pixelsPerSecond * delta) / 1000
          if (scrollPosRef.current >= halfWidth) {
            scrollPosRef.current -= halfWidth
          }
          container.scrollLeft = scrollPosRef.current
          expectedScrollLeftRef.current = container.scrollLeft
        }
      }

      frameId = window.requestAnimationFrame(step)
    }

    frameId = window.requestAnimationFrame(step)
    return () => {
      window.cancelAnimationFrame(frameId)
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    }
  }, [isVisible, shouldLoop])

  const scheduleAutoResume = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(() => {
      isUserScrollingRef.current = false
      if (scrollRef.current) {
        scrollPosRef.current = scrollRef.current.scrollLeft
        expectedScrollLeftRef.current = scrollRef.current.scrollLeft
      }
    }, 1200)
  }

  const handleTouchStart = () => {
    isTouchingRef.current = true
    isUserScrollingRef.current = true
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    if (scrollRef.current) {
      scrollPosRef.current = scrollRef.current.scrollLeft
    }
  }

  const handleTouchEnd = () => {
    isTouchingRef.current = false
    scheduleAutoResume()
  }

  const handleManualScroll = () => {
    const container = scrollRef.current
    if (!container) return

    if (
      isTouchingRef.current ||
      isHoveredRef.current ||
      Math.abs(container.scrollLeft - expectedScrollLeftRef.current) > 2
    ) {
      isUserScrollingRef.current = true
      scrollPosRef.current = container.scrollLeft
      expectedScrollLeftRef.current = container.scrollLeft
      scheduleAutoResume()
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip border-b border-[#ebe2d0] bg-[#fffdf9] py-12 sm:py-16"
      id="collections"
    >
      <CharkhaMotif className="pointer-events-none absolute -right-14 top-4 h-[260px] w-[400px] text-[#b88a3e] opacity-[0.045]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-7">
        <div className="mb-7 flex items-end justify-between gap-3 sm:mb-9 sm:gap-4">
          <div className="min-w-0 text-left">
            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#85642e] sm:text-xs">
              Curated Categories
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-[28px] font-medium leading-tight tracking-tight text-[#2c1e19] sm:text-[42px]"
            >
              The House Collections
            </h2>
          </div>

          <Link
            to="/shop"
            className="group inline-flex shrink-0 items-center gap-1.5 border-b border-[#2c1e19]/60 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2c1e19] transition hover:border-[#85642e] hover:text-[#85642e] sm:text-xs"
          >
            View all
            <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div
          ref={scrollRef}
          onMouseEnter={() => {
            isHoveredRef.current = true
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false
            scheduleAutoResume()
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onScroll={handleManualScroll}
          className="-mx-4 flex gap-3.5 overflow-x-auto overscroll-x-contain px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:gap-5 sm:px-0"
        >
          {displayCategories.map((category, index) => (
            <Link
              key={`${category.id || category.name}-${index}`}
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="group relative h-[320px] w-[72vw] max-w-[300px] shrink-0 overflow-hidden rounded-[6px] border border-[#e6decb] bg-[#3b2c25] shadow-xs transition duration-500 hover:shadow-[0_18px_40px_-18px_rgba(44,30,25,0.28)] sm:h-[380px] sm:w-[300px] lg:w-[340px]"
            >
              <ImageWithFallback
                src={resolveCategoryImage(category, products, index)}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#19120e]/85 via-[#19120e]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white sm:p-5">
                <div className="min-w-0">
                  <span
                    style={{ fontFamily: "'Cardo', Georgia, serif" }}
                    className="block truncate text-lg font-normal uppercase tracking-[0.2em] text-[#fffdf9] sm:text-xl"
                  >
                    {category.name.replace(' Sarees', '')}
                  </span>
                  {category.accent && (
                    <span className="mt-1 block truncate text-xs text-white/75">{category.accent}</span>
                  )}
                </div>
                <ArrowRight
                  size={16}
                  className="mb-1 shrink-0 text-[#d9b676] transition-transform duration-300 group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategorySection
