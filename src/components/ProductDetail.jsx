import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Minus,
  Play,
  Plus,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Truck,
  X,
} from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'
import { formatPrice } from '../utils/formatPrice'
import { parseInstagramUrl } from '../utils/instagram'

const SERVICEABLE_PINCODES = ['110001', '400001', '560001', '700001', '600001']

const REVIEWS = [
  {
    title: 'Classy handloom drape',
    quote: 'The drape and finish are stunning. It felt premium from the moment I unboxed it.',
    author: 'Ankita S.',
    city: 'Mumbai',
    date: '12 days ago',
  },
  {
    title: 'Authentic zari & rich silk',
    quote: 'Beautiful zari work and an elegant silhouette. It is perfect for festive occasions.',
    author: 'Neha R.',
    city: 'Bengaluru',
    date: '1 month ago',
  },
]

const REVIEW_CHIPS = ['Light weight', 'Quality of material', 'Rich zari finish']

const ASSURANCE_ITEMS = [
  { label: 'Authentic Handloom', Icon: ShieldCheck },
  { label: 'Free Pan-India Shipping', Icon: Truck },
  { label: 'Pay Online · Razorpay', Icon: CheckCircle2 },
]

const ui = {
  section: 'w-full bg-[#fffaf0] px-4 pb-10 pt-4 sm:px-7 sm:py-12',
  container: 'mx-auto w-full max-w-7xl',
  card: 'rounded-2xl border border-[#e6decb] bg-[#fffdf7] shadow-[0_6px_20px_rgba(44,30,25,0.03)]',
  eyebrow: 'text-[11px] font-bold uppercase tracking-[0.2em] text-[#85642e]',
  focus:
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b88a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf0]',
  btnPrimary:
    'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#2c1e19] px-5 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#3f2c25] disabled:cursor-not-allowed disabled:opacity-50',
  btnGold:
    'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#d4a95a] px-5 text-sm font-bold tracking-wide text-[#1d1410] shadow-sm transition hover:bg-[#c49a55] disabled:cursor-not-allowed disabled:opacity-50',
  btnOutline:
    'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#d6cbb5] bg-white px-5 text-sm font-semibold tracking-wide text-[#2c1e19] transition hover:border-[#b88a3e] hover:bg-[#fbf6ea] disabled:cursor-not-allowed disabled:opacity-50',
  input:
    'w-full rounded-xl border border-[#ddd4bf] bg-white px-3.5 py-2.5 text-sm text-[#2c1e19] outline-none transition placeholder:text-[#a29a8e] focus:border-[#b88a3e] focus:ring-2 focus:ring-[#b88a3e]/20',
}

const normalizeMatchText = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')

function getProductBaseName(name) {
  return normalizeMatchText(String(name || '').split(/\s[-–—]\s/)[0])
}

function getColourDisplayName(item) {
  const explicit =
    item.sareeColour ||
    (item.color && item.color !== 'Classic' ? item.color : '') ||
    (item.colors?.[0] && item.colors[0] !== 'Classic' ? item.colors[0] : '')
  if (explicit) return explicit

  const parts = String(item.name || '').split(/\s[-–—]\s/)
  if (parts.length > 1) return parts.slice(1).join(' - ').trim()
  return item.name || 'Classic'
}

const COLOR_HEX_MAP = {
  'orchid pink': '#d47cd4',
  orchid: '#d47cd4',
  'rose pink': '#dda0ae',
  pink: '#e89eb8',
  'light pink': '#f4c5d7',
  'baby pink': '#f4c2c2',
  blush: '#edb6c4',
  rose: '#d97a96',
  magenta: '#c72c6b',
  rani: '#c72c6b',
  yellow: '#e5b93b',
  mustard: '#d49b27',
  haldi: '#e8b828',
  lemon: '#f2df6d',
  white: '#faf8f3',
  'off white': '#f4efe2',
  ivory: '#f3ecda',
  cream: '#efe5c8',
  beige: '#dccbb1',
  'powder blue': '#95c1d3',
  'light blue': '#9cc7e4',
  'sky blue': '#87c5eb',
  aqua: '#84ccc0',
  mint: '#98d8c8',
  teal: '#1d7a74',
  blue: '#2d5f9a',
  'royal blue': '#25479c',
  navy: '#1e3157',
  purple: '#6b3fa0',
  violet: '#7848b0',
  lavender: '#b79cd6',
  wine: '#692440',
  plum: '#642a48',
  red: '#b8242a',
  maroon: '#7b1c26',
  crimson: '#9e1c2b',
  rust: '#a64428',
  green: '#2e724a',
  emerald: '#1b6d4f',
  rama: '#1d7874',
  sage: '#8fa382',
  olive: '#687344',
  mehendi: '#6d7a36',
  'peach orange': '#e88b55',
  orange: '#e07031',
  peach: '#f2a889',
  coral: '#e86f5c',
  gold: '#cfa349',
  golden: '#cfa349',
  silver: '#c9ced4',
  'metallic grey': '#7d7873',
  grey: '#8c8e94',
  gray: '#8c8e94',
  charcoal: '#3b3d42',
  black: '#231f20',
  'copper brown': '#b07b56',
  copper: '#b07b56',
  bronze: '#a8764c',
  brown: '#6b4735',
  onion: '#b87b88',
}

