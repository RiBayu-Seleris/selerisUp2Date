import { useEffect, useState } from 'react'

const COOKIE_DEVICE_ID_KEY = 'lp_facetracker_device'
const COOKIE_SCAN_COUNT_KEY = 'lp_facetracker_count'
export const MAX_SCAN_ATTEMPTS = Infinity
const COOKIE_EXPIRE_DAYS = 30

function getCookie(name: string) {
  const match = document.cookie.split('; ').find((row) => row.startsWith(name + '='))
  return match ? decodeURIComponent(match.split('=')[1]) : null
}

function setCookie(name: string, value: string, days: number) {
  const expires = new Date()
  expires.setDate(expires.getDate() + days)
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`
}

function generateDeviceId() {
  return 'dev_' + crypto.randomUUID()
}

function readStoredDevice() {
  if (typeof document === 'undefined') return { deviceId: '', isBlocked: false }
  const count = parseInt(getCookie(COOKIE_SCAN_COUNT_KEY) || '0', 10)
  return {
    deviceId: getCookie(COOKIE_DEVICE_ID_KEY) || generateDeviceId(),
    isBlocked: count >= MAX_SCAN_ATTEMPTS,
  }
}

export function useScanDevice() {
  const [device] = useState(readStoredDevice)

  useEffect(() => {
    if (getCookie(COOKIE_DEVICE_ID_KEY)) return
    setCookie(COOKIE_DEVICE_ID_KEY, device.deviceId, COOKIE_EXPIRE_DAYS)
  }, [device.deviceId])

  return device
}
