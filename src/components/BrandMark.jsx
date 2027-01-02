import { Link } from 'react-router-dom'
import brandLogo from '../assets/dori-taaga-logo.webp'
import wordmarkLogo1x from '../assets/dori-taaga-wordmark-1x.png'
import wordmarkLogo2x from '../assets/dori-taaga-wordmark.png'
import wordmarkLogo3x from '../assets/dori-taaga-wordmark-3x.png'

function BrandMark({ alignStart = false, light = false }) {
  return (
    <Link
      to="/"
      className={`flex shrink-0 items-center gap-2.5 sm:gap-3 ${alignStart ? 'justify-start' : 'lg:mx-auto'}`}
      aria-label="Dori Taaga home"
    >
      {light ? (
        <>
          <img
            width="82"
            height="82"
            className="h-[64px] w-auto rounded-full object-contain shadow-md ring-1 ring-[#d9b676]/40 sm:h-[82px]"
            src={brandLogo}
            alt="Dori Taaga"
          />
          <span
            style={{ fontFamily: "'Great Vibes', cursive" }}
            className="whitespace-nowrap text-[28px] font-normal leading-none tracking-normal text-[#f8f5e9] sm:text-[34px]"
          >
            Dori Taaga
          </span>
        </>
      ) : (
        <img
          src={wordmarkLogo2x}
          srcSet={`${wordmarkLogo1x} 1x, ${wordmarkLogo2x} 2x, ${wordmarkLogo3x} 3x`}
          alt="Dori Taaga"
          width="120"
          height="46"
          decoding="sync"
          fetchPriority="high"
          className="h-[40px] w-auto object-contain sm:h-[46px]"
        />
      )}
    </Link>
  )
}

export default BrandMark
