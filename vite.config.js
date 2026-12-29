import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { createRazorpayOrder, verifyRazorpaySignature } from './lib/razorpay.js'
import { fulfillPaidOrder } from './lib/shiprocket.js'

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        reject(new Error('Invalid JSON body'))
      }
    })
    req.on('error', reject)
  })
}

function razorpayDevMiddleware(keyId, keySecret) {
  return {
    name: 'razorpay-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/razorpay-order', async (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }
        try {
          const { amount, receipt, notes } = await readJsonBody(req)
          const result = await createRazorpayOrder({
            keyId,
            keySecret,
            amountInRupees: amount,
            receipt,
            notes,
          })
          res.statusCode = result.status
          res.end(JSON.stringify(result.body))
        } catch {
          res.statusCode = 400
          res.end(JSON.stringify({ error: 'Invalid request payload.' }))
        }
      })

      server.middlewares.use('/api/razorpay-verify', async (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }
        try {
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await readJsonBody(req)
          const result = verifyRazorpaySignature({
            keySecret,
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
          })
          res.statusCode = result.status
          res.end(JSON.stringify(result.body))
        } catch {
          res.statusCode = 400
          res.end(JSON.stringify({ error: 'Invalid verification payload.' }))
        }
      })
    },
  }
}

function chatverseDevMiddleware(chatverseKey) {
  return {
    name: 'chatverse-dev-launch',
    configureServer(server) {
      server.middlewares.use('/api/chatverse-launch', async (req, res) => {
        res.setHeader('Content-Type', 'application/json')

        if (req.method !== 'GET') {
          res.statusCode = 405
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        if (!chatverseKey) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'CHATVERSE_KEY is missing in .env.' }))
          return
        }

        const authHeader = req.headers.authorization || ''
        if (!authHeader.startsWith('Bearer ') || !authHeader.slice(7).trim()) {
          res.statusCode = 401
          res.end(JSON.stringify({ error: 'Authentication required.' }))
          return
        }

        try {
          const r = await fetch('https://api.chatverse.io/embed/launch', {
            method: 'POST',
            headers: { Authorization: `Bearer ${chatverseKey}` },
          })
          const body = await r.json().catch(() => ({}))
          if (!r.ok) {
            res.statusCode = r.status
            res.end(JSON.stringify({ error: body.detail?.message || 'ChatVerse launch failed.' }))
            return
          }
          res.statusCode = 200
          res.end(JSON.stringify({ launchPath: body.data?.launch_path }))
        } catch {
          res.statusCode = 502
          res.end(JSON.stringify({ error: 'Unable to reach ChatVerse API.' }))
        }
      })
    },
  }
}

function orderFulfillDevMiddleware(env) {
  return {
    name: 'order-fulfill-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/order-fulfill', async (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }
        try {
          const { order } = await readJsonBody(req)
          if (!order?.id) {
            res.statusCode = 400
            res.end(JSON.stringify({ error: 'Valid order payload is required.' }))
            return
          }
          const result = await fulfillPaidOrder({ env, order })
          res.statusCode = 200
          res.end(JSON.stringify(result))
        } catch {
          res.statusCode = 400
          res.end(JSON.stringify({ error: 'Invalid order fulfillment payload.' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const envDir = 'src'
  const env = loadEnv(mode, envDir, '')

  return {
    envDir,
    server: {
      headers: {
        'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      babel({ presets: [reactCompilerPreset()] }),
      chatverseDevMiddleware(env.CHATVERSE_KEY),
      razorpayDevMiddleware(env.RAZORPAY_KEY_ID, env.RAZORPAY_KEY_SECRET),
      orderFulfillDevMiddleware(env),
    ],
  }
})
