import { verifyRazorpaySignature } from '../lib/razorpay.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {}
  const result = verifyRazorpaySignature({
    keySecret: process.env.RAZORPAY_KEY_SECRET,
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
  })
  return res.status(result.status).json(result.body)
}
