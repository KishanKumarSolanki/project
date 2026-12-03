import { useState } from 'react'
import brandLogo from '../assets/dori-taaga-logo.webp'
import { getCloudinarySrcSet, getImageCandidates } from '../utils/imageUrl'

function ImagePlaceholder({ alt, className }) {
  return (
    <div role="img" aria-label={alt} className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#f4f1e9] to-[#d3d1ca] ${className}`}>
      <img src={brandLogo} alt="" className="h-auto w-[42%] max-w-36 object-contain opacity-35" />
    </div>
  )
}

function ImageWithFallback({
  src,
  alt,
  className = '',
  maxWidth = 600,
  sizes = '(max-width: 640px) 84vw, (max-width: 1024px) 45vw, 360px',
  loading = 'lazy',
}) {
  const candidates = getImageCandidates(src, maxWidth)
  const [failedState, setFailedState] = useState({ src: '', count: 0 })
  const failedCount = failedState.src === src ? failedState.count : 0
  const activeSrc = candidates[failedCount]
  const srcSet = activeSrc ? getCloudinarySrcSet(src) : ''

  if (!activeSrc) {
    return <ImagePlaceholder alt={alt} className={className} />
  }

  return (
    <img
      src={activeSrc}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setFailedState({ src, count: failedCount + 1 })}
    />
  )
}

export default ImageWithFallback
