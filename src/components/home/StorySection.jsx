import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CharkhaMotif } from './CharkhaMotif'

function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden border-y border-[#ebe2d0] bg-[#fffdf9] px-4 py-14 sm:px-7 sm:py-22"
    >
      {/* Large heritage Charkha watermark woven gently behind story copy */}
      <CharkhaMotif className="pointer-events-none absolute -left-14 top-1/2 h-[340px] w-[520px] -translate-y-1/2 text-[#b88a3e] opacity-[0.065]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left column: Editorial Heritage Narrative (Tilfi reference style) */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <span className="mb-4 inline-flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#85642e] lg:justify-start">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#b88a3e]" />
            Doritaaga By Kirti · Since 2015
          </span>

          <h2
            style={{ fontFamily: "'Cardo', 'Playfair Display', Georgia, serif" }}
            className="text-[40px] font-normal leading-[1.08] tracking-tight text-[#2c1e19] sm:text-6xl"
          >
            Handcrafted
            <br />
            <span
              style={{ fontFamily: "'Great Vibes', cursive" }}
              className="mt-1 inline-block text-[52px] font-normal tracking-normal text-[#85642e] sm:text-[70px]"
            >
              with Love
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#5c5147] sm:text-lg lg:mx-0">
            Born in 2015 from a passion for Indian textiles and shaped by a defence background,
            Doritaaga celebrates handloom heritage while empowering women weavers and artisans across
            India.
          </p>

          <div className="mx-auto mt-8 grid max-w-lg grid-cols-3 divide-x divide-[#e4dac5] border-y border-[#e4dac5] py-5 lg:mx-0">
            {[
              ['500+', 'Artisans'],
              ['20+', 'Craft clusters'],
              ['1000+', 'Unique weaves'],
            ].map(([value, label]) => (
              <div key={label} className="px-2 sm:px-4 first:pl-0">
                <strong
                  style={{ fontFamily: "'Cardo', 'Playfair Display', Georgia, serif" }}
                  className="block text-2xl font-normal tracking-tight text-[#2c1e19] sm:text-4xl"
                >
                  {value}
                </strong>
                <span className="mt-1 block text-[10px] font-semibold uppercase leading-4 tracking-[0.16em] text-[#7a6d61] sm:text-[11px]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:mt-9 lg:justify-start">
            <Link
              to="/shop"
              className="group inline-flex min-h-11 items-center gap-3 rounded-[2px] bg-[#cfb073] px-8 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#1f1712] shadow-xs transition hover:bg-[#bfa062]"
            >
              Discover Collection
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/our-story"
              className="border-b border-[#2c1e19]/60 pb-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#2c1e19] transition hover:border-[#85642e] hover:text-[#85642e]"
            >
              Read Our Story
            </Link>
          </div>
        </div>

        {/* Right column: Crisp Couture Showcase Collage */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
          {/* Left sub-column */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <Link
              to="/shop"
              className="group relative h-[260px] overflow-hidden rounded-[4px] border border-[#e6decb] bg-[#2c1e19] sm:h-[340px]"
            >
              <img
                src="/images/hero-emerald-banarasi.jpg"
                alt="Emerald green and gold zari handwoven Banarasi work saree"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-4 text-center sm:p-6">
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-white/95">
                  Work Sarees
                </span>
                <span className="mt-3 inline-flex items-center justify-center rounded-[2px] bg-[#fffdf9]/90 px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1f1712] backdrop-blur-xs transition group-hover:bg-[#d9b676]">
                  Discover
                </span>
              </div>
            </Link>

            <div className="group relative h-[145px] overflow-hidden rounded-[4px] border border-[#e6decb] bg-[#2c1e19] sm:h-[180px]">
              <img
                src="/images/hero-banarasi-duo.jpg"
                alt="Two women draped in maroon and charcoal Banarasi silk sarees"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_18%] transition duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right sub-column */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="group relative h-[135px] overflow-hidden rounded-[4px] border border-[#e6decb] bg-[#2c1e19] sm:h-[168px]">
              <img
                src="/images/hero-cream-lotus.jpg"
                alt="Cream silk handwoven saree with olive zari border"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_15%] transition duration-700 group-hover:scale-105"
              />
            </div>

            <div className="group relative h-[135px] overflow-hidden rounded-[4px] border border-[#e6decb] bg-[#2c1e19] sm:h-[168px]">
              <img
                src="/images/hero-magenta-linen.jpg"
                alt="Rani pink silver zari handloom linen saree"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
            </div>

            <div className="group relative h-[120px] overflow-hidden rounded-[4px] border border-[#e6decb] bg-[#2c1e19] sm:h-[168px]">
              <img
                src="https://res.cloudinary.com/s5vbx3l6/image/upload/f_auto,q_auto:good,c_limit,w_1200/v1796017335/20250722_155012.jpg"
                alt="Traditional handloom gold buti silk weave palette"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StorySection
