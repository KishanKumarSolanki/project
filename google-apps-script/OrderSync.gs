const SPREADSHEET_ID = '1duM7TlLb-PErlLGTJo5_4IY2jO4onW_0lc-ytgNYGf4'
const SHEET_NAME = 'Orders'

const HEADERS = [
  'Order ID',
  'Order Date',
  'Customer Name',
  'Email',
  'Mobile',
  'Street Address',
  'City',
  'State',
  'Pincode',
  'Country',
  'Items',
  'Total Qty',
  'Subtotal (INR)',
  'Discount (INR)',
  'Shipping (INR)',
  'Grand Total (INR)',
  'Payment Method',
  'Payment Status',
  'Razorpay Payment ID',
  'Razorpay Order ID',
  'Shiprocket Order ID',
  'Shiprocket Shipment ID',
  'Delivery Method',
]

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}')
    const order = payload.order || {}
    const shiprocket = payload.shiprocket || {}

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
    let sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0]

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS)
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
      sheet.setFrozenRows(1)
    }

    const items = Array.isArray(order.items) ? order.items : []
    const itemsSummary = items
      .map((item) => `${item.name} (${item.variant || 'Classic'})${item.isPreorder ? ' [PREORDER 15D]' : ''} x${item.quantity}`)
      .join(', ')
    const totalQty = items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0)

    sheet.appendRow([
      order.id || '',
      order.createdAt || new Date().toISOString(),
      order.customer?.name || '',
      order.customer?.email || '',
      order.customer?.mobile || '',
      order.address?.street || '',
      order.address?.city || '',
      order.address?.state || '',
      order.address?.zip || '',
      order.address?.country || 'India',
      itemsSummary,
      totalQty,
      order.totals?.subtotal ?? '',
      order.totals?.discount ?? 0,
      order.totals?.shipping ?? 0,
      order.totals?.grandTotal ?? '',
      order.paymentMethod || '',
      order.paymentStatus || '',
      order.paymentDetails?.razorpayPaymentId || '',
      order.paymentDetails?.razorpayOrderId || '',
      shiprocket.orderId || '',
      shiprocket.shipmentId || '',
      order.deliveryMethod || '',
    ])

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, orderId: order.id })
    ).setMimeType(ContentService.MimeType.JSON)
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON)
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, message: 'Dori Taaga Order Sync Webhook is active.' })
  ).setMimeType(ContentService.MimeType.JSON)
}
