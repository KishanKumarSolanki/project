const RAZORPAY_SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js'

function loadRazorpayScript() {
  if (window.Razorpay) return Promise.resolve(window.Razorpay)

  const existing = document.querySelector(`script[src="${RAZORPAY_SCRIPT_SRC}"]`)
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(window.Razorpay), { once: true })
      existing.addEventListener(
        'error',
        () => reject(new Error('Failed to load Razorpay checkout SDK.')),
        { once: true },
      )
    })
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = RAZORPAY_SCRIPT_SRC
    script.async = true
    script.onload = () => resolve(window.Razorpay)
    script.onerror = () => reject(new Error('Failed to load Razorpay checkout SDK.'))
    document.body.appendChild(script)
  })
}

export async function startRazorpayPayment({
  amount,
  receipt,
  customer,
  paymentMethod,
  description = 'Dori Taaga Saree Order',
}) {
  const orderRes = await fetch('/api/razorpay-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount,
      receipt,
      notes: {
        paymentMethod,
        customerEmail: customer?.email || '',
      },
    }),
  })

  const orderData = await orderRes.json().catch(() => ({}))
  if (!orderRes.ok || !orderData.orderId || !orderData.keyId) {
    throw new Error(orderData.error || 'Could not initialize Razorpay payment.')
  }

  const Razorpay = await loadRazorpayScript()
  if (!Razorpay) {
    throw new Error('Razorpay checkout is unavailable right now.')
  }

  return new Promise((resolve, reject) => {
    let settled = false

    const rzp = new Razorpay({
      key: orderData.keyId,
      amount: orderData.amount,
      currency: orderData.currency || 'INR',
      name: 'Dori Taaga',
      description,
      order_id: orderData.orderId,
      prefill: {
        name: customer?.name || '',
        email: customer?.email || '',
        contact: customer?.mobile || '',
      },
      theme: {
        color: '#2c1e19',
      },
      modal: {
        ondismiss: () => {
          if (!settled) {
            settled = true
            reject(new Error('Payment cancelled. You can try again.'))
          }
        },
      },
      handler: async (response) => {
        try {
          const verifyRes = await fetch('/api/razorpay-verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          })
          const verifyData = await verifyRes.json().catch(() => ({}))
          if (!verifyRes.ok || !verifyData.verified) {
            throw new Error(verifyData.error || 'Payment verification failed.')
          }
          settled = true
          resolve({
            razorpayOrderId: verifyData.orderId,
            razorpayPaymentId: verifyData.paymentId,
          })
        } catch (err) {
          settled = true
          reject(err)
        }
      },
    })

    rzp.on('payment.failed', (response) => {
      if (!settled) {
        settled = true
        reject(new Error(response?.error?.description || 'Payment failed. Please try again.'))
      }
    })

    rzp.open()
  })
}
