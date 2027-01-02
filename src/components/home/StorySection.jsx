import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CharkhaMotif } from './CharkhaMotif'

function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden border-y border-[#eadfc8] bg-gradient-to-b from-[#fffaf0] via-[#fbf4e3] to-[#fffaf0] px-4 py-14 sm:px-7 sm:py-22"
    >
      {/* Large heritage Charkha watermark woven gently behind story copy */}
      <CharkhaMotif className="pointer-events-none absolute -left-12 top-1/2 h-[330px] w-[520px] -translate-y-1/2 text-[#b88a3e] opacity-[0.075]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Heritage story, stats & CTA */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <span className="mb-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#dfd2b6] bg-[#fffdf7]/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#81622f] shadow-2xs lg:justify-start">
            <span className="h-2 w-2 rotate-45 bg-[#b88a3e]" />
            Doritaaga By Kirti · Since 2015
          </span>

          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-[42px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#2c1e19] sm:text-6xl"
          >
            Handcrafted
            <br />
            <span
              style={{ fontFamily: "'Great Vibes', cursive" }}
              className="mt-1 inline-block text-[52px] font-normal tracking-normal text-[#85642e] sm:text-[72px]"
            >
              with Love
            </span>
          </h2>

          <span className="mx-auto mt-6 block h-0.5 w-16 bg-gradient-to-r from-[#b88a3e] to-transparent lg:mx-0" />

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#675b51] sm:text-lg sm:leading-8 lg:mx-0">
            Born in 2015 from a passion for Indian textiles and shaped by a defence background,
            Doritaaga celebrates handloom heritage while empowering women weavers and artisans across
            India.
          </p>

          <div className="mx-auto mt-8 grid max-w-lg grid-cols-3 gap-3 sm:mt-9 sm:gap-4 lg:mx-0">
            {[
              ['500+', 'Artisans'],
              ['20+', 'Craft clusters'],
              ['1000+', 'Unique weaves'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-[#e4d9c3] bg-[#fffdf7]/85 px-3 py-4 shadow-[0_6px_20px_-14px_rgba(44,30,25,0.22)] backdrop-blur-xs"
              >
                <strong
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="block text-2xl font-semibold tracking-tight text-[#2c1e19] sm:text-3xl"
                >
                  {value}
                </strong>
                <span className="mt-1 block text-[10px] font-semibold uppercase leading-4 tracking-[0.14em] text-[#7a6d61] sm:text-xs">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-9 lg:justify-start">
            <Link
              to="/shop"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#2c1e19] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#fffdf7] shadow-sm transition hover:bg-[#49352c] hover:shadow-md"
            >
              The Collection
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/our-story"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#b88a3e] bg-[#fffdf7] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#85642e] transition hover:bg-[#b88a3e] hover:text-white"
            >
              Read Our Story
            </Link>
          </div>
        </div>

        {/* Right column: Saree showcase collage */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6">
          {/* Left sub-column */}
          <div className="flex flex-col gap-3.5 sm:gap-4">
            <Link
              to="/shop"
              className="group relative h-[260px] overflow-hidden rounded-2xl border border-[#d6c9ae] bg-[#2c1e19] shadow-[0_16px_40px_-18px_rgba(44,30,25,0.4)] sm:h-[340px]"
            >
              <img
                src="/images/hero-emerald-banarasi.jpg"
                alt="Emerald green and gold zari handwoven Banarasi work saree"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/15 transition group-hover:border-[#d9b676]/45" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-4 text-center sm:p-6">
                <div className="flex w-full items-center justify-center gap-2.5 text-white">
                  <span className="h-px w-5 bg-white/70 sm:w-8" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
                    Work Sarees
                  </span>
                  <span className="h-px w-5 bg-white/70 sm:w-8" />
                </div>
                <span className="mt-3 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2c1e19] shadow-sm transition group-hover:bg-[#d9b676]">
                  Shop Now
                </span>
              </div>
            </Link>

            <div className="group relative h-[145px] overflow-hidden rounded-2xl border border-[#d6c9ae] bg-[#2c1e19] shadow-sm sm:h-[180px]">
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
          <div className="flex flex-col gap-3.5 sm:gap-4">
            <div className="group relative h-[135px] overflow-hidden rounded-2xl border border-[#d6c9ae] bg-[#2c1e19] shadow-sm sm:h-[168px]">
              <img
                src="/images/hero-cream-lotus.jpg"
                alt="Cream silk handwoven saree with olive zari border"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_15%] transition duration-700 group-hover:scale-105"
              />
            </div>

            <div className="group relative h-[135px] overflow-hidden rounded-2xl border border-[#d6c9ae] bg-[#2c1e19] shadow-sm sm:h-[168px]">
              <img
                src="/images/hero-magenta-linen.jpg"
                alt="Rani pink silver zari handloom linen saree"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
            </div>

            <div className="group relative h-[120px] overflow-hidden rounded-2xl border border-[#d6c9ae] bg-[#2c1e19] shadow-sm sm:h-[168px]">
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
