import process from 'node:process'
import { getShiprocketTracking } from '../lib/shiprocket.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { shipmentId, awbCode } = req.body || {}
  const shipmentIdentifier =
    typeof shipmentId === 'string' || typeof shipmentId === 'number'
      ? String(shipmentId).trim()
      : ''
  const awbIdentifier =
    typeof awbCode === 'string' || typeof awbCode === 'number' ? String(awbCode).trim() : ''
  const validIdentifier = (value, maxLength) =>
    typeof value === 'string' &&
    value.trim().length > 0 &&
    value.length <= maxLength &&
    /^[a-z\d-]+$/i.test(value)

  if (
    (!validIdentifier(shipmentIdentifier, 40) || !/^\d+$/.test(shipmentIdentifier)) &&
    !validIdentifier(awbIdentifier, 40)
  ) {
    return res.status(400).json({ error: 'A valid Shiprocket shipment ID or AWB code is required.' })
  }

  const result = await getShiprocketTracking({
    email: process.env.SHIPROCKET_EMAIL,
    password: process.env.SHIPROCKET_PASSWORD,
    shipmentId:
      validIdentifier(shipmentIdentifier, 40) && /^\d+$/.test(shipmentIdentifier)
        ? shipmentIdentifier
        : '',
    awbCode: validIdentifier(awbIdentifier, 40) ? awbIdentifier : '',
  })

  if (!result.ok) {
    return res.status(result.skipped ? 503 : 502).json({ error: result.error })
  }

  return res.status(200).json(result)
}
