import { Box, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { CharkhaDivider, CharkhaMotif } from './CharkhaMotif'

const steps = [
  {
    title: 'Choose your weave',
    description: 'Filter by fabric, colour and price. Every product shows real photos, ratings and reviews.',
    Icon: Search,
    tag: 'Step 01',
  },
  {
    title: 'Pay securely',
    description: 'UPI, cards or net banking through Razorpay with instant order confirmation.',
    Icon: ShieldCheck,
    tag: 'Step 02',
  },
  {
    title: 'Delivered with tracking',
    description: 'Track your parcel live from our loom studio straight to your doorstep.',
    Icon: Box,
    tag: 'Step 03',
  },
]

function BenefitsSection() {
  return (
    <section className="relative overflow-hidden bg-[#fffaf0] px-4 py-14 sm:px-7 sm:py-22">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(184,138,62,0.10),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(184,138,62,0.08),transparent_40%)]" />
      <CharkhaMotif className="pointer-events-none absolute right-[-60px] top-1/2 h-[300px] w-[460px] -translate-y-1/2 text-[#b88a3e] opacity-[0.045]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 text-center sm:mb-14">
          <CharkhaDivider className="mb-6" />

          <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#85642e]">
            <Sparkles size={13} strokeWidth={2} />
            How it works
          </p>
          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-3xl font-semibold tracking-tight text-[#2c1e19] sm:text-5xl"
          >
            Simple, from loom to
            <br className="sm:hidden" /> doorstep
          </h2>
        </div>

        <div className="relative grid gap-6 md:grid-cols-3 md:gap-6">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-[4.5rem] hidden h-px bg-gradient-to-r from-transparent via-[#b88a3e]/50 to-transparent md:block" />

          {steps.map(({ title, description, Icon, tag }) => (
            <article
              key={title}
              className="group relative rounded-[28px] border border-[#e2d7c0] bg-gradient-to-b from-[#fffdf7] to-[#faf4e4] px-7 pb-8 pt-9 text-center shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_16px_38px_-24px_rgba(44,30,25,0.22)] transition duration-500 hover:-translate-y-1 hover:border-[#b88a3e]/70 hover:shadow-[0_24px_54px_-26px_rgba(44,30,25,0.3)] sm:px-8 sm:pb-9"
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#f1e5ce]/65 transition duration-500 group-hover:scale-125" />
              </div>

              <div className="relative">
                <span className="mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#f6ebd2] to-[#ead9b1] text-[#85642e] shadow-inner ring-1 ring-[#dcc596] transition duration-500 group-hover:rotate-[-4deg] group-hover:scale-105">
                  <Icon size={28} strokeWidth={1.7} />
                </span>

                <span className="mt-5 inline-block rounded-full border border-[#dcc596] bg-[#fbf5e6] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#85642e]">
                  {tag}
                </span>

                <h3
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="mt-3.5 text-2xl font-semibold tracking-tight text-[#2c1e19]"
                >
                  {title}
                </h3>
                <p className="mx-auto mt-2.5 max-w-sm text-sm leading-7 text-[#6b5f55] sm:text-base sm:leading-7">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BenefitsSection