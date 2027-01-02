import { Link } from 'react-router-dom'
import ImageWithFallback from '../ImageWithFallback'
import { CharkhaDivider, CharkhaMotif } from './CharkhaMotif'

const steps = [
  {
    title: 'Choose your weave',
    description: 'Filter by fabric, colour and weave. Real imagery and verified craft specifications.',
    tag: '01 · Curate',
    image: '/images/process-curate-weave.jpg',
    imageAlt:
      'Handwoven ivory silk, maroon brocade, and rose linen saree swatches beside a wooden handloom shuttle and brass loupe',
    imagePositionClass: 'object-center',
  },
  {
    title: 'Pay securely',
    description: 'Encrypted UPI, cards or net banking via Razorpay with instant confirmation.',
    tag: '02 · Reserve',
    image: '/images/process-reserve-pay.jpg',
    imageAlt:
      'Minimalist gold payment card beside a smartphone and an ivory gold-zari silk saree reserved with a brass lock and wax seal',
    imagePositionClass: 'object-center',
  },
  {
    title: 'Delivered with tracking',
    description: 'Free Pan-India & global dispatch tracked live from our atelier to your home.',
    tag: '03 · Receive',
    image: '/images/process-receive-delivery.jpg',
    imageAlt:
      'Handcrafted cream cotton-paper saree gift box with antique gold cord, crimson wax seal, and brass dispatch tag',
    imagePositionClass: 'object-center',
  },
]

function BenefitsSection() {
  return (
    <>
      {/* Editorial Poetry & Process */}
      <section className="relative overflow-hidden bg-[#fffdf9] px-4 py-14 sm:px-7 sm:py-20">
        <CharkhaMotif className="pointer-events-none absolute right-[-60px] top-1/2 h-[300px] w-[460px] -translate-y-1/2 text-[#b88a3e] opacity-[0.045]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 text-center sm:mb-14">
            <CharkhaDivider className="mb-6" />

            <h2
              style={{ fontFamily: "'Cardo', 'Playfair Display', Georgia, serif" }}
              className="mx-auto max-w-2xl text-3xl font-normal leading-snug tracking-tight text-[#2c1e19] sm:text-5xl"
            >
              Immerse yourself in the poetry of the loom
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#6b5f55] sm:text-base">
              Many-hued yarns spun to the quiet cadence of the charkha — delivered effortlessly from
              our looms to your wardrobe.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {steps.map(({ title, description, tag, image, imageAlt, imagePositionClass }) => (
              <article
                key={title}
                className="group overflow-hidden rounded-[4px] border border-[#e6decb] bg-[#fffdf9] text-center transition duration-300 hover:border-[#c9ab70] hover:shadow-[0_14px_34px_-18px_rgba(44,30,25,0.2)]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#efe8d8]">
                  <ImageWithFallback
                    src={image}
                    alt={imageAlt}
                    className={`h-full w-full object-cover ${imagePositionClass} transition duration-700 group-hover:scale-105`}
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#85642e]">
                    {tag}
                  </span>

                  <h3
                    style={{ fontFamily: "'Cardo', 'Playfair Display', Georgia, serif" }}
                    className="mt-2 text-2xl font-normal tracking-tight text-[#2c1e19]"
                  >
                    {title}
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-xs text-sm leading-6 text-[#6b5f55]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Couture Atelier Concierge Card (Tilfi PDF Page 8 style) */}
      <section className="relative overflow-hidden bg-[#241b16] px-4 py-14 sm:px-7 sm:py-20">
        <img
          src="/images/hero-banarasi-duo.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_22%] opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/50"
        />

        <div className="relative mx-auto max-w-xl rounded-[4px] border border-[#e6decb]/80 bg-[#fffdf9]/92 px-6 py-10 text-center shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-12 sm:py-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#85642e]">
            Personal Atelier Service
          </p>
          <h2
            style={{ fontFamily: "'Cardo', 'Playfair Display', Georgia, serif" }}
            className="mt-2 text-2xl font-normal uppercase tracking-[0.12em] text-[#2c1e19] sm:text-3xl"
          >
            Curated by Dori Taaga
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#5c5147]">
            Discover authentic handwoven silk, Banarasi &amp; linen drapes crafted in India with
            custom Fall &amp; Pico and complimentary Pan-India dispatch.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/shop"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-[2px] bg-[#cfb073] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#1f1712] transition hover:bg-[#bfa062]"
            >
              Explore Saree Collections
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-[2px] border border-[#cfb073] bg-transparent px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#2c1e19] transition hover:bg-[#cfb073]/20"
            >
              Personal Styling · Contact Atelier
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default BenefitsSection