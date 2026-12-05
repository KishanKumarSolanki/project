import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { ArrowRight, ChevronDown, Clock, Package, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageWithFallback from '../components/ImageWithFallback'
import { EmptyState } from '../components/common/UIPrimitives'
import ShipmentTracker from '../components/ShipmentTracker'
import { ORDERS_STORAGE_KEY, ui } from '../constants/store'
import { auth, db } from '../firebase'
import { readStorage } from '../services/firestore'
import { formatPrice } from '../utils/formatPrice'

function OrdersPage() {
  const [user, setUser] = useState(auth.currentUser)
  const [authLoading, setAuthLoading] = useState(true)
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [expandedOrderId, setExpandedOrderId] = useState(null)

  useEffect(() => {
    let unsubscribeOrders = null

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (unsubscribeOrders) {
        unsubscribeOrders()
        unsubscribeOrders = null
      }

      setUser(currentUser)
      setAuthLoading(false)

      const allLocalOrders = readStorage(ORDERS_STORAGE_KEY, [])
      if (!currentUser) {
        setOrders(allLocalOrders.filter((order) => !order?.userId && !order?.uid))
        setOrdersLoading(false)
        return
      }

      const userLocalOrders = allLocalOrders.filter(
        (order) => order?.userId === currentUser.uid || order?.uid === currentUser.uid,
      )

      setOrdersLoading(true)
      const q = query(collection(db, 'orders'), where('userId', '==', currentUser.uid))
      unsubscribeOrders = onSnapshot(
        q,
        (snapshot) => {
          const cloudOrders = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
          const merged = new Map()
          for (const order of [...cloudOrders, ...userLocalOrders]) {
            if (order?.id && !merged.has(order.id)) merged.set(order.id, order)
          }
          const sorted = [...merged.values()].sort((a, b) => {
            const timeA = a.createdAt?.toMillis?.() || new Date(a.createdAt || 0).getTime()
            const timeB = b.createdAt?.toMillis?.() || new Date(b.createdAt || 0).getTime()
            return timeB - timeA
          })
          setOrders(sorted)
          setOrdersLoading(false)
        },
        () => {
          setOrders(userLocalOrders)
          setOrdersLoading(false)
        },
      )
    })

    return () => {
      unsubscribeAuth()
      if (unsubscribeOrders) unsubscribeOrders()
    }
  }, [])

  if (authLoading || ordersLoading) {
    return (
      <section className={ui.section}>
        <div className={ui.container}>
          <div className={`${ui.card} ${ui.cardPad} text-center text-sm text-[#71645b]`}>
            Loading your orders…
          </div>
        </div>
      </section>
    )
  }

  if (!user && orders.length === 0) {
    return (
      <EmptyState
        icon={Package}
        title="Sign in to view your orders"
        description="Log in to see your order history, Razorpay payment receipts, and 15-day preorder tracking."
        actionLabel="Login / My Account"
        actionTo="/account"
      />
    )
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="No orders yet"
        description="Once you place an order, you can track its dispatch and delivery status right here."
        actionLabel="Explore sarees"
        actionTo="/shop"
      />
    )
  }

  return (
    <section className={`${ui.section} py-5 sm:py-10`}>
      <div className={`${ui.container} max-w-3xl`}>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
          <div>
            <span className={ui.eyebrow}>Order history & tracking</span>
            <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight text-[#2c1e19] sm:text-4xl">
              My Orders
            </h1>
          </div>
          <Link to="/shop" className={`${ui.btnSecondary} min-h-10 px-3 py-2 text-xs sm:text-sm`}>
            Continue shopping
            <ArrowRight size={16} />
          </Link>
        </div>

        <ul className="space-y-3.5 sm:space-y-5">
          {orders.map((order) => {
            const createdMs =
              order.createdAt?.toMillis?.() || new Date(order.createdAt || Date.now()).getTime()
            const createdLabel = new Date(createdMs).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })
            const dispatchMs = order.estimatedDispatchDate
              ? new Date(order.estimatedDispatchDate).getTime()
              : createdMs + 15 * 24 * 60 * 60 * 1000
            const daysLeft = Math.max(0, Math.ceil((dispatchMs - Date.now()) / (24 * 60 * 60 * 1000)))
            const dispatchLabel = new Date(dispatchMs).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })
            const trackingReady = !order.isPreorder || daysLeft === 0
            const shipmentId = order.shiprocket?.shipmentId
              ? String(order.shiprocket.shipmentId)
              : ''
            const awbCode = String(order.awbCode || order.shiprocket?.awbCode || '')
            const hasTrackingReference = Boolean(shipmentId || awbCode)
            const firstItem = order.items?.[0]
            const totalQuantity = (order.items || []).reduce(
              (total, item) => total + (Number(item.quantity) || 1),
              0,
            )
            const isExpanded = expandedOrderId === order.id
            const status = order.status || order.paymentStatus || 'Placed'

            return (
              <li key={order.id} className={`${ui.card} overflow-hidden rounded-xl sm:rounded-2xl`}>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 p-3 text-left transition-colors hover:bg-[#fbf6ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b88a3e] sm:gap-4 sm:p-4"
                  onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                  aria-expanded={isExpanded}
                  aria-controls={isExpanded ? `order-details-${order.id}` : undefined}
                >
                  {firstItem && (
                    <ImageWithFallback
                      src={firstItem.image}
                      alt={firstItem.name}
                      className="h-[68px] w-[68px] shrink-0 rounded-lg border border-[#eee7d7] object-cover sm:h-20 sm:w-20"
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold text-[#2c1e19] sm:text-base">
                        {firstItem?.name || `Order #${order.id}`}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-[10px] text-[#817970] sm:text-xs">
                      Order #{order.id}
                    </span>
                    <span className="mt-1 block text-[10px] text-[#71645b] sm:text-xs">
                      {createdLabel} <span className="px-1 text-[#c8baa0]">·</span> Qty: {totalQuantity}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1.5">
                    <span className={`${ui.badge} px-2 py-1 text-[9px] sm:text-[10px]`}>
                      {status}
                    </span>
                    <strong className="text-xs text-[#2c1e19] sm:text-sm">
                      {formatPrice(order.totals?.grandTotal || 0)}
                    </strong>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[#817970] transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <div
                    id={`order-details-${order.id}`}
                    className="border-t border-[#e2d9c5] bg-white/60 px-3 pb-3 pt-1 sm:px-4 sm:pb-4"
                  >
                    {order.isPreorder && (
                      <span className="mt-2 inline-flex rounded-full bg-[#fbf3e1] px-2.5 py-1 text-[10px] font-semibold text-[#85642e]">
                        Preorder · 15 days
                      </span>
                    )}

                    <ul className="divide-y divide-[#efe8d8]">
                      {(order.items || []).map((item, idx) => (
                        <li key={`${item.id}-${item.variant}-${idx}`} className="flex items-center gap-3 py-3">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-12 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-[#2c1e19]">{item.name}</p>
                            <p className="mt-0.5 text-[10px] text-[#71645b]">
                              {item.variant || 'Classic'} · Qty {item.quantity}
                            </p>
                            {item.isPreorder && (
                              <span className="mt-1 inline-block rounded-full bg-[#fbf3e1] px-2 py-0.5 text-[9px] font-semibold text-[#85642e]">
                                Preorder · Ships in 15 days
                              </span>
                            )}
                          </div>
                          <strong className="shrink-0 text-xs text-[#2c1e19]">
                            {formatPrice((Number(item.price) || 0) * (Number(item.quantity) || 1))}
                          </strong>
                        </li>
                      ))}
                    </ul>

                    <div className="grid gap-2.5 border-t border-[#e2d9c5] pt-3 text-[10px] leading-relaxed text-[#71645b] sm:grid-cols-2 sm:gap-4">
                      <div className="min-w-0">
                        <p className="font-semibold text-[#2c1e19]">Shipping address</p>
                        <p className="mt-0.5">
                          {order.customer?.name} · {order.customer?.mobile}
                        </p>
                        <p>
                          {order.address?.street}, {order.address?.city}, {order.address?.state} –{' '}
                          {order.address?.zip}
                        </p>
                      </div>

                      <div className="min-w-0 sm:text-right">
                        <p>
                          <span>Total paid: </span>
                          <strong className="text-sm text-[#2c1e19]">
                            {formatPrice(order.totals?.grandTotal || 0)}
                          </strong>
                        </p>
                        {order.paymentDetails?.razorpayPaymentId && (
                          <p className="mt-0.5 break-all text-[9px]">
                            Payment ID: {order.paymentDetails.razorpayPaymentId}
                          </p>
                        )}
                      </div>
                    </div>

                    {hasTrackingReference || trackingReady ? (
                      <ShipmentTracker shipmentId={shipmentId} awbCode={awbCode} />
                    ) : (
                      <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#e6d5b2] bg-[#fbf6ea] p-2.5 text-[10px] leading-relaxed text-[#493b32]">
                        <Clock size={15} className="mt-0.5 shrink-0 text-[#85642e]" />
                        <div>
                          <strong className="text-[#85642e]">Preorder Crafting (15-Day Window):</strong>{' '}
                          Tracking will activate in{' '}
                          <strong className="text-[#2c1e19]">
                            {daysLeft} {daysLeft === 1 ? 'day' : 'days'}
                          </strong>{' '}
                          (around {dispatchLabel}).
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default OrdersPage
