import { useEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'
import { CharkhaMotif } from './CharkhaMotif'

const REVIEWS = [
  {
    id: 'ananya-sharma',
    initials: 'AS',
    name: 'Ananya Sharma',
    city: 'Delhi',
    badgeBg: 'bg-[#f3ead8]',
    badgeText: 'text-[#85642e]',
    quote:
      '“The Banarasi silk quality is unmatched. I felt like wearing a piece of heritage on my wedding day. Every thread tells a story.”',
  },
  {
    id: 'priya-patel',
    initials: 'PP',
    name: 'Priya Patel',
    city: 'Vadodara',
    badgeBg: 'bg-[#f5e8ea]',
    badgeText: 'text-[#b98791]',
    quote:
      '“Absolutely divine design and premium fabric. The sheen of the organza is breathtaking. Fast delivery and simply perfect packaging.”',
  },
  {
    id: 'sneha-reddy',
    initials: 'SR',
    name: 'Sneha Reddy',
    city: 'Hyderabad',
    badgeBg: 'bg-[#eceae6]',
    badgeText: 'text-[#5c534a]',
    quote:
      '“The attention to detail in the zari work is breathtaking. True luxury experience from order to delivery. Will definitely order again!”',
  },
]

const MOBILE_AUTO_SCROLL_MS = 3500

function TestimonialsSection() {
  const scrollRef = useRef(null)
  const indexRef = useRef(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return undefined

    const timer = window.setInterval(() => {
      const container = scrollRef.current
      if (!container || window.innerWidth >= 768) return

      const cards = container.children
      if (!cards.length) return

      indexRef.current = (indexRef.current + 1) % cards.length
      const firstCard = cards[0]
      const targetCard = cards[indexRef.current]
      const targetLeft = targetCard.offsetLeft - firstCard.offsetLeft

      container.scrollTo({ left: targetLeft, behavior: 'smooth' })
    }, MOBILE_AUTO_SCROLL_MS)

    return () => window.clearInterval(timer)
  }, [isPaused])

  return (
    <section
      className="relative overflow-hidden bg-[#fffdf9] px-4 py-14 sm:px-7 sm:py-22"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <CharkhaMotif className="pointer-events-none absolute -right-12 bottom-6 h-[250px] w-[380px] text-[#b88a3e] opacity-[0.045]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="text-center sm:text-left">
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#85642e] sm:text-xs">
            Client Stories
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-[32px] font-medium leading-tight tracking-tight text-[#2c1e19] sm:text-[44px]"
          >
            Voices of <span className="text-[#85642e]">Elegance</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-7 text-[#71645b] sm:mx-0 sm:text-base">
            Words from women who draped Dori Taaga weaves for their cherished celebrations
          </p>
        </div>

        <div
          ref={scrollRef}
          className="-mx-4 mt-9 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 pb-3 [scrollbar-width:none] sm:mt-12 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
        >
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-[4px] border border-[#e6decb] border-t-2 border-t-[#cfb073] bg-[#faf6ec]/70 p-6 shadow-xs transition duration-300 hover:border-[#c9ab70] hover:shadow-[0_14px_34px_-18px_rgba(44,30,25,0.2)] sm:p-7 md:w-auto md:max-w-none"
            >
              <div>
                <div
                  className="flex gap-1 text-[#c8963e]"
                  role="img"
                  aria-label="5 out of 5 stars"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} fill="currentColor" />
                  ))}
                </div>
                <blockquote
                  style={{ fontFamily: "'Cardo', Georgia, serif" }}
                  className="mt-4 text-base italic leading-7 text-[#4a3d33] sm:text-lg sm:leading-8"
                >
                  {review.quote}
                </blockquote>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-[#e2d9c5] pt-4">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] text-xs font-semibold ${review.badgeBg} ${review.badgeText}`}
                >
                  {review.initials}
                </span>
                <span>
                  <strong className="block text-sm font-semibold text-[#2c1e19]">
                    {review.name}
                  </strong>
                  <small className="text-xs text-[#71645b]">{review.city}</small>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
