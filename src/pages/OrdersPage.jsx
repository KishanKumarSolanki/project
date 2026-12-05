import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { ArrowRight, Clock, Package, ShoppingBag } from 'lucide-react'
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
    <section className={ui.section}>
      <div className={ui.container}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className={ui.eyebrow}>Order history & tracking</span>
            <h1 className={`mt-2 ${ui.h1}`}>My Orders</h1>
          </div>
          <Link to="/shop" className={ui.btnSecondary}>
            Continue shopping
            <ArrowRight size={16} />
          </Link>
        </div>

        <ul className="space-y-5">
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

            return (
              <li key={order.id} className={`${ui.card} p-5 sm:p-7`}>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2d9c5] pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#817970]">
                      Placed on {createdLabel}
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-[#2c1e19]">{order.id}</h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {order.isPreorder && (
                      <span className="rounded-full bg-[#fbf3e1] px-3 py-1 text-xs font-semibold text-[#85642e]">
                        Preorder · 15 days
                      </span>
                    )}
                    <span className={ui.badge}>{order.paymentStatus || order.status || 'Placed'}</span>
                  </div>
                </div>

                <ul className="divide-y divide-[#efe8d8]">
                  {(order.items || []).map((item, idx) => (
                    <li key={`${item.id}-${item.variant}-${idx}`} className="flex items-center gap-4 py-4">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#2c1e19] sm:text-base">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#71645b]">
                          {item.variant || 'Classic'} · Qty {item.quantity}
                        </p>
                        {item.isPreorder && (
                          <span className="mt-1 inline-block rounded-full bg-[#fbf3e1] px-2 py-0.5 text-[10px] font-semibold text-[#85642e]">
                            Preorder · Ships in 15 days
                          </span>
                        )}
                      </div>
                      <strong className="shrink-0 text-sm text-[#2c1e19] sm:text-base">
                        {formatPrice((Number(item.price) || 0) * (Number(item.quantity) || 1))}
                      </strong>
                    </li>
                  ))}
                </ul>

                <div className="mt-2 grid gap-4 border-t border-[#e2d9c5] pt-4 sm:grid-cols-2">
                  <div className="text-xs leading-relaxed text-[#71645b]">
                    <p className="font-semibold text-[#2c1e19]">Shipping address</p>
                    <p className="mt-1">
                      {order.customer?.name} · {order.customer?.mobile}
                    </p>
                    <p>
                      {order.address?.street}, {order.address?.city}, {order.address?.state} –{' '}
                      {order.address?.zip}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between gap-2 text-xs sm:text-right">
                    <div>
                      <span className="text-[#71645b]">Total paid: </span>
                      <strong className="text-base text-[#2c1e19]">
                        {formatPrice(order.totals?.grandTotal || 0)}
                      </strong>
                      {order.paymentDetails?.razorpayPaymentId && (
                        <p className="mt-0.5 text-[#71645b]">
                          Payment ID: {order.paymentDetails.razorpayPaymentId}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {hasTrackingReference || trackingReady ? (
                  <ShipmentTracker shipmentId={shipmentId} awbCode={awbCode} />
                ) : (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#e6d5b2] bg-[#fbf6ea] p-3.5 text-xs text-[#493b32] sm:text-sm">
                    <Clock size={17} className="mt-0.5 shrink-0 text-[#85642e]" />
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
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default OrdersPage
