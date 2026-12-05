import { useCallback, useEffect, useState } from 'react'
import { Check, ExternalLink, LoaderCircle, Package, RefreshCw, Truck } from 'lucide-react'

const MILESTONES = ['Order confirmed', 'Picked up', 'In transit', 'Out for delivery', 'Delivered']
const TRUCK_POSITIONS = [9.5, 29.75, 50, 70.25, 90.5]
const PROGRESS_WIDTHS = [0, 20.25, 40.5, 60.75, 81]
const REFRESH_INTERVAL = 90_000

function getProgressIndex(status = '') {
  const normalized = status.toLowerCase().replace(/[_-]/g, ' ')
  if (normalized.includes('out for delivery')) return 3
  if (normalized.includes('delivered')) return 4
  if (
    normalized.includes('transit') ||
    normalized.includes('hub') ||
    normalized.includes('destination') ||
    normalized.includes('on the way')
  ) {
    return 2
  }
  if (
    normalized.includes('picked up') ||
    normalized.includes('pickup done') ||
    normalized.includes('pickup complete') ||
    normalized.includes('shipped')
  ) {
    return 1
  }
  return 0
}

function formatScanDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function ShipmentTracker({ shipmentId, awbCode }) {
  const [tracking, setTracking] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(Boolean(shipmentId || awbCode))
  const [lastChecked, setLastChecked] = useState(null)

  const refreshTracking = useCallback(async () => {
    if (!shipmentId && !awbCode) return

    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/order-tracking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shipmentId, awbCode }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.error || 'Could not load tracking updates.')
      }
      setTracking(data)
      setLastChecked(new Date())
    } catch (requestError) {
      setError(requestError?.message || 'Could not load tracking updates.')
    } finally {
      setLoading(false)
    }
  }, [shipmentId, awbCode])

  useEffect(() => {
    if (!shipmentId && !awbCode) return undefined

    const initialRequest = window.setTimeout(refreshTracking, 0)
    const intervalId = window.setInterval(refreshTracking, REFRESH_INTERVAL)
    return () => {
      window.clearTimeout(initialRequest)
      window.clearInterval(intervalId)
    }
  }, [refreshTracking, shipmentId, awbCode])

  const hasLiveTracking = Boolean(tracking?.available)
  const progressIndex = getProgressIndex(tracking?.currentStatus)
  const truckPosition = TRUCK_POSITIONS[progressIndex]
  const progressWidth = PROGRESS_WIDTHS[progressIndex]
  const statusIsExceptional = /cancel|return to origin|\brto\b|undelivered/i.test(
    tracking?.currentStatus || '',
  )

  return (
    <div className="mt-3 rounded-lg border border-[#e6d5b2] bg-[#fbf6ea] p-3 text-[11px] leading-relaxed text-[#493b32] sm:rounded-xl sm:p-4 sm:text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-[#247b5c]">
            {hasLiveTracking ? 'Live shipment tracking' : 'Order status · Preparing for dispatch'}
          </p>
          {hasLiveTracking ? (
            <p className="mt-1 text-[#493b32]">
              {tracking.currentStatus}
              {tracking.courierName ? ` · ${tracking.courierName}` : ''}
            </p>
          ) : (
            <p className="mt-0.5 text-[#71645b]">
              Order placed. We’re packing your order; live tracking starts after Shiprocket records its first courier scan.
            </p>
          )}
        </div>
        {(shipmentId || awbCode) && (
          <button
            type="button"
            onClick={refreshTracking}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9c8a5] px-2.5 py-1.5 font-semibold text-[#5b4b3b] transition hover:bg-white disabled:cursor-wait disabled:opacity-60"
            aria-label="Refresh shipment tracking"
          >
            {loading ? <LoaderCircle size={14} className="animate-spin" /> : <RefreshCw size={14} />}
            Refresh
          </button>
        )}
      </div>

      {error && (
        <p role="status" className="mt-2 text-[#9a3e32]">
          Couldn’t check for a new courier scan. {error}
        </p>
      )}

      {!hasLiveTracking ? (
        <div className="relative mt-5 px-1 pb-1">
          <div className="absolute left-[25%] right-[25%] top-[11px] h-1 rounded-full bg-[#e2d9c5]" />
          <div className="absolute left-[25%] top-[11px] h-1 w-[25%] rounded-full bg-[#247b5c]" />
          <div className="relative flex justify-between">
            <div className="flex w-1/2 flex-col items-center text-center">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#247b5c] bg-[#247b5c] text-white sm:h-6 sm:w-6">
                <Check size={13} strokeWidth={3} />
              </span>
              <span className="mt-1.5 text-[9px] font-semibold leading-tight text-[#247b5c] sm:text-[10px]">
                Order placed
              </span>
            </div>
            <div className="flex w-1/2 flex-col items-center text-center">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#247b5c] bg-white text-[#247b5c] sm:h-6 sm:w-6">
                <Package size={13} />
              </span>
              <span className="mt-1.5 text-[9px] font-semibold leading-tight text-[#247b5c] sm:text-[10px]">
                Packing in progress
              </span>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="relative mt-5 px-1 pb-1">
            <div className="absolute left-2 right-2 top-[11px] h-1 rounded-full bg-[#e2d9c5]" />
            <div
              className="absolute top-[11px] h-1 rounded-full bg-[#247b5c] transition-[width] duration-700 ease-out"
              style={{ left: '9.5%', width: `${progressWidth}%` }}
            />
            <div
              className="absolute -top-3 z-10 -translate-x-1/2 text-[#247b5c] transition-[left] duration-700 ease-out"
              style={{ left: `${truckPosition}%` }}
              aria-hidden="true"
            >
              <Truck size={23} />
            </div>
            <div className="relative flex justify-between">
              {MILESTONES.map((milestone, index) => {
                const complete = index <= progressIndex
                return (
                  <div key={milestone} className="flex w-[19%] flex-col items-center text-center">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 sm:h-6 sm:w-6 ${
                        complete
                          ? 'border-[#247b5c] bg-[#247b5c] text-white'
                          : 'border-[#c9beaa] bg-[#fbf6ea] text-transparent'
                      }`}
                    >
                      {complete && <Check size={11} strokeWidth={3} />}
                    </span>
                    <span
                      className={`mt-1.5 text-[8px] leading-tight sm:mt-2 sm:text-[10px] ${
                        complete ? 'font-semibold text-[#247b5c]' : 'text-[#817970]'
                      }`}
                    >
                      {milestone}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {statusIsExceptional && (
            <p className="mt-3 rounded-lg bg-white/70 px-3 py-2 font-semibold text-[#9a3e32]">
              Please contact support about this shipment status.
            </p>
          )}

          {tracking.estimatedDelivery && (
            <p className="mt-3 text-[#71645b]">
              Estimated delivery: <strong className="text-[#2c1e19]">{tracking.estimatedDelivery}</strong>
            </p>
          )}

          {tracking.activities?.length > 0 && (
            <details className="mt-3 border-t border-[#e6d5b2] pt-3">
              <summary className="cursor-pointer font-semibold text-[#5b4b3b]">
                Shipment updates ({tracking.activities.length})
              </summary>
              <ol className="mt-3 space-y-3">
                {tracking.activities.map((activity, index) => (
                  <li key={`${activity.date}-${activity.activity}-${index}`} className="border-l-2 border-[#c7ddcf] pl-3">
                    <p className="font-medium text-[#2c1e19]">{activity.activity}</p>
                    <p className="mt-0.5 text-[#71645b]">
                      {[activity.location, activity.date && formatScanDate(activity.date)]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </li>
                ))}
              </ol>
            </details>
          )}

          {tracking.trackUrl && (
            <a
              href={tracking.trackUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 font-semibold text-[#247b5c] underline"
            >
              Open Shiprocket tracking
              <ExternalLink size={13} />
            </a>
          )}
        </>
      )}

      {lastChecked && (
        <p className="mt-3 text-[10px] text-[#817970]">
          Last checked {lastChecked.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}
        </p>
      )}
    </div>
  )
}

export default ShipmentTracker