function getColourSwatchHex(label) {
  const normalized = normalizeMatchText(label)
  if (COLOR_HEX_MAP[normalized]) return COLOR_HEX_MAP[normalized]

  for (const [key, hex] of Object.entries(COLOR_HEX_MAP)) {
    if (normalized.includes(key)) return hex
  }
  return '#c9b89a'
}

function isSameSareeCollection(baseProduct, candidate) {
  if (!candidate || candidate.id === baseProduct.id) return false

  const baseCat = normalizeMatchText(baseProduct.category)
  const candCat = normalizeMatchText(candidate.category)
  if (baseCat && baseCat !== 'uncategorized' && candCat === baseCat) {
    return true
  }

  const baseNamePrefix = getProductBaseName(baseProduct.name)
  const candNamePrefix = getProductBaseName(candidate.name)
  if (baseNamePrefix && candNamePrefix && baseNamePrefix === candNamePrefix) {
    return true
  }

  const baseFabric = normalizeMatchText(baseProduct.material || baseProduct.fabric)
  const candFabric = normalizeMatchText(candidate.material || candidate.fabric)
  return Boolean(baseFabric && candFabric && baseFabric === candFabric)
}

function Stars({ rating, size = 14 }) {
  const rounded = Math.round(rating)
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
      {[...Array(5)].map((_, index) => {
        const filled = index < rounded
        return (
          <Star
            key={index}
            size={size}
            strokeWidth={1.5}
            fill={filled ? '#247b5c' : '#e5e0d2'}
            className={filled ? 'text-[#247b5c]' : 'text-[#e5e0d2]'}
            aria-hidden="true"
          />
        )
      })}
    </div>
  )
}

