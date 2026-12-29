import { verifyRazorpayPayment } from '../lib/razorpay.js'
import process from 'node:process'

export default async function handler(req, res, env = process.env) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {}
  const result = await verifyRazorpayPayment({
    keyId: env.RAZORPAY_KEY_ID,
    keySecret: env.RAZORPAY_KEY_SECRET,
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
  })
  return res.status(result.status).json(result.body)
}
