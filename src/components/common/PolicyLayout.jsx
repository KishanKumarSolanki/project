import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ui } from '../../constants/store'

function PolicyLayout({ eyebrow, title, subtitle, updatedAt, highlights = [], sections = [], cta }) {
  return (
    <section className={ui.section}>
      <div className="mx-auto max-w-4xl">
        <div className="text-center sm:text-left">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#85642e]">
            <span className="h-2 w-2 rotate-45 bg-[#b88a3e]" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#2c1e19] sm:text-5xl"
          >
            {title}
          </h1>
          {subtitle && <p className="mt-3 text-base leading-7 text-[#71645b] sm:text-lg">{subtitle}</p>}
          {updatedAt && (
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[#9b8d7e]">
              Last updated: {updatedAt}
            </p>
          )}
        </div>

        {highlights.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ label, value, Icon }) => (
              <div key={label} className={`${ui.card} p-5`}>
                {Icon && (
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f6efe0] text-[#85642e]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                )}
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-[#8a7f73]">
                  {label}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#2c1e19]">{value}</p>
              </div>
            ))}
          </div>
        )}

        <div className={`${ui.card} mt-8 divide-y divide-[#ece4d3] p-6 sm:p-9`}>
          {sections.map((section) => (
            <div key={section.heading} className="py-5 first:pt-0 last:pb-0">
              <h2 className="font-serif text-xl font-semibold text-[#2c1e19] sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((text, idx) => (
                <p key={idx} className="mt-2.5 text-sm leading-7 text-[#5c5147] sm:text-[15px]">
                  {text}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-3 space-y-2 text-sm leading-6 text-[#5c5147] sm:text-[15px]">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#b88a3e]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {cta && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e2d9c5] bg-[#f3ece0] p-6">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#2c1e19]">{cta.title}</h3>
              <p className="mt-1 text-sm text-[#71645b]">{cta.description}</p>
            </div>
            <Link to={cta.to} className={ui.btnPrimary}>
              {cta.label}
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default PolicyLayout