function AccordionSection({ title, subtitle, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-t border-[#e6decb]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-4 py-4 text-left ${ui.focus}`}
      >
        <div>
          <h2 className="font-sans text-base font-semibold text-[#2c1e19] sm:text-lg">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-[#71645b]">{subtitle}</p>}
        </div>
        <ChevronDown
          size={20}
          className={`shrink-0 text-[#5c5147] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && <div className="pb-5">{children}</div>}
    </div>
  )
}

/* ── Compact card for bottom collections & other categories ────────────── */
function SimilarProductCard({ product, toggleWishlist, isWishlisted }) {
  const price = Number(product.discountedPrice) || Number(product.price)
  const original = Number(product.price)
  const hasDiscount = original > price
  const discountPct =
    product.discount > 0
      ? product.discount
      : hasDiscount
        ? Math.round(((original - price) / original) * 100)
        : 0

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#e2d9c5] bg-[#fffdf7] p-2 shadow-xs transition hover:shadow-md">
      <div className="relative overflow-hidden rounded-xl bg-[#f5efe3]">
        <Link to={`/product/${product.id}`} className="block aspect-[3/4]">
          <ImageWithFallback
            src={product.images?.[0]}
            alt={product.name}
            maxWidth={500}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </Link>

        {(product.badge || Number(product.stock) < 1) && (
          <span className="absolute left-2 top-2 rounded-md bg-[#2c1e19]/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {Number(product.stock) < 1 ? 'Preorder' : product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-xs backdrop-blur-xs transition hover:scale-105"
        >
          <Heart
            size={13}
            strokeWidth={1.8}
            fill={isWishlisted ? '#b88a3e' : 'none'}
            className={isWishlisted ? 'text-[#b88a3e]' : 'text-[#5c5147]'}
          />
        </button>

        {Number(product.rating) > 0 && (
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-white/95 px-1.5 py-0.5 text-[11px] font-bold text-[#2c1e19] shadow-xs">
            {product.rating}
            <Star size={10} fill="#247b5c" className="text-[#247b5c]" />
          </span>
        )}
      </div>

      <Link to={`/product/${product.id}`} className="mt-2 block px-0.5">
        <p className="font-sans truncate text-[13px] font-medium text-[#2c1e19] sm:text-sm sm:font-semibold">{product.name}</p>
        <div className="mt-0.5 flex flex-wrap items-baseline gap-1.5 text-xs">
          {discountPct > 0 && (
            <span className="font-bold text-[#247b5c]">{discountPct}% OFF</span>
          )}
          {hasDiscount && (
            <span className="text-[#8a7f73] line-through">{formatPrice(original)}</span>
          )}
          <strong className="text-sm font-bold text-[#2c1e19]">{formatPrice(price)}</strong>
        </div>
      </Link>
    </div>
  )
}

function Spec({ label, value, className = '' }) {
  return (
    <div className={className}>
      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a7f73]">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold text-[#2c1e19]">{value}</dd>
    </div>
  )
}

function ProductDetail({ addToCart, toggleWishlist, wishlist, products, product }) {
  const navigate = useNavigate()
  const galleryImages = product.images?.length ? product.images : [undefined]
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [showReelPlayer, setShowReelPlayer] = useState(false)
  const galleryRef = useRef(null)

  const handleGalleryScroll = (event) => {
    const el = event.currentTarget
    if (!el.clientWidth) return
    const nextIndex = Math.min(
      Math.max(Math.round(el.scrollLeft / el.clientWidth), 0),
      galleryImages.length - 1,
    )
    setActiveImageIndex((prev) => (prev === nextIndex ? prev : nextIndex))
  }

  const scrollToImage = (index) => {
    const safeIndex = Math.min(Math.max(index, 0), galleryImages.length - 1)
    setShowReelPlayer(false)
    setActiveImageIndex(safeIndex)
    const el = galleryRef.current
    if (el) {
      el.scrollTo({ left: safeIndex * el.clientWidth, behavior: 'smooth' })
    }
  }
  const [selectedVariant, setSelectedVariant] = useState(product.colors[0] || 'Classic')
  const [quantity, setQuantity] = useState(1)
  const [pincode, setPincode] = useState('')
  const [deliveryStatus, setDeliveryStatus] = useState(null)
  const [deliveryOpen, setDeliveryOpen] = useState(true)
  const [showMoreTitle, setShowMoreTitle] = useState(false)

  const instagramVideo = parseInstagramUrl(product.instagramUrl)
  const isWishlisted = wishlist.includes(product.id)
  const inStock = product.stock > 0
  const maxOrderQuantity = inStock ? Math.max(1, Number(product.stock) || 1) : 10
  const stockLabel = `${product.stock} ${product.stock === 1 ? 'piece' : 'pieces'}`
  const sameCollectionProducts = products.filter((item) => isSameSareeCollection(product, item))
  const colorSiblingProducts =
    sameCollectionProducts.length > 0
      ? products.filter((item) => item.id === product.id || isSameSareeCollection(product, item))
      : []
  const otherCategoryProducts = products
    .filter((item) => item.id !== product.id && !isSameSareeCollection(product, item))
    .slice(0, 8)

  const price = Number(product.discountedPrice) || Number(product.price)
  const totalPrice = price * quantity
  const originalPrice = Number(product.price)
  const hasDiscountedPrice = originalPrice > price
  const discountPct =
    product.discount > 0
      ? product.discount
      : hasDiscountedPrice
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0

  const sareeColour =
    product.sareeColour || (product.color && product.color !== 'Classic' ? product.color : '')

  const estimatedDateLabel = new Date(
    Date.now() + (inStock ? 5 : 15) * 24 * 60 * 60 * 1000,
  ).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })

  const specifications = [
    { label: 'Fabric', value: product.material || product.fabric },
    { label: 'Weave', value: product.weave },
    { label: 'Zari', value: product.zari },
    { label: 'Saree colour', value: sareeColour },
    { label: 'Saree length', value: product.length },
    { label: 'Blouse colour', value: product.blouseColour },
    { label: 'Blouse details', value: product.blouse },
    { label: 'Fall, pico', value: product.fallPico },
    { label: 'Craft', value: product.craft },
    { label: 'Care', value: product.care },
    {
      label: 'Availability',
      value: inStock ? `${stockLabel} available` : 'Preorder (15-day dispatch)',
    },
  ].filter((spec) => spec.value)

  const hasBlousePrices =
    Number(product.plainBlousePrice) > 0 || Number(product.paddedBlousePrice) > 0

  const handlePincodeCheck = () => {
    const code = pincode.trim()
    if (!/^\d{6}$/.test(code)) {
      setDeliveryStatus({ ok: false, text: 'Enter a valid 6-digit PIN code.' })
      return
    }
    setDeliveryStatus(
      SERVICEABLE_PINCODES.includes(code)
        ? { ok: true, text: `Delivery available · Free shipping across India.` }
        : { ok: true, text: `Standard Pan-India shipping applies for PIN ${code}.` },
    )
  }

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant)
    navigate('/checkout')
  }

  const categoryQuery =
    product.category && product.category !== 'Uncategorized'
      ? `/shop?category=${encodeURIComponent(product.category)}`
      : '/shop'

  return (
    <section className={ui.section}>
      <div className={ui.container}>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#817970] sm:mb-6 sm:text-sm"
        >
          <Link to="/" className={`hover:text-[#2c1e19] ${ui.focus}`}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className={`hover:text-[#2c1e19] ${ui.focus}`}>
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-semibold text-[#2c1e19]" aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Left Column: Main Image + Small Thumbnails */}
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-[#e6decb] bg-[#f7f2e6] shadow-[0_14px_40px_rgba(44,30,25,0.06)] md:aspect-auto md:h-[480px] lg:h-[min(68vh,540px)] sm:rounded-3xl">
              {/* Horizontally scrollable & swipeable main photo track */}
              <div
                ref={galleryRef}
                onScroll={handleGalleryScroll}
                aria-label={`${product.name} image gallery`}
                className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {galleryImages.map((image, index) => (
                  <div
                    key={`${image || 'placeholder'}-${index}`}
                    className="flex h-full w-full shrink-0 snap-center items-center justify-center"
                  >
                    <ImageWithFallback
                      src={image}
                      alt={index === 0 ? product.name : `${product.name} view ${index + 1}`}
                      maxWidth={1400}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="h-full w-full select-none object-cover md:object-contain"
                    />
                  </div>
                ))}
              </div>

              {/* Desktop prev/next scroll arrows */}
              {galleryImages.length > 1 && activeImageIndex > 0 && (
                <button
                  type="button"
                  onClick={() => scrollToImage(activeImageIndex - 1)}
                  aria-label="Previous image"
                  className={`absolute left-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6decb] bg-white/90 text-[#2c1e19] shadow-sm backdrop-blur-xs transition hover:scale-105 md:flex ${ui.focus}`}
                >
                  <ChevronLeft size={18} />
                </button>
              )}
              {galleryImages.length > 1 && activeImageIndex < galleryImages.length - 1 && (
                <button
                  type="button"
                  onClick={() => scrollToImage(activeImageIndex + 1)}
                  aria-label="Next image"
                  className={`absolute right-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6decb] bg-white/90 text-[#2c1e19] shadow-sm backdrop-blur-xs transition hover:scale-105 md:flex ${ui.focus}`}
                >
                  <ChevronRight size={18} />
                </button>
              )}

              {/* Top-left subtle badge */}
              {product.badge && (
                <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-[#2c1e19]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f7efe4] backdrop-blur-xs">
                  {product.badge}
                </span>
              )}

              {/* Top-right floating Wishlist icon */}
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={isWishlisted}
                className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#e6decb] bg-white/90 text-[#2c1e19] shadow-sm backdrop-blur-xs transition hover:scale-105 ${ui.focus}`}
              >
                <Heart
                  size={18}
                  fill={isWishlisted ? '#b88a3e' : 'none'}
                  className={isWishlisted ? 'text-[#b88a3e]' : ''}
                />
              </button>

              {/* Bottom-left compact rating pill (reference style: 4.8 ★ | 24) */}
              {Number(product.rating) > 0 && (
                <div className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-lg border border-[#e6decb] bg-white/95 px-2.5 py-1 text-xs font-bold text-[#2c1e19] shadow-sm backdrop-blur-xs">
                  <span>{product.rating}</span>
                  <Star size={12} fill="#247b5c" className="text-[#247b5c]" aria-hidden="true" />
                  <span className="text-[#d6cbb5]">|</span>
                  <span className="font-semibold text-[#5c5147]">{product.reviews || 0}</span>
                </div>
              )}

              {/* Bottom-right image slide indicator (1 / N) */}
              {galleryImages.length > 1 && (
                <div className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-lg border border-[#e6decb] bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#2c1e19] shadow-sm backdrop-blur-xs">
                  {activeImageIndex + 1} / {galleryImages.length}
                </div>
              )}

              {/* Instagram Reel overlay player when opened from thumbnail */}
              {showReelPlayer && instagramVideo && (
                <div className="absolute inset-0 z-20 bg-[#1a1310]">
                  <iframe
                    src={instagramVideo.embedUrl}
                    title={`${product.name} Instagram reel`}
                    className="h-full w-full border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                  />
                  <button
                    type="button"
                    onClick={() => setShowReelPlayer(false)}
                    aria-label="Back to photos"
                    className={`absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#2c1e19]/85 px-3 py-1.5 text-xs font-semibold text-[#fffdf7] shadow backdrop-blur-xs transition hover:bg-[#2c1e19] ${ui.focus}`}
                  >
                    <X size={14} />
                    Photos
                  </button>
                  <a
                    href={instagramVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#2c1e19]/85 px-3 py-1.5 text-xs font-semibold text-[#fffdf7] shadow backdrop-blur-xs transition hover:bg-[#2c1e19] ${ui.focus}`}
                  >
                    Instagram
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>

            {/* Small Thumbnail Strip (Images + Instagram Reel Video thumbnail) */}
            {(galleryImages.length > 1 || instagramVideo) && (
              <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {galleryImages.map((image, index) => {
                  const isSelected = !showReelPlayer && activeImageIndex === index
                  return (
                    <button
                      key={`${image || 'thumb'}-${index}`}
                      type="button"
                      onClick={() => scrollToImage(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-pressed={isSelected}
                      className={`h-18 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-16 ${ui.focus} ${
                        isSelected
                          ? 'border-[#b88a3e] shadow-xs'
                          : 'border-[#e6decb] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <ImageWithFallback
                        src={image}
                        alt=""
                        maxWidth={240}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  )
                })}

                {instagramVideo && (
                  <button
                    type="button"
                    onClick={() => setShowReelPlayer(true)}
                    aria-label="Play product video"
                    aria-pressed={showReelPlayer}
                    className={`group relative h-18 w-14 shrink-0 overflow-hidden rounded-xl border-2 bg-[#1a1310] transition sm:h-20 sm:w-16 ${ui.focus} ${
                      showReelPlayer
                        ? 'border-[#b88a3e] shadow-xs'
                        : 'border-[#e6decb] opacity-90 hover:opacity-100'
                    }`}
                  >
                    <ImageWithFallback
                      src={product.images[0]}
                      alt=""
                      maxWidth={240}
                      className="h-full w-full object-cover opacity-75 transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d9b676] text-[#1d1410] shadow-md transition group-hover:scale-110">
                        <Play size={13} fill="currentColor" className="ml-0.5" />
                      </span>
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Compact Marketplace Info Flow */}
          <div className="min-w-0">
            {/* Brand & Title */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#85642e]">
                Dori Taaga {product.category && product.category !== 'Uncategorized' ? `· ${product.category}` : ''}
              </p>
              <h1 className="mt-1 font-sans text-xl font-semibold leading-snug tracking-tight text-[#2c1e19] sm:text-[26px]">
                {product.name}
              </h1>
              {product.description && (
                <p className="mt-1 text-sm text-[#5c5147]">
                  <span className={showMoreTitle ? '' : 'line-clamp-2'}>{product.description}</span>
                  {product.description.length > 90 && (
                    <button
                      type="button"
                      onClick={() => setShowMoreTitle((prev) => !prev)}
                      className="ml-1 font-semibold text-[#85642e] hover:underline"
                    >
                      {showMoreTitle ? 'less' : '...more'}
                    </button>
                  )}
                </p>
              )}
            </div>

            {/* Price Row (Reference style: ↓12%  ₹MRP  ₹Final + Stock Pill) */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-[#ece4d3] py-3.5">
              <div className="flex flex-wrap items-baseline gap-2.5">
                {discountPct > 0 && (
                  <span className="inline-flex items-center gap-0.5 text-lg font-bold text-[#247b5c] sm:text-xl">
                    <ArrowDown size={16} strokeWidth={2.5} aria-hidden="true" />
                    {discountPct}%
                  </span>
                )}
                {hasDiscountedPrice && (
                  <span className="text-base text-[#8a7f73] line-through sm:text-lg">
                    {formatPrice(originalPrice)}
                  </span>
                )}
                <span className="text-2xl font-bold tracking-tight text-[#2c1e19] sm:text-3xl">
                  {formatPrice(price)}
                </span>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                  inStock
                    ? 'bg-[#eaf7f1] text-[#247b5c]'
                    : 'bg-[#fbf3e1] text-[#85642e]'
                }`}
              >
                <CheckCircle2 size={13} aria-hidden="true" />
                {inStock ? `${stockLabel} available` : 'Preorder · 15 days'}
              </span>
            </div>

            {!inStock && (
              <div className="mt-4 rounded-xl border border-[#e6d5b2] bg-[#fbf6ea] p-3.5 text-xs leading-relaxed text-[#493b32] sm:text-sm">
                <strong className="font-semibold text-[#85642e]">Preorder Item (15 Days):</strong>{' '}
                Currently out of stock. Pay online now to reserve — we craft and dispatch within{' '}
                <strong className="font-semibold text-[#2c1e19]">15 days</strong>, and tracking activates after 15 days in My Orders.
              </div>
            )}

            {/* Circular Color Swatches */}
            {colorSiblingProducts.length > 1 ? (
              <div className="mt-5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#493b32]">
                  Colours in {product.category !== 'Uncategorized' ? product.category : 'this weave'}:{' '}
                  <span className="font-semibold text-[#85642e]">{getColourDisplayName(product)}</span>
                </span>
                <div className="mt-3 flex flex-wrap items-start gap-3">
                  {colorSiblingProducts.map((variantProduct) => {
                    const isCurrent = variantProduct.id === product.id
                    const colourName = getColourDisplayName(variantProduct)
                    const swatchHex = getColourSwatchHex(colourName)
                    return (
                      <Link
                        key={variantProduct.id}
                        to={`/product/${variantProduct.id}`}
                        title={colourName}
                        aria-label={`Select colour ${colourName}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`group flex flex-col items-center gap-1.5 text-center ${ui.focus}`}
                      >
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 p-0.5 transition ${
                            isCurrent
                              ? 'scale-105 border-[#b88a3e] shadow-sm'
                              : 'border-transparent group-hover:border-[#cbbd9f]'
                          }`}
                        >
                          <span
                            className="h-full w-full rounded-full border border-black/15 shadow-inner"
                            style={{ backgroundColor: swatchHex }}
                          />
                        </span>
                        <span
                          className={`max-w-[56px] truncate text-[10px] leading-tight ${
                            isCurrent ? 'font-bold text-[#85642e]' : 'font-medium text-[#5c5147]'
                          }`}
                        >
                          {colourName}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            ) : (
              product.colors.length > 0 && (
                <div className="mt-5">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#493b32]">
                    Color: <span className="font-semibold text-[#85642e]">{selectedVariant}</span>
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.colors.map((color) => {
                      const isSelected = selectedVariant === color
                      return (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setSelectedVariant(color)}
                          aria-pressed={isSelected}
                          className={`rounded-full border px-4 py-1.5 text-xs font-medium transition sm:text-sm ${ui.focus} ${
                            isSelected
                              ? 'border-[#b88a3e] bg-[#b88a3e] font-semibold text-[#2c1e19]'
                              : 'border-[#ddd4bf] bg-[#fffdf7] text-[#493b32] hover:border-[#b88a3e]'
                          }`}
                        >
                          {color}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            )}

            {/* Inline Action Buttons with integrated - 1 + Quantity Control (Mobile & Desktop) */}
            <div className="mt-5 flex items-stretch gap-2 sm:gap-3">
              <div className="flex min-h-[48px] flex-[1.2] items-center rounded-xl border border-[#d6cbb5] bg-white p-1 shadow-[0_2px_8px_rgba(44,30,25,0.03)] transition focus-within:border-[#b88a3e] hover:border-[#b88a3e] sm:flex-1">
                <div className="flex shrink-0 items-center rounded-lg border border-[#efe7d6] bg-[#faf6ea] p-0.5">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    disabled={quantity <= 1}
                    className={`flex h-8 w-6 items-center justify-center rounded-md text-[#493b32] transition hover:bg-[#eee7d7] disabled:opacity-35 sm:w-7 ${ui.focus}`}
                  >
                    <Minus size={13} />
                  </button>
                  <span
                    className="min-w-[18px] text-center text-xs font-bold tabular-nums text-[#2c1e19] sm:min-w-[22px] sm:text-sm"
                    aria-live="polite"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      setQuantity((current) => Math.min(maxOrderQuantity, current + 1))
                    }
                    disabled={quantity >= maxOrderQuantity}
                    className={`flex h-8 w-6 items-center justify-center rounded-md text-[#493b32] transition hover:bg-[#eee7d7] disabled:opacity-35 sm:w-7 ${ui.focus}`}
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, quantity, selectedVariant)}
                  className={`flex h-full min-h-[38px] flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2 text-xs font-semibold tracking-wide text-[#2c1e19] transition hover:bg-[#fbf6ea] sm:px-3 sm:text-sm ${ui.focus}`}
                >
                  {inStock ? 'Add to cart' : 'Preorder'}
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className={`${ui.btnGold} ${ui.focus} min-h-[48px] flex-1 whitespace-nowrap rounded-xl px-3 text-xs sm:px-5 sm:text-sm`}
              >
                {inStock
                  ? `Buy at ${formatPrice(totalPrice)}`
                  : `Preorder · ${formatPrice(totalPrice)}`}
              </button>
            </div>
            <p className="mt-2 text-xs text-[#71645b]">Inclusive of all taxes</p>

            {/* Delivery Details Card (Reference screenshot 2 style) */}
            <div className={`${ui.card} mt-6 overflow-hidden`}>
              <button
                type="button"
                onClick={() => setDeliveryOpen((prev) => !prev)}
                aria-expanded={deliveryOpen}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left"
              >
                <span className="text-base font-semibold text-[#2c1e19]">Delivery details</span>
                <ChevronDown
                  size={18}
                  className={`text-[#5c5147] transition-transform duration-200 ${deliveryOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {deliveryOpen && (
                <div className="divide-y divide-[#efe8d8] border-t border-[#efe8d8] px-4 pb-4 pt-2 text-sm">
                  {/* PIN code check row */}
                  <div className="py-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#493b32]">
                      <MapPin size={15} className="shrink-0 text-[#85642e]" aria-hidden="true" />
                      <span>Check delivery PIN code</span>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <input
                        id="pincode"
                        inputMode="numeric"
                        maxLength={6}
                        value={pincode}
                        onChange={(event) => {
                          setPincode(event.target.value)
                          setDeliveryStatus(null)
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') handlePincodeCheck()
                        }}
                        placeholder="Enter 6-digit PIN code"
                        className={ui.input}
                      />
                      <button
                        type="button"
                        onClick={handlePincodeCheck}
                        className="shrink-0 rounded-xl border border-[#2c1e19] px-4 text-xs font-semibold text-[#2c1e19] transition hover:bg-[#f2ead9]"
                      >
                        Check
                      </button>
                    </div>
                    {deliveryStatus && (
                      <p role="status" className={`mt-2 text-xs font-medium ${deliveryStatus.ok ? 'text-[#247b5c]' : 'text-[#a23b36]'}`}>
                        {deliveryStatus.text}
                      </p>
                    )}
                  </div>

                  {/* Estimated Delivery / Preorder window */}
                  <div className="flex items-start gap-3 py-3">
                    {inStock ? (
                      <Truck size={18} className="mt-0.5 shrink-0 text-[#5c5147]" aria-hidden="true" />
                    ) : (
                      <Clock size={18} className="mt-0.5 shrink-0 text-[#85642e]" aria-hidden="true" />
                    )}
                    <div>
                      <p className="font-semibold text-[#2c1e19]">
                        {inStock ? `Delivery by ${estimatedDateLabel}` : `Preorder dispatch by ${estimatedDateLabel}`}
                      </p>
                      <p className="mt-0.5 text-xs text-[#71645b]">
                        {inStock
                          ? 'Free Pan-India shipping · International shipping available'
                          : '15-day crafting & dispatch window · Live tracking after 15 days'}
                      </p>
                    </div>
                  </div>

                  {/* Seller row */}
                  <div className="flex items-start gap-3 pt-3">
                    <Store size={18} className="mt-0.5 shrink-0 text-[#5c5147]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#2c1e19]">Curated & Sold by Dori Taaga</p>
                      <p className="mt-0.5 text-xs text-[#71645b]">
                        4.8 ★ · Authentic Indian Handloom Studio
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 3-Badge Horizontal Strip (Adapted to Dori Taaga — no return / no COD) */}
            <div className="mt-3.5 grid grid-cols-3 gap-2">
              {ASSURANCE_ITEMS.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[#e6decb] bg-[#fffdf7] px-2 py-2.5 text-center shadow-[0_2px_8px_rgba(44,30,25,0.02)]"
                >
                  <Icon size={16} className="text-[#85642e]" aria-hidden="true" />
                  <span className="text-[11px] font-medium leading-tight text-[#493b32]">{label}</span>
                </div>
              ))}
            </div>

            {/* Expandable Product Highlights, All Details & Ratings Accordions (Reference screenshot 3 style) */}
            <div className="mt-7 rounded-2xl border border-[#e6decb] bg-[#fffdf7] px-4 sm:px-6">
              <AccordionSection
                title="Product highlights"
                subtitle="Key features, specifications and more"
                defaultOpen
              >
                {specifications.length > 0 ? (
                  <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {specifications.map((spec) => (
                      <Spec
                        key={spec.label}
                        label={spec.label}
                        value={spec.value}
                        className="rounded-xl border border-[#efe8d8] bg-[#faf6ea] p-3"
                      />
                    ))}
                  </dl>
                ) : (
                  <p className="text-sm text-[#71645b]">Product details will be updated soon.</p>
                )}

                {product.blouseStitchingAvailable && (
                  <div className="mt-3 rounded-xl border border-[#efe8d8] bg-[#faf6ea] p-3.5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#2c1e19]">
                      <Scissors size={15} className="text-[#85642e]" aria-hidden="true" />
                      <span>Blouse stitching available</span>
                    </div>
                    {hasBlousePrices && (
                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#5c5147]">
                        {Number(product.plainBlousePrice) > 0 && (
                          <span>Plain: <strong className="text-[#2c1e19]">{formatPrice(product.plainBlousePrice)}</strong></span>
                        )}
                        {Number(product.paddedBlousePrice) > 0 && (
                          <span>Padded: <strong className="text-[#2c1e19]">{formatPrice(product.paddedBlousePrice)}</strong></span>
                        )}
                      </div>
                    )}
                    {product.blouseStitchingNote && (
                      <p className="mt-1.5 text-xs text-[#71645b]">{product.blouseStitchingNote}</p>
                    )}
                  </div>
                )}

                {(product.fallPicoAvailable || product.fallPico) && (
                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#efe8d8] bg-[#faf6ea] p-3.5 text-xs text-[#493b32]">
                    <Sparkles size={15} className="shrink-0 text-[#85642e]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#2c1e19]">Fall &amp; Pico:</strong>{' '}
                      {product.fallPico ||
                        (Number(product.fallPicoPrice) > 0
                          ? `Available at ${formatPrice(product.fallPicoPrice)}`
                          : 'Included on request')}
                    </span>
                  </div>
                )}
              </AccordionSection>

              <AccordionSection
                title="All details"
                subtitle="Features, description and more"
              >
                <p className="text-sm leading-7 text-[#5c5147]">
                  {product.description ||
                    'Handwoven by skilled Indian artisans with timeless attention to detail and rich handloom craftsmanship.'}
                </p>
              </AccordionSection>

              <AccordionSection
                title="Ratings and reviews"
                subtitle={`${product.rating || 4.8} ★ based on ${product.reviews || 0} verified reviews`}
                defaultOpen
              >
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#247b5c] px-2.5 py-1 text-sm font-bold text-white">
                    {product.rating || 4.8} ★
                  </span>
                  <span className="text-sm font-semibold text-[#2c1e19]">Very Good</span>
                  <span className="text-xs text-[#71645b]">
                    · Verified Buyers ({product.reviews || REVIEWS.length})
                  </span>
                </div>

                <div className="mb-4 flex flex-wrap gap-2">
                  {REVIEW_CHIPS.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[#e2d9c5] bg-[#faf6ea] px-3 py-1 text-xs font-medium text-[#493b32]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="space-y-3">
                  {REVIEWS.map((review) => (
                    <figure
                      key={review.author}
                      className="rounded-xl border border-[#efe8d8] bg-[#fffaf0] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[#247b5c] px-1.5 py-0.5 text-[11px] font-bold text-white">
                            5 ★
                          </span>
                          <span className="text-sm font-semibold text-[#2c1e19]">
                            {review.title}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#8a7f73]">{review.date}</span>
                      </div>
                      <blockquote className="mt-2 text-xs leading-6 text-[#493b32] sm:text-sm">
                        {review.quote}
                      </blockquote>
                      <figcaption className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#71645b]">
                        <CheckCircle2 size={13} className="text-[#85642e]" />
                        <span>{review.author}</span>
                        <span>· {review.city}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </AccordionSection>
            </div>
          </div>
        </div>

        {/* Bottom Section 1: Same Saree Collection in Other Colours */}
        {sameCollectionProducts.length > 0 && (
          <div className="mt-12 border-t border-[#e2d9c5] pt-10">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <span className={ui.eyebrow}>Different colours</span>
                <h2 className="mt-1 font-sans text-lg font-semibold tracking-tight text-[#2c1e19] sm:text-xl">
                  {product.category && product.category !== 'Uncategorized'
                    ? `${product.category} in other colours`
                    : 'More in this weave'}
                </h2>
              </div>
              <Link
                to={categoryQuery}
                aria-label="View all colours in this category"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2c1e19] text-white transition hover:bg-[#49352c]"
              >
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
              {sameCollectionProducts.map((item) => (
                <SimilarProductCard
                  key={item.id}
                  product={item}
                  toggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(item.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Bottom Section 2: Other Categories Sarees */}
        {otherCategoryProducts.length > 0 && (
          <div className="mt-12 border-t border-[#e2d9c5] pt-10">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <span className={ui.eyebrow}>Discover more weaves</span>
                <h2 className="mt-1 font-sans text-lg font-semibold tracking-tight text-[#2c1e19] sm:text-xl">
                  Explore other sarees
                </h2>
              </div>
              <Link
                to="/shop"
                aria-label="Explore all sarees"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2c1e19] text-white transition hover:bg-[#49352c]"
              >
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
              {otherCategoryProducts.map((item) => (
                <SimilarProductCard
                  key={item.id}
                  product={item}
                  toggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(item.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductDetail
