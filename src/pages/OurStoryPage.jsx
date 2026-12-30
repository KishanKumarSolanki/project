import { ArrowRight, Award, Heart, MessageCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ui } from '../constants/store'

const STATS = [
  { value: '2015', label: 'Founded in' },
  { value: '500+', label: 'Artisans' },
  { value: '20+', label: 'Craft Clusters' },
  { value: '100%', label: 'Handcrafted' },
]

const JOURNEY_PARAGRAPHS = [
  'Coming from a defence background, discipline, punctuality, commitment and dedication have always been an integral part of my life.',
  'Growing up in an environment where responsibilities were embraced with sincerity and every day was approached with purpose shaped my outlook towards life and eventually, my professional journey.',
  "Over the years, travelling across different parts of India and experiencing diverse cultures gave me a deeper appreciation for our country's extraordinary textile heritage. I was particularly inspired by the elegance, grace, dignity and quiet confidence of women from the Armed Forces fraternity. Their ability to balance family, responsibilities and individuality left a lasting impression on me.",
  "My interest and passion for Indian handlooms gradually grew into something much more meaningful. I began to see every weave as a beautiful expression of our heritage, every motif as a story, and every handcrafted creation as the result of someone's skill, patience and dedication.",
  'This passion eventually gave birth to Doritaaga in 2015.',
  "What started as a personal interest gradually evolved into a larger vision — to celebrate India's traditional handloom industry while creating opportunities for more women weavers and artisans. I strongly believe that women deserve opportunities to showcase their talent, preserve their traditional skills and become financially empowered through their craftsmanship.",
  'For me, Doritaaga has never been just about sarees and suits. It is about connecting women with the beauty of Indian textiles, supporting the hands behind these creations and keeping our rich weaving traditions alive for generations to come.',
  'The journey of balancing personal responsibilities while nurturing a dream of my own has taught me that consistency, perseverance and dedication can take you a long way. Every order, every customer interaction and every new collection is approached with the same sincerity and attention to detail that I have always believed in.',
  'Today, Doritaaga stands as a reflection of this journey — a journey of passion, perseverance, tradition and purpose.',
]

const VALUES = [
  {
    title: 'Celebrating Heritage',
    description:
      'Every weave is a living expression of Indian heritage, every motif a story, and every creation the result of patience and artistry.',
    Icon: Sparkles,
    iconBg: 'bg-[#f6efe0] text-[#85642e]',
  },
  {
    title: 'Empowering Women Artisans',
    description:
      'Supporting women weavers and artisans with dignified opportunities to showcase their craft, preserve skills, and grow independently.',
    Icon: Heart,
    iconBg: 'bg-[#f5e8ea] text-[#b98791]',
  },
  {
    title: 'Discipline & Sincerity',
    description:
      'Rooted in defence-inspired values of commitment, punctuality, and care — reflected in every collection and customer experience.',
    Icon: Award,
    iconBg: 'bg-[#eaf7f1] text-[#247b5c]',
  },
]

const MANIFESTO_LINES = [
  'It is about stories.',
  'It is about strength.',
  'It is about empowering women.',
  'And it is about women who wear their culture with pride.',
]

function OurStoryPage() {
  return (
    <div className="bg-[#f8f5e9] text-[#2c1e19]">
      {/* 1. Hero Split */}
      <section className="border-b border-[#e2d9c5] bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-7 lg:grid-cols-12 lg:gap-10 lg:py-12">
          <div className="py-2 lg:col-span-6 lg:py-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#85642e]">
              <span className="h-2 w-2 rotate-45 bg-[#b88a3e]" aria-hidden="true" />
              Doritaaga By Kirti · Since 2015
            </span>
            <h1
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-3 text-3xl font-semibold leading-[1.12] tracking-tight text-[#2c1e19] sm:text-5xl"
            >
              A Journey Woven with{' '}
              <span className="text-[#85642e]">Passion, Purpose &amp; Perseverance</span>
            </h1>
            <p className="mt-4 text-sm font-semibold tracking-wide text-[#85642e] sm:text-base">
              Doritaaga By Kirti – Spreading Love for Handlooms Since 2015
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#5c5147] sm:text-base">
              Some journeys begin with a business idea, while others begin with a passion that
              slowly transforms into a purpose. Doritaaga By Kirti is one such journey.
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

          <div className="grid grid-cols-12 gap-3 lg:col-span-6">
            <div className="col-span-7 aspect-[3/4] overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#efe8d8] shadow-sm">
              <img
                src="/images/our-story-founder-kirti.jpg"
                alt="Kirti, founder of Doritaaga By Kirti, wearing a black and gold Banarasi handloom saree"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex-1 overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#efe8d8] shadow-sm">
                <img
                  src="/images/our-story-weavers.jpg"
                  alt="Women artisans weaving a crimson and gold zari saree on a traditional handloom"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex-1 overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#efe8d8] shadow-sm">
                <img
                  src="/images/hero-emerald-banarasi.jpg"
                  alt="Handcrafted emerald and gold Banarasi zari saree"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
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

      {/* 3. The Story & Weavers Showcase */}
      <section className="bg-[#f8f5e9] px-4 py-14 sm:px-7 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#efe8d8] shadow-sm">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/our-story-weavers.jpg"
                  alt="Women handloom weavers working together at the loom"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="border-t border-[#e2d9c5] bg-[#fffdf7] px-5 py-4">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#85642e]">
                  Est. 2015
                </span>
                <p className="mt-1 font-serif text-lg font-semibold text-[#2c1e19]">
                  Supporting Women Weavers &amp; Handloom Heritage
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e2d9c5] bg-[#fffdf7] p-6 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#85642e]">
                Founder&apos;s Note
              </span>
              <p className="mt-2 font-serif text-xl font-semibold text-[#2c1e19]">
                Doritaaga By Kirti
              </p>
              <p className="mt-2 text-xs leading-6 text-[#5c5147] sm:text-sm">
                Inspired by the discipline of a defence upbringing and the grace of women from the
                Armed Forces fraternity — built to keep India&apos;s weaving traditions alive.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#85642e]">
              The Journey
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-2.5 text-3xl font-semibold leading-tight text-[#2c1e19] sm:text-4xl"
            >
              From a personal passion to a meaningful purpose
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-7 text-[#5c5147] sm:text-base sm:leading-8">
              {JOURNEY_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    paragraph === 'This passion eventually gave birth to Doritaaga in 2015.'
                      ? 'border-l-2 border-[#b88a3e] pl-4 font-serif text-lg font-semibold text-[#2c1e19] sm:text-xl'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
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

      {/* 5. Closing Manifesto */}
      <section className="bg-[#fffdf7] px-4 py-14 sm:px-7 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#85642e]">
            Our Belief
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-3 text-2xl font-semibold text-[#2c1e19] sm:text-4xl"
          >
            Because this journey is not just about sarees…
          </h2>

          <div className="mt-8 space-y-2.5 text-base font-medium text-[#493b32] sm:text-lg">
            {MANIFESTO_LINES.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="mx-auto mt-8 h-px w-20 bg-[#d4b06b]" />

          <div className="mt-6">
            <p className="font-serif text-xl font-semibold text-[#2c1e19] sm:text-2xl">
              Doritaaga By Kirti
            </p>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#85642e] sm:text-sm">
              Celebrating Heritage. Empowering Women. Spreading Love for Handlooms.
            </p>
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
