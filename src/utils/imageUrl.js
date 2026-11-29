export function isAllowedImageUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false

  try {
    return new URL(value.trim()).protocol === 'https:'
  } catch {
    return false
  }
}

function buildCloudinaryAutoPath(pathname, replaceExtension) {
  const withAutoFormat = pathname.includes('/image/upload/f_')
    ? pathname
    : pathname.replace('/image/upload/', '/image/upload/f_auto,q_auto/')
  return replaceExtension ? withAutoFormat.replace(/\.(heic|heif)$/i, '.jpg') : withAutoFormat
}

/** Returns ordered browser-compatible image URL candidates (converting Cloudinary HEIC/HEIF). */
export function getImageCandidates(value) {
  if (typeof value !== 'string') return []
  const trimmed = value.trim()
  if (!trimmed) return []

  try {
    const parsed = new URL(trimmed)
    if (
      parsed.hostname.endsWith('res.cloudinary.com') &&
      parsed.pathname.includes('/image/upload/') &&
      /\.(heic|heif)$/i.test(parsed.pathname)
    ) {
      const asJpg = new URL(parsed.toString())
      asJpg.pathname = buildCloudinaryAutoPath(parsed.pathname, true)

      const asAutoOriginal = new URL(parsed.toString())
      asAutoOriginal.pathname = buildCloudinaryAutoPath(parsed.pathname, false)

      return [...new Set([asJpg.toString(), asAutoOriginal.toString()])]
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
