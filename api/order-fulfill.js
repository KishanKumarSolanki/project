import { fulfillPaidOrder } from '../lib/shiprocket.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { order } = req.body || {}
  if (!order?.id) {
    return res.status(400).json({ error: 'Valid order payload is required.' })
  }

  const result = await fulfillPaidOrder({
    env: process.env,
    order,
  })

  return res.status(200).json(result)
}
