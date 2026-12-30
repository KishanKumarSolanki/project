import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CharkhaMotif } from './CharkhaMotif'

const HERO_SLIDES = [
  {
    id: 'cream-lotus',
    image: '/images/hero-cream-lotus.jpg',
    alt: 'Model draped in a cream silk saree with olive green zari border and pink lotus motif',
    eyebrow: 'ARTISAN HANDLOOM',
    title: 'Ivory Lotus\nSilk Drape',
    subtitle: 'Olive Zari Border · Handwoven Grace with Lotus Motifs',
    ctaLabel: 'EXPLORE COLLECTION',
    to: '/shop',
    backdrop: 'from-[#24261a] via-[#1b1c14] to-[#12130e]',
  },
  {
    id: 'emerald-banarasi',
    image: '/images/hero-emerald-banarasi.jpg',
    alt: 'Model draped in an emerald green and gold zari Banarasi silk saree',
    eyebrow: 'HERITAGE ZARI WEAVE',
    title: 'Emerald Gold\nBanarasi Silk',
    subtitle: 'Regal Katan Zari · Crafted for Festive Grandeur',
    ctaLabel: 'SHOP BANARASI',
    to: '/shop?category=Banarasi',
    backdrop: 'from-[#11241c] via-[#0e1b16] to-[#09120e]',
  },
  {
    id: 'rainbow-weave',
    image: '/images/hero-rainbow-weave.jpg',
    alt: 'Model draped in a multicolour striped handloom saree with rose zari pallu',
    eyebrow: 'SIGNATURE EDITION',
    title: 'Prism Hues\nHandloom Drape',
    subtitle: 'Multi-Tone Stripes · Rose Zari Pallu for Effortless Charm',
    ctaLabel: 'DISCOVER WEAVES',
    to: '/shop?sort=new',
    backdrop: 'from-[#2a1a22] via-[#1e141a] to-[#140e12]',
  },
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
    id: 'magenta-linen',
    image: '/images/hero-magenta-linen.jpg',
    alt: 'Model draped in a rani pink handwoven linen saree with silver zari border',
    eyebrow: 'HANDWOVEN LINEN',
    title: 'Rani Pink\nSilver Zari',
    subtitle: 'Breathable Pure Linen · Delicate Butti & Woven Pallu',
    ctaLabel: 'SHOP NOW',
    to: '/shop',
    backdrop: 'from-[#2e1420] via-[#220f18] to-[#160a10]',
  },
  {
    id: 'zari-buti-stack',
    image: 'https://res.cloudinary.com/s5vbx3l6/image/upload/f_auto,q_auto:good,c_limit,w_1200/v1796017335/20250722_155012.jpg',
    imagePosition: 'object-center',
    alt: 'Curated stack of woven gold-buti silk sarees in ivory, black, cobalt, maroon, and purple',
    eyebrow: 'CURATED PALETTE',
    title: 'Jewel Tones\nin Pure Buti',
    subtitle: 'Ivory, Cobalt, Wine & Emerald Shades Woven with Fine Zari',
    ctaLabel: 'BROWSE SHADES',
    to: '/shop',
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
            className={`relative h-[560px] w-full shrink-0 bg-gradient-to-br ${slide.backdrop} sm:h-[600px] md:h-[580px] lg:h-[630px]`}
          >
            {/* Mobile: Full-bleed portrait image */}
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
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 md:hidden"
            />

            {/* Desktop: Framed editorial layout so portrait saree images show completely & cleanly */}
            <div className="relative mx-auto hidden h-full max-w-7xl items-center justify-between gap-10 px-10 md:flex lg:px-16">
              {/* Subtle warm ambient glow behind image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-16 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,154,85,0.22)_0%,transparent_70%)]"
              />

              {/* Heritage Charkha watermark behind editorial copy */}
              <CharkhaMotif className="pointer-events-none absolute -right-8 top-1/2 h-[390px] w-[580px] -translate-y-1/2 text-[#d9b676] opacity-[0.08]" />

              {/* Left: Cleanly framed portrait saree image */}
              <div className="relative flex h-full w-[48%] items-center justify-center py-7 lg:w-[46%]">
                <div className="relative h-full max-h-[540px] w-full max-w-[400px] overflow-hidden rounded-[22px] border border-[#d9b676]/35 bg-black/25 p-1.5 shadow-[0_28px_70px_rgba(0,0,0,0.6)]">
                  <div className="relative h-full w-full overflow-hidden rounded-2xl">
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
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Editorial typography & CTA */}
              <div className="relative z-10 flex w-[50%] flex-col items-end text-right lg:w-[48%]">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-[#d9b676]/30 bg-black/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#d9b676] backdrop-blur-xs">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#d9b676]" />
                  {slide.eyebrow}
                </span>

                <h1 className="mt-5 whitespace-pre-line text-5xl font-bold leading-[1.08] tracking-tight text-white lg:text-6xl">
                  {slide.title}
                </h1>

                <div className="mt-5 h-[1.5px] w-20 bg-gradient-to-l from-[#d9b676] to-transparent" />

                <p className="mt-4 max-w-md text-base leading-relaxed text-[#e6ddd2]/90 lg:text-lg">
                  {slide.subtitle}
                </p>

                <Link
                  to={slide.to}
                  className="group mt-8 inline-flex items-center justify-center gap-2.5 rounded-full border border-[#d9b676]/85 bg-[#d9b676]/15 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#f7efe4] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition duration-300 hover:border-[#d9b676] hover:bg-[#d9b676] hover:text-[#1b130f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b676]"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Mobile: Bottom-left text overlay with subtle Charkha accent */}
            <CharkhaMotif className="pointer-events-none absolute right-[-50px] top-6 h-44 w-64 text-[#d9b676] opacity-[0.11] md:hidden" />
            <div className="absolute inset-0 flex items-end justify-start px-6 pb-14 text-left md:hidden">
              <div className="max-w-sm">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d9b676]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#d9b676]" />
                  {slide.eyebrow}
                </p>

                <h1 className="mt-2 whitespace-pre-line text-[36px] font-bold leading-[1.08] tracking-tight text-white">
                  {slide.title}
                </h1>

                <div className="mt-3.5 h-[1.5px] w-14 bg-[#d9b676]/85" />

                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  {slide.subtitle}
                </p>

                <Link
                  to={slide.to}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#d9b676]/85 bg-black/40 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-xs transition hover:bg-[#d9b676] hover:text-[#1b130f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b676]"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop prev/next controls */}
      <button
        type="button"
        onClick={() => setActiveIndex((current) => (current - 1 + totalSlides) % totalSlides)}
        aria-label="Previous hero slide"
        className="absolute left-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d9b676]/35 bg-black/30 text-[#f7efe4] backdrop-blur-xs transition hover:border-[#d9b676] hover:bg-[#d9b676] hover:text-[#1b130f] md:flex"
      >
        <ChevronLeft size={19} />
      </button>
      <button
        type="button"
        onClick={() => setActiveIndex((current) => (current + 1) % totalSlides)}
        aria-label="Next hero slide"
        className="absolute right-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d9b676]/35 bg-black/30 text-[#f7efe4] backdrop-blur-xs transition hover:border-[#d9b676] hover:bg-[#d9b676] hover:text-[#1b130f] md:flex"
      >
        <ChevronRight size={19} />
      </button>

      {/* Bottom Pagination Indicators */}
      <div
        className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5"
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
              className={`h-[3px] rounded-full transition-all duration-300 ${
                isActive ? 'w-9 bg-[#d9b676]' : 'w-4 bg-white/40 hover:bg-white/75'
              }`}
            />
          )
        })}
      </div>
    </section>
  )
}

export default HeroSection