import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CharkhaMotif } from './CharkhaMotif'

const HERO_SLIDES = [
  {
    id: 'maroon-brocade',
    image: '/images/hero-maroon-brocade.jpg',
    alt: 'Model draped in a deep maroon floral brocade Banarasi silk saree',
    eyebrow: 'FESTIVE & BRIDAL',
    title: 'Crimson Floral\nZari Brocade',
    subtitle: 'Meenakari Botanicals · Timeless Banarasi Craftsmanship',
    ctaLabel: 'VIEW COLLECTION',
    to: '/shop',
    backdrop: 'from-[#2c1518] via-[#211012] to-[#150a0c]',
  },
  {
    id: 'banarasi-duo',
    image: '/images/hero-banarasi-duo.jpg',
    alt: 'Two women draped in maroon and charcoal-black gold-woven Banarasi sarees',
    eyebrow: 'THE ETERNAL WEAVE',
    title: 'A Legacy of\nFloral & Zari',
    subtitle: 'Crimson & Obsidian Silk · Two Masterpieces in Pure Weave',
    ctaLabel: 'EXPLORE BANARASI',
    to: '/shop',
    backdrop: 'from-[#1c2220] via-[#151918] to-[#0f1111]',
  },
  {
    id: 'matka-muslin-silk',
    image: 'https://res.cloudinary.com/s5vbx3l6/image/upload/f_auto,q_auto:good,c_limit,w_1200/v1796017335/20250722_155012.jpg',
    imagePosition: 'object-center',
    alt: 'Matka Muslin Silk handwoven gold-buti sarees in ivory, black, cobalt, wine, and purple',
    eyebrow: 'HANDLOOM WEAVE',
    title: 'Matka Muslin\nSilk',
    subtitle: 'Handwoven Gold Buti · Timeless Drape in Classic Shades',
    ctaLabel: 'SHOP MATKA SILK',
    to: '/shop?search=Matka',
    backdrop: 'from-[#1a1d2b] via-[#141722] to-[#0e1018]',
  },
]

