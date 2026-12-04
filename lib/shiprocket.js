function formatShiprocketDate(isoString) {
  const date = isoString ? new Date(isoString) : new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

async function getShiprocketToken({ email, password }) {
  const response = await fetch('https://apiv2.shiprocket.in/v1/external/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok || !data.token) {
    throw new Error(data.message || 'Shiprocket authentication failed.')
  }
  return data.token
}

export async function getShiprocketTracking({ email, password, shipmentId, awbCode }) {
  if (!email || !password) {
    return { ok: false, skipped: true, error: 'Shiprocket credentials are not configured.' }
  }

  if (!shipmentId && !awbCode) {
    return { ok: false, error: 'A Shiprocket shipment ID or AWB code is required.' }
  }

  try {
    const token = await getShiprocketToken({ email, password })
    const identifier = awbCode || shipmentId
    const endpoint = awbCode ? 'awb' : 'shipment'
    const response = await fetch(
      `https://apiv2.shiprocket.in/v1/external/courier/track/${endpoint}/${encodeURIComponent(identifier)}`,
      { headers: { Authorization: `Bearer ${token}` } },
    )
    const data = await response.json().catch(() => ({}))
    if (!response.ok) {
      return {
        ok: false,
        error: data.message || 'Unable to retrieve Shiprocket tracking details.',
      }
    }

    const trackingData = data.tracking_data || {}
    const shipment = Array.isArray(trackingData.shipment_track)
      ? trackingData.shipment_track[0] || {}
      : {}
    const activities = Array.isArray(trackingData.shipment_track_activities)
      ? trackingData.shipment_track_activities
          .filter((activity) => activity && typeof activity === 'object')
          .map((activity) => ({
            date: activity.date || '',
            activity:
              typeof activity.activity === 'string'
                ? activity.activity
                : typeof activity.status === 'string'
                  ? activity.status
                  : '',
            location: typeof activity.location === 'string' ? activity.location : '',
          }))
          .filter((activity) => activity.activity)
          .slice(0, 20)
      : []
    const currentStatus = [
      shipment.current_status,
      trackingData.shipment_status,
      activities[0]?.activity,
    ].find((status) => typeof status === 'string' && status.trim()) || ''

    return {
      ok: true,
      available: Boolean(currentStatus || activities.length),
      message: typeof trackingData.message === 'string' ? trackingData.message : '',
      currentStatus,
      courierName: typeof shipment.courier_name === 'string' ? shipment.courier_name : '',
      estimatedDelivery: shipment.edd || shipment.etd || trackingData.edd || trackingData.etd || '',
      trackUrl: typeof trackingData.track_url === 'string'
        ? trackingData.track_url
        : typeof shipment.track_url === 'string'
          ? shipment.track_url
          : '',
      activities,
    }
  } catch (error) {
    return {
      ok: false,
      error: error?.message || 'Shiprocket tracking request failed.',
    }
  }
}

export async function createShiprocketOrder({ email, password, pickupLocation = 'Primary', order }) {
  if (!email || !password) {
    return { ok: false, skipped: true, error: 'SHIPROCKET_EMAIL or SHIPROCKET_PASSWORD is not configured.' }
  }

  try {
    const token = await getShiprocketToken({ email, password })
    const fullName = String(order?.customer?.name || 'Customer').trim()
    const [firstName, ...restName] = fullName.split(/\s+/)
    const lastName = restName.join(' ') || '.'

    const orderItems = (order?.items || []).map((item, idx) => ({
      name: String(item.name || `Saree ${idx + 1}`).slice(0, 100),
      sku: String(item.id || `SKU-${idx + 1}`).slice(0, 50),
      units: Math.max(1, Number(item.quantity) || 1),
      selling_price: Math.max(1, Number(item.price) || 1),
    }))

    const payload = {
      order_id: String(order.id),
      order_date: formatShiprocketDate(order.createdAt),
      pickup_location: pickupLocation || 'Primary',
      billing_customer_name: firstName,
      billing_last_name: lastName,
      billing_address: String(order?.address?.street || ''),
      billing_city: String(order?.address?.city || ''),
      billing_pincode: String(order?.address?.zip || ''),
      billing_state: String(order?.address?.state || ''),
      billing_country: String(order?.address?.country || 'India'),
      billing_email: String(order?.customer?.email || ''),
      billing_phone: String(order?.customer?.mobile || ''),
      shipping_is_billing: true,
      order_items: orderItems,
      payment_method: 'Prepaid',
      sub_total: Math.max(1, Number(order?.totals?.grandTotal) || 1),
      length: 30,
      breadth: 25,
      height: 5,
      weight: Math.max(0.5, orderItems.reduce((sum, item) => sum + item.units * 0.55, 0)),
    }

    const res = await fetch('https://apiv2.shiprocket.in/v1/external/orders/create/adhoc', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      return { ok: false, error: data.message || 'Shiprocket order creation failed.' }
    }

    return {
      ok: true,
      orderId: data.order_id || null,
      shipmentId: data.shipment_id || null,
    }
  } catch (err) {
    return { ok: false, error: err?.message || 'Shiprocket request failed.' }
  }
}

export async function syncOrderToGoogleSheet({ webhookUrl, order, shiprocket }) {
  if (!webhookUrl) {
    return { ok: false, skipped: true, error: 'GOOGLE_SHEET_WEBHOOK_URL is not configured.' }
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        order,
        shiprocket: shiprocket?.ok
          ? { orderId: shiprocket.orderId, shipmentId: shiprocket.shipmentId }
          : null,
      }),
    })

    const data = await res.json().catch(() => null)
    if (!res.ok || (data && data.ok === false)) {
      return { ok: false, error: data?.error || `Google Sheet webhook returned HTTP ${res.status}` }
    }

    return { ok: true }
  } catch (err) {
    return { ok: false, error: err?.message || 'Google Sheet sync failed.' }
  }
}

export async function fulfillPaidOrder({ env, order }) {
  const shiprocket = await createShiprocketOrder({
    email: env.SHIPROCKET_EMAIL,
    password: env.SHIPROCKET_PASSWORD,
    pickupLocation: env.SHIPROCKET_PICKUP_LOCATION || 'Primary',
    order,
  })

  const googleSheet = await syncOrderToGoogleSheet({
    webhookUrl: env.GOOGLE_SHEET_WEBHOOK_URL,
    order,
    shiprocket,
  })

  return { shiprocket, googleSheet }
}
