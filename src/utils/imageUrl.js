export function isAllowedImageUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false

  try {
    return new URL(value.trim()).protocol === 'https:'
  } catch {
    return false
  }
}

function buildCloudinaryPath(pathname, { replaceHeic = false, maxWidth } = {}) {
  let nextPath = pathname

  if (replaceHeic) {
    nextPath = nextPath.replace(/\.(heic|heif)$/i, '.jpg')
  }

  const hasFormatTransform = /\/image\/upload\/[^/]*\bf_/.test(nextPath)
  const hasWidthTransform = /\/image\/upload\/[^/]*\b(?:w_|c_)/.test(nextPath)
  const widthClause = maxWidth && !hasWidthTransform ? `,c_limit,w_${maxWidth}` : ''

  if (!hasFormatTransform) {
    nextPath = nextPath.replace('/image/upload/', `/image/upload/f_auto,q_auto:good${widthClause}/`)
  } else if (widthClause) {
    nextPath = nextPath.replace(/(\/image\/upload\/[^/]+)\//, `$1,c_limit,w_${maxWidth}/`)
  } else if (maxWidth) {
    nextPath = nextPath.replace(/(\/image\/upload\/[^/]*\bw_)\d+/, `$1${maxWidth}`)
  }

  return nextPath
}

export function getCloudinarySrcSet(value, widths = [400, 600, 800]) {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (!trimmed) return ''

  try {
    const parsed = new URL(trimmed)
    if (!parsed.hostname.endsWith('res.cloudinary.com') || !parsed.pathname.includes('/image/upload/')) {
      return ''
    }
    const replaceHeic = /\.(heic|heif)$/i.test(parsed.pathname)
    return widths
      .map((width) => {
        const u = new URL(parsed.toString())
        u.pathname = buildCloudinaryPath(parsed.pathname, { replaceHeic, maxWidth: width })
        return `${u.toString()} ${width}w`
      })
      .join(', ')
  } catch {
    return ''
  }
}

/**
 * Returns ordered browser-compatible image URL candidates.
 * Optimizes Cloudinary /image/upload/ URLs with f_auto, q_auto and optional maxWidth,
 * and converts HEIC/HEIF assets to JPEG with an auto-format fallback.
 */
export function getImageCandidates(value, options = {}) {
  if (typeof value !== 'string') return []
  const trimmed = value.trim()
  if (!trimmed) return []

  const maxWidth = typeof options === 'number' ? options : options?.maxWidth

  try {
    const parsed = new URL(trimmed)
    if (parsed.hostname.endsWith('res.cloudinary.com') && parsed.pathname.includes('/image/upload/')) {
      if (/\.(heic|heif)$/i.test(parsed.pathname)) {
        const asJpg = new URL(parsed.toString())
        asJpg.pathname = buildCloudinaryPath(parsed.pathname, { replaceHeic: true, maxWidth })

        const asAutoOriginal = new URL(parsed.toString())
        asAutoOriginal.pathname = buildCloudinaryPath(parsed.pathname, { replaceHeic: false, maxWidth })

        return [...new Set([asJpg.toString(), asAutoOriginal.toString()])]
      }

      const optimized = new URL(parsed.toString())
      optimized.pathname = buildCloudinaryPath(parsed.pathname, { replaceHeic: false, maxWidth })
      return [optimized.toString()]
    }
  } catch {
    return [trimmed]
  }

  return [trimmed]
}

/** Normalizes Cloudinary HEIC/HEIF URLs to browser-friendly auto-format JPEG delivery URLs. */
export function normalizeImageUrl(value) {
  return getImageCandidates(value)[0] || ''
}

/** Splits pasted image URLs separated by newlines, spaces, or glued protocol boundaries. */
export function splitImageUrlInput(value) {
  if (typeof value !== 'string') return []
  return value
    .split(/\r?\n|\s+|(?<![=?&])(?=https?:\/\/)/i)
    .map((url) => url.trim())
    .filter(Boolean)
}
