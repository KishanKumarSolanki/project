import { ArrowRight, Award, Heart, MessageCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ui } from '../constants/store'

const STATS = [
  { value: '2008', label: 'Est. Year' },
  { value: '5000+', label: 'Sarees Sold' },
  { value: '12+', label: 'Master Weavers' },
  { value: '100%', label: 'Handcrafted' },
]

const VALUES = [
  {
    title: 'Hand-Woven Heritage',
    description:
      'Every Doritaaga saree is woven by master artisans using techniques passed down through generations. No machines, no shortcuts — just hands, thread, and time.',
    Icon: Sparkles,
    iconBg: 'bg-[#f6efe0] text-[#85642e]',
  },
  {
    title: 'Authentic Fabrics',
    description:
      'We source directly from weavers in Varanasi, Kanchipuram, and Chanderi — ensuring every yarn is genuine and every zari is real gold or silver.',
    Icon: Award,
    iconBg: 'bg-[#eaf7f1] text-[#247b5c]',
  },
  {
    title: 'Women-First',
    description:
      'Founded by women, for women. We believe every woman deserves to feel the quiet luxury of a saree that was made with patience and love.',
    Icon: Heart,
    iconBg: 'bg-[#f5e8ea] text-[#b98791]',
  },
]

const TEAM = [
  {
    initials: 'AS',
    name: 'Anita Sharma',
    role: 'Founder & Creative Director',
    quote: '“A saree is not just a garment — it’s a story woven in silk.”',
  },
  {
    initials: 'PV',
    name: 'Priya Verma',
    role: 'Head of Curation',
    quote: '“We only pick what we would wear ourselves.”',
  },
  {
    initials: 'KN',
    name: 'Kavya Nair',
    role: 'Artisan Relations',
    quote: '“Every artisan we work with is a partner, not a vendor.”',
  },
]

function OurStoryPage() {
  return (
    <div className="bg-[#f8f5e9] text-[#2c1e19]">
      {/* 1. Hero Split */}
      <section className="border-b border-[#e2d9c5] bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-7 lg:grid-cols-12 lg:gap-10 lg:py-0">
          <div className="py-4 lg:col-span-5 lg:py-16">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#85642e]">
              Our Story
            </span>
            <h1
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#2c1e19] sm:text-5xl lg:text-[54px]"
            >
              Woven with
              <span className="block text-[#b98791]">love &amp; legacy</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#5c5147] sm:text-base">
              Doritaaga was born from a simple belief — that the world&apos;s most exquisite
              handlooms should be accessible to every woman who appreciates craft.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/shop"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#b88a3e] px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xs transition hover:bg-[#9f7531]"
              >
                Explore Collections
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#ded5c3] bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-[#2c1e19] transition hover:border-[#b88a3e]"
              >
                <MessageCircle size={15} className="text-[#25D366]" />
                Talk to Us
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-7 lg:py-6">
            <div className="row-span-2 aspect-[3/4] overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#efe8d8] lg:h-[480px] lg:w-full lg:aspect-auto">
              <img
                src="/images/DSC_0437.webp"
                alt="Handcrafted floral linen saree"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#efe8d8] lg:h-[234px] lg:w-full lg:aspect-auto">
              <img
                src="/images/Screenshot_20261005_171121_Gallery.webp"
                alt="Two women draped in Banarasi zari sarees"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#efe8d8] lg:h-[234px] lg:w-full lg:aspect-auto">
              <img
                src="/images/DSC_0448.webp"
                alt="Ivory floral handloom saree drape"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Row */}
      <section className="border-b border-[#e2d9c5] bg-[#fffdf7] px-4 py-10 sm:px-7 sm:py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <strong className="block font-serif text-3xl font-semibold tracking-tight text-[#2c1e19] sm:text-4xl">
                {stat.value}
              </strong>
              <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a7f73] sm:text-xs">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. The Beginning */}
      <section className="bg-[#f8f5e9] px-4 py-14 sm:px-7 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#efe8d8] shadow-sm">
              <img
                src="/images/Screenshot_20261005_171127_Gallery.webp"
                alt="Master woven Banarasi silk sarees"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-4 right-3 rounded-xl border border-[#e2d9c5] bg-[#fffdf7] px-5 py-3.5 shadow-md sm:-right-4">
              <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[#85642e]">
                Est.
              </span>
              <strong className="mt-0.5 block font-serif text-2xl font-semibold text-[#2c1e19]">
                2008
              </strong>
              <span className="block text-[11px] text-[#71645b]">Weaving dreams since</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#85642e]">
              The Beginning
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2.5 text-3xl font-semibold leading-tight text-[#2c1e19] sm:text-4xl"
            >
              From a small workshop to a beloved brand
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[#5c5147] sm:text-base">
              <p>
                Doritaaga began in 2008 when our founder Anita stumbled upon a weaver&apos;s colony
                in Varanasi whose master craftsmen were struggling to find buyers for their
                extraordinary work.
              </p>
              <p>
                She brought their creations to women in Delhi and Mumbai — and the response was
                overwhelming. Word spread, a website was built, and what started as a passion
                project became a movement.
              </p>
              <p>
                Today, Doritaaga works with over 12 master weavers across India, helping sustain
                ancient crafts while bringing their beauty to modern women everywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Values */}
      <section className="border-y border-[#e2d9c5] bg-[#faf6ea] px-4 py-14 sm:px-7 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#85642e]">
              What We Stand For
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2 text-3xl font-semibold text-[#2c1e19] sm:text-4xl"
            >
              Our Values
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {VALUES.map(({ title, description, Icon, iconBg }) => (
              <div key={title} className={`${ui.card} p-6 sm:p-7`}>
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#2c1e19]">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#5c5147] sm:text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Behind the Drape */}
      <section className="bg-[#fffdf7] px-4 py-14 sm:px-7 sm:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#85642e]">
            The People
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-2 text-3xl font-semibold text-[#2c1e19] sm:text-4xl"
          >
            Behind the Drape
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {TEAM.map((member) => (
              <div key={member.name} className="flex flex-col items-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#e2d9c5] bg-[#f3ead8] font-serif text-base font-semibold text-[#85642e]">
                  {member.initials}
                </span>
                <h3 className="mt-4 text-sm font-semibold text-[#2c1e19] sm:text-base">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#85642e]">
                  {member.role}
                </p>
                <p className="mt-2.5 max-w-xs text-xs italic leading-5 text-[#71645b]">
                  {member.quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Banner */}
      <section className="px-4 py-10 sm:px-7 sm:py-14">
        <div className="mx-auto max-w-5xl rounded-2xl bg-gradient-to-r from-[#b88a3e] via-[#c49a55] to-[#b88a3e] px-6 py-10 text-center text-white shadow-md sm:py-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#fff6e3]">
            Start Your Journey
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl"
          >
            Discover your perfect saree
          </h2>
          <Link
            to="/shop"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#fffdf7] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#2c1e19] shadow-sm transition hover:bg-[#f6efe0]"
          >
            Browse Collections
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default OurStoryPage
