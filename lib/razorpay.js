import crypto from 'node:crypto'

export async function createRazorpayOrder({ keyId, keySecret, amountInRupees, receipt, notes = {} }) {
  if (!keyId || !keySecret) {
    return {
      status: 500,
      body: { error: 'RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET is not configured in .env.' },
    }
  }

  const amountPaise = Math.round(Number(amountInRupees) * 100)
  if (!Number.isFinite(amountPaise) || amountPaise < 100) {
    return {
      status: 400,
      body: { error: 'Invalid order amount. Minimum payable amount is ₹1.' },
    }
  }

  const authToken = Buffer.from(`${keyId}:${keySecret}`).toString('base64')
  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${authToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: amountPaise,
      currency: 'INR',
      receipt: String(receipt || `DT-${Date.now()}`).slice(0, 40),
      notes,
    }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    return {
      status: response.status,
      body: { error: data.error?.description || 'Failed to create Razorpay order.' },
    }
  }

  return {
    status: 200,
    body: {
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      keyId,
    },
  }
}

export function verifyRazorpaySignature({ keySecret, razorpayOrderId, razorpayPaymentId, razorpaySignature }) {
  if (!keySecret) {
    return { status: 500, body: { error: 'RAZORPAY_KEY_SECRET is not configured in .env.' } }
  }

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return { status: 400, body: { error: 'Missing Razorpay payment verification fields.' } }
  }

  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex')

  const expectedBuf = Buffer.from(expected, 'utf8')
  const actualBuf = Buffer.from(String(razorpaySignature), 'utf8')
  const verified =
    expectedBuf.length === actualBuf.length && crypto.timingSafeEqual(expectedBuf, actualBuf)

  if (!verified) {
    return { status: 400, body: { verified: false, error: 'Invalid payment signature.' } }
  }

  return {
    status: 200,
    body: {
      verified: true,
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
    },
  }
}
