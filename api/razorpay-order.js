import { createRazorpayOrder } from '../lib/razorpay.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { amount, receipt, notes } = req.body || {}
    const result = await createRazorpayOrder({
      keyId: process.env.RAZORPAY_KEY_ID,
      keySecret: process.env.RAZORPAY_KEY_SECRET,
      amountInRupees: amount,
      receipt,
      notes,
    })
    return res.status(result.status).json(result.body)
  } catch {
    return res.status(502).json({ error: 'Unable to reach Razorpay API.' })
  }
}