const AUTO_SCROLL_INTERVAL = 5000

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(null)

  const totalSlides = HERO_SLIDES.length

  useEffect(() => {
    if (isPaused) return undefined
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return undefined

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((current) => (current + 1) % totalSlides)
      }
    }, AUTO_SCROLL_INTERVAL)
    return () => window.clearInterval(timer)
  }, [isPaused, totalSlides])

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
    setIsPaused(true)
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current !== null) {
      const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
      const diff = touchStartX.current - endX
      if (diff > 45) {
        setActiveIndex((current) => (current + 1) % totalSlides)
      } else if (diff < -45) {
        setActiveIndex((current) => (current - 1 + totalSlides) % totalSlides)
      }
    }
    touchStartX.current = null
    setIsPaused(false)
  }

  return (
    <section
      aria-label="Featured collections"
      style={{ fontFamily: "'Cardo', Georgia, serif" }}
      className="relative w-full overflow-hidden bg-[#18110e]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Sliding track */}
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`relative h-[490px] w-full shrink-0 bg-gradient-to-br ${slide.backdrop} sm:h-[560px] md:h-[580px] lg:h-[630px]`}
          >
            {/* Mobile: Edge-to-edge couture portrait with centered Tilfi-inspired typography */}
            <img
              src={slide.image}
              alt={slide.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'low'}
              className={`h-full w-full object-cover ${slide.imagePosition || 'object-top'} md:hidden`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 md:hidden"
            />

            {/* Desktop: Gallery portrait frame + editorial typography + Charkha watermark */}
            <div className="relative mx-auto hidden h-full max-w-7xl items-center justify-between gap-12 px-10 md:flex lg:px-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-16 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,154,85,0.18)_0%,transparent_70%)]"
              />

              <CharkhaMotif className="pointer-events-none absolute -right-8 top-1/2 h-[390px] w-[580px] -translate-y-1/2 text-[#d9b676] opacity-[0.075]" />

              {/* Left: Crisp sharp-edged couture portrait */}
              <div className="relative flex h-full w-[46%] items-center justify-center py-7">
                <div className="relative h-full max-h-[540px] w-full max-w-[395px] overflow-hidden rounded-[4px] border border-[#d9b676]/30 bg-black/30 shadow-[0_28px_70px_rgba(0,0,0,0.6)]">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={index === 0 ? 'high' : 'low'}
                    className={`h-full w-full object-cover ${slide.imagePosition || 'object-top'} transition-transform duration-1000 hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                  />
                </div>
              </div>

              {/* Right: Understated editorial Cardo typography & translucent ivory CTA */}
              <div className="relative z-10 flex w-[50%] flex-col items-center text-center lg:w-[48%]">
                <span className="inline-flex items-center gap-3 text-[11px] font-normal uppercase tracking-[0.32em] text-[#d9b676]">
                  <span aria-hidden="true" className="h-px w-6 bg-[#d9b676]/60" />
                  {slide.eyebrow}
                  <span aria-hidden="true" className="h-px w-6 bg-[#d9b676]/60" />
                </span>

                <h1 className="mt-5 whitespace-pre-line text-5xl font-normal leading-[1.08] tracking-tight text-white lg:text-[62px]">
                  {slide.title}
                </h1>

                <p className="mt-4 max-w-md text-base leading-relaxed text-[#ece4d8]/90 lg:text-lg">
                  {slide.subtitle}
                </p>

                <Link
                  to={slide.to}
                  className="group mt-8 inline-flex items-center justify-center rounded-[2px] bg-[#fffdf9]/90 px-12 py-3.5 text-xs font-semibold uppercase tracking-[0.26em] text-[#1f1712] shadow-lg backdrop-blur-xs transition duration-300 hover:bg-[#d9b676] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b676]"
                >
                  <span>{slide.ctaLabel}</span>
                </Link>
              </div>
            </div>

            {/* Mobile: Centered luxury typography & signature frosted ivory Discover bar */}
            <CharkhaMotif className="pointer-events-none absolute bottom-12 right-[-36px] h-40 w-60 text-[#d9b676] opacity-[0.075] md:hidden" />
            <div className="absolute inset-0 flex items-end justify-center px-6 pb-12 text-center md:hidden">
              <div className="w-full max-w-xs">
                <p className="text-[10px] font-normal uppercase tracking-[0.28em] text-[#e5cca0]">
                  {slide.eyebrow}
                </p>

                <h1 className="mt-2 whitespace-pre-line text-[36px] font-normal leading-[1.08] tracking-tight text-white">
                  {slide.title}
                </h1>

                <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                  {slide.subtitle}
                </p>

                <Link
                  to={slide.to}
                  className="mt-5 inline-flex w-full max-w-[250px] items-center justify-center rounded-[2px] bg-[#fffdf9]/88 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#1f1712] shadow-md backdrop-blur-xs transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b676]"
                >
                  {slide.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop subtle prev/next chevrons */}
      <button
        type="button"
        onClick={() => setActiveIndex((current) => (current - 1 + totalSlides) % totalSlides)}
        aria-label="Previous hero slide"
        className="absolute left-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white/90 backdrop-blur-xs transition hover:border-[#d9b676] hover:bg-[#fffdf9] hover:text-[#1f1712] md:flex"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        onClick={() => setActiveIndex((current) => (current + 1) % totalSlides)}
        aria-label="Next hero slide"
        className="absolute right-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white/90 backdrop-blur-xs transition hover:border-[#d9b676] hover:bg-[#fffdf9] hover:text-[#1f1712] md:flex"
      >
        <ChevronRight size={18} />
      </button>

      {/* Bottom Minimalist Dots */}
      <div
        className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
        role="tablist"
        aria-label="Slide pagination"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                isActive ? 'scale-110 bg-[#fffdf9]' : 'bg-white/40 hover:bg-white/75'
              }`}
            />
          )
        })}
      </div>
    </section>
  )
}

export default HeroSection