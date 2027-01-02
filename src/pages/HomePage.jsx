import BenefitsSection from '../components/home/BenefitsSection'
import BestSellersSection from '../components/home/BestSellersSection'
import CategorySection from '../components/home/CategorySection'
import HeroSection from '../components/home/HeroSection'
import NewArrivalsSection from '../components/home/NewArrivalsSection'
import StorySection from '../components/home/StorySection'
import TestimonialsSection from '../components/home/TestimonialsSection'

function SectionSkeleton({ heightClass }) {
  return (
    <section aria-hidden="true" className={`px-4 py-10 sm:px-7 sm:py-16 ${heightClass}`}>
      <div className="mx-auto max-w-7xl">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-[#ece4d2]" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="aspect-[3/4] animate-pulse rounded-[4px] bg-[#efe8d8]" />
          ))}
        </div>
      </div>
    </section>
  )
}

function HomePage({ addToCart, toggleWishlist, wishlist, products, categories, catalogLoading }) {
  const bestSellers = products.slice(0, 4)
  const featuredProducts = products.slice(4, 8)

  return (
    <>
      <HeroSection />
      {categories.length > 0 ? (
        <CategorySection categories={categories} products={products} />
      ) : (
        catalogLoading && <SectionSkeleton heightClass="min-h-[380px] sm:min-h-[460px]" />
      )}
      {bestSellers.length > 0 ? (
        <BestSellersSection
          bestSellers={bestSellers}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
        />
      ) : (
        catalogLoading && <SectionSkeleton heightClass="min-h-[540px] sm:min-h-[600px]" />
      )}
      <StorySection />
      {featuredProducts.length > 0 ? (
        <NewArrivalsSection
          featuredProducts={featuredProducts}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
        />
      ) : (
        catalogLoading && <SectionSkeleton heightClass="min-h-[540px] sm:min-h-[600px]" />
      )}
      <BenefitsSection />
      <TestimonialsSection />
    </>
  )
}

export default HomePage
