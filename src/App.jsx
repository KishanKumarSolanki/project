import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppFrame, ScrollToTop } from './components/common/UIPrimitives'
import { CheckoutLoginGate, LoginPromptModal } from './components/auth/LoginPromptModal'
import { useStorefront } from './hooks/useStorefront'
import HomePage from './pages/HomePage'

const AccountPage = lazy(() => import('./pages/AccountPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const OrdersPage = lazy(() => import('./pages/OrdersPage'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const ShopPage = lazy(() => import('./pages/ShopPage'))
const WishlistPage = lazy(() => import('./pages/WishlistPage'))
const ShippingPolicyPage = lazy(() => import('./pages/ShippingPolicyPage'))
const OurStoryPage = lazy(() => import('./pages/OurStoryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const AdminPage = lazy(() => import('./components/admin/AdminPage'))

function App() {
  const {
    cart,
    cartCount,
    wishlist,
    catalog,
    categories,
    catalogError,
    storefrontProducts,
    storefrontCategories,
    catalogLoading,
    firebaseUser,
    authReady,
    adminRole,
    adminRoleError,
    showLoginPrompt,
    openLoginPrompt,
    closeLoginPrompt,
    subtotal,
    shipping,
    discount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    handleAddProduct,
    handleUpdateProduct,
    handleDeleteProduct,
    handleAddCategory,
    handleUpdateCategory,
    handleDeleteCategory,
    handleSetCategoryVisibility,
    handleAdminSignOut,
  } = useStorefront()

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppFrame cartCount={cartCount} wishlistCount={wishlist.length}>
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center bg-[#f8f5e9] text-sm text-[#71645b]">
              Loading…
            </div>
          }
        >
          <Routes>
          <Route
            path="/"
            element={
              <HomePage
                addToCart={addToCart}
                toggleWishlist={toggleWishlist}
                wishlist={wishlist}
                products={storefrontProducts}
                categories={storefrontCategories}
                catalogLoading={catalogLoading}
              />
            }
          />
          <Route
            path="/shop"
            element={
              <ShopPage
                toggleWishlist={toggleWishlist}
                wishlist={wishlist}
                products={storefrontProducts}
                categories={storefrontCategories}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductPage
                addToCart={addToCart}
                toggleWishlist={toggleWishlist}
                wishlist={wishlist}
                products={storefrontProducts}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                subtotal={subtotal}
                shipping={shipping}
                discount={discount}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            }
          />
          <Route
            path="/wishlist"
            element={
              <WishlistPage
                products={storefrontProducts.filter((product) => wishlist.includes(product.id))}
                toggleWishlist={toggleWishlist}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              firebaseUser ? (
                <CheckoutPage
                  cart={cart}
                  subtotal={subtotal}
                  shipping={shipping}
                  discount={discount}
                  onOrderPlaced={clearCart}
                />
              ) : (
                <CheckoutLoginGate authReady={authReady} onOpenLogin={openLoginPrompt} />
              )
            }
          />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="/our-story" element={<OurStoryPage />} />
          <Route path="/about" element={<OurStoryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route
            path="/admin"
            element={
              <Suspense
                fallback={
                  <div className="flex min-h-screen items-center justify-center bg-[#f4f2ed] text-sm text-[#81796e]">
                    Opening admin workspace…
                  </div>
                }
              >
                <AdminPage
                  user={firebaseUser}
                  authReady={authReady}
                  adminRole={adminRole}
                  adminRoleError={adminRoleError}
                  products={catalog}
                  categories={categories}
                  catalogError={catalogError}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                  onAddCategory={handleAddCategory}
                  onUpdateCategory={handleUpdateCategory}
                  onDeleteCategory={handleDeleteCategory}
                  onSetCategoryVisibility={handleSetCategoryVisibility}
                  onSignOut={handleAdminSignOut}
                />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        <LoginPromptModal isOpen={showLoginPrompt} onClose={closeLoginPrompt} />
      </AppFrame>
    </BrowserRouter>
  )
}

export default App
