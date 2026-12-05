import { useCallback, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { auth, db } from '../firebase'
import {
  CART_STORAGE_KEY,
  DISCOUNT_RATE,
  SHIPPING_FEE,
  SHIPPING_THRESHOLD,
  WISHLIST_STORAGE_KEY,
} from '../constants/store'
import {
  getAuthErrorMessage,
  normalizeFirestoreCategory,
  normalizeFirestoreProduct,
  readStorage,
  writeStorage,
} from '../services/firestore'

const cartKeyFor = (uid) => `${CART_STORAGE_KEY}_${uid || 'guest'}`
const wishlistKeyFor = (uid) => `${WISHLIST_STORAGE_KEY}_${uid || 'guest'}`

function mergeCartItems(cloudItems = [], guestItems = []) {
  const merged = new Map()
  for (const item of [...cloudItems, ...guestItems]) {
    if (!item?.id) continue
    const key = `${item.id}::${item.variant || 'Classic'}`
    const existing = merged.get(key)
    if (existing) {
      merged.set(key, { ...existing, quantity: existing.quantity + (Number(item.quantity) || 1) })
    } else {
      merged.set(key, item)
    }
  }
  return [...merged.values()]
}

export function useStorefront() {
  const initialUid = auth.currentUser?.uid || null
  const [cart, setCart] = useState(() => readStorage(cartKeyFor(initialUid), []))
  const [wishlist, setWishlist] = useState(() => readStorage(wishlistKeyFor(initialUid), []))
  const [catalog, setCatalog] = useState([])
  const [categories, setCategories] = useState([])
  const [productsLoaded, setProductsLoaded] = useState(false)
  const [categoriesLoaded, setCategoriesLoaded] = useState(false)
  const [catalogError, setCatalogError] = useState('')
  const [firebaseUser, setFirebaseUser] = useState(auth.currentUser)
  const [authReady, setAuthReady] = useState(false)
  const [adminRole, setAdminRole] = useState(auth.currentUser ? 'checking' : 'signed-out')
  const [adminRoleError, setAdminRoleError] = useState('')
  const [showLoginPrompt, setShowLoginPrompt] = useState(false)

  const openLoginPrompt = useCallback(() => setShowLoginPrompt(true), [])
  const closeLoginPrompt = useCallback(() => setShowLoginPrompt(false), [])

  const activeUid = firebaseUser?.uid || null

  useEffect(() => {
    writeStorage(cartKeyFor(activeUid), cart)
  }, [cart, activeUid])

  useEffect(() => {
    writeStorage(wishlistKeyFor(activeUid), wishlist)
  }, [wishlist, activeUid])

  useEffect(
    () =>
      onAuthStateChanged(auth, (currentUser) => {
        const nextUid = currentUser?.uid || null
        setFirebaseUser(currentUser)
        setAuthReady(true)
        setAdminRole(currentUser ? 'checking' : 'signed-out')
        setAdminRoleError('')
        setCart(readStorage(cartKeyFor(nextUid), []))
        setWishlist(readStorage(wishlistKeyFor(nextUid), []))
        if (currentUser) {
          setShowLoginPrompt(false)
        }
      }),
    [],
  )

  useEffect(() => {
    let active = true
    const unsubscribeProducts = onSnapshot(
      collection(db, 'products'),
      (snapshot) => {
        setCatalog(snapshot.docs.map(normalizeFirestoreProduct))
        setProductsLoaded(true)
        setCatalogError('')
      },
      (error) => {
        setProductsLoaded(true)
        setCatalogError(`Products could not be loaded from Firebase: ${error.message}`)
      },
    )
    const unsubscribeCategories = onSnapshot(
      collection(db, 'categories'),
      (snapshot) => {
        const cloudCategories = snapshot.docs
          .map(normalizeFirestoreCategory)
          .sort(
            (first, second) =>
              (second.createdAt?.toMillis?.() || 0) - (first.createdAt?.toMillis?.() || 0),
          )
        if (active) {
          setCategories(cloudCategories)
          setCategoriesLoaded(true)
        }
      },
      (error) => {
        if (active) {
          setCategoriesLoaded(true)
          setCatalogError(`Categories could not be loaded from Firebase: ${error.message}`)
        }
      },
    )

    return () => {
      active = false
      unsubscribeProducts()
      unsubscribeCategories()
    }
  }, [])

  useEffect(() => {
    if (!firebaseUser) return undefined
    return onSnapshot(
      doc(db, 'users', firebaseUser.uid),
      (snapshot) => {
        setAdminRole(snapshot.data()?.role === 'admin' ? 'admin' : 'denied')
        setAdminRoleError('')
      },
      (error) => {
        setAdminRole('denied')
        setAdminRoleError(
          error.code === 'permission-denied'
            ? 'Firebase rules blocked your role check. Allow users to read their own profile document.'
            : `Could not verify the administrator role: ${error.message}`,
        )
      },
    )
  }, [firebaseUser])

  // Sync per-user wishlist and cart with Firestore so every user has isolated data across devices
  useEffect(() => {
    const uid = firebaseUser?.uid
    if (!uid) return undefined

    let active = true
    const guestWishlist = readStorage(wishlistKeyFor(null), [])
    if (guestWishlist.length > 0) {
      writeStorage(wishlistKeyFor(null), [])
      Promise.all(
        guestWishlist.map((productId) =>
          setDoc(
            doc(db, 'users', uid, 'wishlist', String(productId)),
            { productId: String(productId), createdAt: serverTimestamp() },
            { merge: true },
          ),
        ),
      ).catch(() => {})
    }

    const unsubscribeWishlist = onSnapshot(
      collection(db, 'users', uid, 'wishlist'),
      (snapshot) => {
        if (!active) return
        setWishlist(snapshot.docs.map((item) => item.id))
      },
      () => {},
    )

    let migratedGuestCart = false
    const unsubscribeCart = onSnapshot(
      doc(db, 'carts', uid),
      (snapshot) => {
        if (!active) return
        const cloudItems = Array.isArray(snapshot.data()?.items) ? snapshot.data().items : []
        const guestCart = !migratedGuestCart ? readStorage(cartKeyFor(null), []) : []
        migratedGuestCart = true

        if (guestCart.length > 0) {
          writeStorage(cartKeyFor(null), [])
          const merged = mergeCartItems(cloudItems, guestCart)
          setCart(merged)
          setDoc(
            doc(db, 'carts', uid),
            { items: merged, userId: uid, updatedAt: serverTimestamp() },
            { merge: true },
          ).catch(() => {})
          return
        }

        setCart(cloudItems)
      },
      () => {},
    )

    return () => {
      active = false
      unsubscribeWishlist()
      unsubscribeCart()
    }
  }, [firebaseUser])

  const persistCartToCloud = useCallback(
    (nextCart) => {
      const uid = firebaseUser?.uid
      if (!uid) return
      setDoc(
        doc(db, 'carts', uid),
        { items: nextCart, userId: uid, updatedAt: serverTimestamp() },
        { merge: true },
      ).catch(() => {})
    },
    [firebaseUser],
  )

  const handleAddProduct = async (product) => {
    const productRef = doc(collection(db, 'products'))
    await setDoc(productRef, {
      ...product,
      id: productRef.id,
      showOnStorefront: product.showOnStorefront === true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  }

  const handleUpdateProduct = async (productId, updatedProduct) =>
    setDoc(
      doc(db, 'products', productId),
      { ...updatedProduct, id: productId, updatedAt: serverTimestamp() },
      { merge: true },
    )

  const handleDeleteProduct = async (productId) =>
    deleteDoc(doc(db, 'products', productId))

  const handleAddCategory = async (category) => {
    const trimmedName = category.name.trim()
    const existing = categories.find(
      (item) => item.name.trim().toLowerCase() === trimmedName.toLowerCase(),
    )
    if (existing) {
      await setDoc(
        doc(db, 'categories', existing.id),
        {
          showOnStorefront: true,
          updatedAt: serverTimestamp(),
          ...(category.image ? { image: category.image } : {}),
          ...(category.accent ? { accent: category.accent } : {}),
        },
        { merge: true },
      )
      return
    }
    const categoryRef = doc(collection(db, 'categories'))
    await setDoc(categoryRef, {
      ...category,
      name: trimmedName,
      id: categoryRef.id,
      showOnStorefront: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  }

  const handleUpdateCategory = async (categoryId, updatedCategory) => {
    const nextName = updatedCategory.name.trim()
    const duplicateCategory = categories.find(
      (item) =>
        item.id !== categoryId &&
        item.name.trim().toLowerCase() === nextName.toLowerCase(),
    )

    const previousCategory = categories.find((item) => item.id === categoryId)
    const previousName = previousCategory?.name?.trim()

    if (duplicateCategory) {
      await setDoc(
        doc(db, 'categories', duplicateCategory.id),
        {
          name: duplicateCategory.name,
          showOnStorefront: true,
          image: duplicateCategory.image || updatedCategory.image || '',
          accent: duplicateCategory.accent || updatedCategory.accent || '',
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      )

      await deleteDoc(doc(db, 'categories', categoryId))

      if (previousName && previousName !== duplicateCategory.name) {
        await Promise.all(
          catalog
            .filter((product) => product.category === previousName)
            .map((product) =>
              setDoc(
                doc(db, 'products', product.id),
                { category: duplicateCategory.name, updatedAt: serverTimestamp() },
                { merge: true },
              ),
            ),
        )
      }
      return
    }

    await setDoc(
      doc(db, 'categories', categoryId),
      { ...updatedCategory, id: categoryId, name: nextName, updatedAt: serverTimestamp() },
      { merge: true },
    )

    if (previousName && previousName !== nextName) {
      await Promise.all(
        catalog
          .filter((product) => product.category === previousName)
          .map((product) =>
            setDoc(
              doc(db, 'products', product.id),
              { category: nextName, updatedAt: serverTimestamp() },
              { merge: true },
            ),
          ),
      )
    }
  }

  const handleDeleteCategory = async (categoryId) =>
    deleteDoc(doc(db, 'categories', categoryId))

  const handleSetCategoryVisibility = async (categoryId, showOnStorefront) =>
    setDoc(doc(db, 'categories', categoryId), { showOnStorefront }, { merge: true })

  const handleAdminSignOut = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      setAdminRoleError(`Could not sign out: ${getAuthErrorMessage(error)}`)
    }
  }

  const addToCart = (product, quantity = 1, variant = product.colors?.[0] ?? 'Classic') => {
    if (!product) return

    const isPreorder = Number(product.stock) < 1
    const maxAllowed = isPreorder ? 10 : Number(product.stock)
    const existing = cart.find((item) => item.id === product.id && item.variant === variant)

    const nextCart = existing
      ? cart.map((item) =>
          item.id === product.id && item.variant === variant
            ? {
                ...item,
                isPreorder,
                quantity: Math.min(item.quantity + quantity, maxAllowed),
              }
            : item,
        )
      : [
          ...cart,
          {
            id: product.id,
            name: product.name,
            variant,
            image: product.images[0],
            price: product.discountedPrice,
            quantity: Math.min(quantity, maxAllowed),
            isPreorder,
          },
        ]

    setCart(nextCart)
    persistCartToCloud(nextCart)
  }

  const updateQuantity = (productId, variant, delta) => {
    const nextCart = cart.flatMap((item) => {
      if (item.id !== productId || item.variant !== variant) return [item]
      const nextQuantity = item.quantity + delta
      return nextQuantity <= 0 ? [] : [{ ...item, quantity: nextQuantity }]
    })
    setCart(nextCart)
    persistCartToCloud(nextCart)
  }

  const removeFromCart = (productId, variant) => {
    const nextCart = cart.filter((item) => !(item.id === productId && item.variant === variant))
    setCart(nextCart)
    persistCartToCloud(nextCart)
  }

  const clearCart = () => {
    setCart([])
    persistCartToCloud([])
  }

  const toggleWishlist = (productId) => {
    const id = String(productId)
    const uid = firebaseUser?.uid
    const exists = wishlist.includes(id)

    setWishlist((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )

    if (uid) {
      const ref = doc(db, 'users', uid, 'wishlist', id)
      const op = exists
        ? deleteDoc(ref)
        : setDoc(ref, { productId: id, createdAt: serverTimestamp() }, { merge: true })
      op.catch(() => {})
    }
  }

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  )
  const shipping = subtotal > SHIPPING_THRESHOLD ? 0 : cart.length ? SHIPPING_FEE : 0
  const discount = subtotal * DISCOUNT_RATE
  const storefrontProducts = useMemo(
    () => catalog.filter((product) => product.showOnStorefront),
    [catalog],
  )
  const storefrontCategories = useMemo(
    () => categories.filter((category) => category.showOnStorefront),
    [categories],
  )

  return {
    cart,
    cartCount,
    wishlist,
    catalog,
    categories,
    catalogLoading: !productsLoaded || !categoriesLoaded,
    catalogError,
    storefrontProducts,
    storefrontCategories,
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
  }
}
