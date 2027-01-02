import { randomUUID } from 'node:crypto'
import process from 'node:process'
import { createRazorpayOrder } from '../lib/razorpay.js'
import {
  CheckoutValidationError,
  fetchStorefrontProducts,
  hashCheckoutOrder,
  normalizeCheckoutOrder,
} from '../lib/checkout.js'
import { firebaseApiKey, firebaseProjectId } from '../lib/firebase-config.js'

export default async function handler(req, res, env = process.env) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { order: submittedOrder } = req.body || {}
    if (!submittedOrder || typeof submittedOrder !== 'object' || Array.isArray(submittedOrder)) {
      return res.status(400).json({ error: 'A valid checkout order is required.' })
    }
    if (!Array.isArray(submittedOrder.items) || submittedOrder.items.length < 1 || submittedOrder.items.length > 20) {
      return res.status(400).json({ error: 'An order must contain between 1 and 20 items.' })
    }

    const productIds = [
      ...new Set(
        Array.isArray(submittedOrder.items)
          ? submittedOrder.items.map((item) => item?.id).filter((id) => typeof id === 'string')
          : [],
      ),
    ]
    const products = await fetchStorefrontProducts(productIds, {
      apiKey: env.FIREBASE_API_KEY || firebaseApiKey,
      projectId: env.FIREBASE_PROJECT_ID || firebaseProjectId,
    })
    const order = normalizeCheckoutOrder(
      {
        ...submittedOrder,
        id: `DT-${randomUUID()}`,
        createdAt: new Date().toISOString(),
      },
      products,
    )
    const orderHash = hashCheckoutOrder(order)
    const result = await createRazorpayOrder({
      keyId: env.RAZORPAY_KEY_ID,
      keySecret: env.RAZORPAY_KEY_SECRET,
      amountInRupees: order.totals.grandTotal,
      receipt: order.id,
      orderHash,
    })
    return res.status(result.status).json({
      ...result.body,
      ...(result.status === 200 ? { order, orderHash } : {}),
    })
  } catch (error) {
    if (error instanceof CheckoutValidationError) {
      return res.status(error.statusCode).json({ error: error.message })
    }
    return res.status(502).json({ error: 'Unable to reach Razorpay API.' })
  }
}
