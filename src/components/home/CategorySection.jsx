import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageWithFallback from '../ImageWithFallback'
import { CharkhaMotif } from './CharkhaMotif'

function CategorySection({ categories }) {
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
      className="relative overflow-x-clip border-b border-[#eadfc8] bg-gradient-to-b from-[#fffaf0] to-[#fbf6ea] py-10 sm:py-16"
      id="collections"
    >
      <CharkhaMotif className="pointer-events-none absolute -right-14 top-4 h-[260px] w-[400px] text-[#b88a3e] opacity-[0.06]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-7">
        <div className="mb-6 flex items-end justify-between gap-3 sm:mb-9 sm:gap-4">
          <div className="min-w-0 text-left">
            <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#81622f]">
              <span className="h-2.5 w-2.5 rotate-45 bg-[#b88a3e]" />
              Browse Weaves
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-[28px] font-semibold leading-tight tracking-tight text-[#2c1e19] sm:text-5xl"
            >
              Shop by category
            </h2>
          </div>

          <Link
            to="/shop"
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d6cbb5] bg-[#fffdf7] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#2c1e19] shadow-sm transition duration-300 hover:border-[#b88a3e] hover:bg-[#2c1e19] hover:text-white hover:shadow-md sm:px-5 sm:py-2.5 sm:text-sm"
          >
            View all
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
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
          className="-mx-4 flex gap-4 overflow-x-auto overscroll-x-contain px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:gap-5 sm:px-0"
        >
          {displayCategories.map((category, index) => (
            <Link
              key={`${category.id || category.name}-${index}`}
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="group relative h-[300px] w-[76vw] max-w-[320px] shrink-0 overflow-hidden rounded-[26px] border border-[#dfd4bf] bg-[#513c34] shadow-[0_14px_34px_-16px_rgba(44,30,25,0.28)] transition duration-500 hover:-translate-y-1 hover:border-[#b88a3e] sm:h-[340px] sm:w-[320px] lg:w-[380px]"
            >
              <ImageWithFallback
                src={category.image}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f1511]/90 via-[#1f1511]/20 to-transparent" />
              <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-white/15 transition duration-500 group-hover:border-[#d9b676]/45" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <span
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="block text-2xl font-semibold tracking-tight sm:text-[26px]"
                >
                  {category.name.replace(' Sarees', '')}
                </span>
                {category.accent && (
                  <span className="mt-1 block line-clamp-1 text-sm text-white/80">{category.accent}</span>
                )}
                <span className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f7efe4] backdrop-blur-xs transition group-hover:border-[#d9b676] group-hover:bg-[#d9b676] group-hover:text-[#1d1410]">
                  Shop now <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategorySection
