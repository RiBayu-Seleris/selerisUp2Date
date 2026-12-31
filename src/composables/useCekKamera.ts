import { useCallback, useEffect, useRef, useState } from 'react'

const SYARAT_KAMERA: MediaStreamConstraints = {
  video: {
    facingMode: { ideal: 'user' },
    width: { ideal: 640 },
    height: { ideal: 480 },
    frameRate: { ideal: 30, min: 24 },
  },
  audio: false,
}

const AMBANG_HZ = 24
const DURASI_UKUR_MS = 1200
const BATAS_TUNGGU_MS = 8000

const LUMINANSI_WAJAH_MINIMUM = 58
const LUMINANSI_RATA_MINIMUM = 48
const RASIO_GELAP_MAKSIMUM = 0.55
const SELISIH_BACKLIGHT = 52
const RASIO_TERANG_BACKLIGHT = 0.16

interface Luminance {
  tengah: number
  luar: number
  keseluruhan: number
  rasioGelap: number
  rasioTerang: number
}

type Lighting = 'tidak-terbaca' | 'gelap' | 'backlight' | 'cukup'
type CameraProblem = 'laju' | 'gelap' | 'backlight'

export interface CameraCheckResult {
  status: 'siap' | 'bermasalah' | 'galat'
  kode?: string
  pesan?: string
  masalah?: CameraProblem[]
  fpsKamera: number | null
  fpsDiukur: number | null
  fpsEfektif?: number | null
  ambang?: number
  lebar?: number | null
  tinggi?: number | null
  perangkat?: string | null
  cahaya: Lighting
  luminansi?: Luminance | null
  lajuDiperkirakan?: boolean
}

interface CameraCheck {
  controller: AbortController
  stream: MediaStream | null
  video: HTMLVideoElement | null
}

function stopCamera(check: CameraCheck) {
  check.stream?.getTracks().forEach((track) => track.stop())
  check.stream = null
  if (check.video) {
    check.video.pause()
    check.video.srcObject = null
    check.video.remove()
    check.video = null
  }
}

function gambarBerikutnya(video: HTMLVideoElement, timeout: number, signal: AbortSignal): Promise<boolean> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason)
      return
    }
    const hasVideoFrameCallback = 'requestVideoFrameCallback' in video
    const frameId = hasVideoFrameCallback
      ? video.requestVideoFrameCallback(() => finish(true))
      : requestAnimationFrame(() => finish(true))
    const timeoutId = window.setTimeout(() => finish(false), timeout)

    function cleanup() {
      window.clearTimeout(timeoutId)
      if (hasVideoFrameCallback) video.cancelVideoFrameCallback?.(frameId)
      else cancelAnimationFrame(frameId)
      signal.removeEventListener('abort', abort)
    }

    function finish(frameArrived: boolean) {
      cleanup()
      resolve(frameArrived)
    }

    function abort() {
      cleanup()
      reject(signal.reason)
    }

    signal.addEventListener('abort', abort, { once: true })
  })
}

function ukurCahaya(video: HTMLVideoElement): Luminance | null {
  const LEBAR = 160
  const TINGGI = 120
  const kanvas = document.createElement('canvas')
  kanvas.width = LEBAR
  kanvas.height = TINGGI
  const konteks = kanvas.getContext('2d', { willReadFrequently: true })!
  konteks.drawImage(video, 0, 0, LEBAR, TINGGI)
  const piksel = konteks.getImageData(0, 0, LEBAR, TINGGI).data

  const kiri = Math.floor(LEBAR * 0.25)
  const kanan = Math.floor(LEBAR * 0.75)
  const atas = Math.floor(TINGGI * 0.2)
  const bawah = Math.floor(TINGGI * 0.8)

  let jumlahTengah = 0
  let cacahTengah = 0
  let cacahGelap = 0
  let jumlahLuar = 0
  let cacahLuar = 0
  let cacahTerang = 0

  for (let row = 0; row < TINGGI; row += 1) {
    for (let column = 0; column < LEBAR; column += 1) {
      const pixelOffset = (row * LEBAR + column) * 4
      const luminance =
        0.2126 * piksel[pixelOffset] + 0.7152 * piksel[pixelOffset + 1] + 0.0722 * piksel[pixelOffset + 2]
      if (column >= kiri && column < kanan && row >= atas && row < bawah) {
        jumlahTengah += luminance
        cacahTengah += 1
        if (luminance < 42) cacahGelap += 1
      } else {
        jumlahLuar += luminance
        cacahLuar += 1
        if (luminance >= 210) cacahTerang += 1
      }
    }
  }

  if (!cacahTengah || !cacahLuar) return null

  const tengah = jumlahTengah / cacahTengah
  const luar = jumlahLuar / cacahLuar
  const keseluruhan = (jumlahTengah + jumlahLuar) / (cacahTengah + cacahLuar)

  return {
    tengah,
    luar,
    keseluruhan,
    rasioGelap: cacahGelap / cacahTengah,
    rasioTerang: cacahTerang / cacahLuar,
  }
}

function nilaiCahaya(luminance: Luminance | null): Lighting {
  if (!luminance) return 'tidak-terbaca'
  if (
    luminance.tengah < LUMINANSI_WAJAH_MINIMUM ||
    luminance.keseluruhan < LUMINANSI_RATA_MINIMUM ||
    luminance.rasioGelap > RASIO_GELAP_MAKSIMUM
  ) {
    return 'gelap'
  }
  if (
    luminance.luar - luminance.tengah >= SELISIH_BACKLIGHT &&
    luminance.rasioTerang >= RASIO_TERANG_BACKLIGHT &&
    luminance.tengah < 128
  ) {
    return 'backlight'
  }
  return 'cukup'
}

async function ukurKamera(
  video: HTMLVideoElement,
  stream: MediaStream,
  signal: AbortSignal,
): Promise<CameraCheckResult> {
  const setelan = stream.getVideoTracks()[0]?.getSettings() || {}
  await gambarBerikutnya(video, BATAS_TUNGGU_MS, signal)

  const mulai = performance.now()
  let cacah = 0
  while (performance.now() - mulai < DURASI_UKUR_MS) {
    if (!(await gambarBerikutnya(video, BATAS_TUNGGU_MS, signal))) break
    cacah += 1
  }
  const berlalu = performance.now() - mulai
  const fpsDiukur = berlalu > 0 ? (cacah * 1000) / berlalu : null

  const contoh: Luminance[] = []
  for (let index = 0; index < 3; index += 1) {
    const luminance = ukurCahaya(video)
    if (luminance) contoh.push(luminance)
    await gambarBerikutnya(video, 200, signal)
  }
  const cahaya = contoh.length
    ? {
        tengah: contoh.reduce((total, sample) => total + sample.tengah, 0) / contoh.length,
        luar: contoh.reduce((total, sample) => total + sample.luar, 0) / contoh.length,
        keseluruhan: contoh.reduce((total, sample) => total + sample.keseluruhan, 0) / contoh.length,
        rasioGelap: contoh.reduce((total, sample) => total + sample.rasioGelap, 0) / contoh.length,
        rasioTerang: contoh.reduce((total, sample) => total + sample.rasioTerang, 0) / contoh.length,
      }
    : null

  const fpsKamera = typeof setelan.frameRate === 'number' ? setelan.frameRate : null
  const kandidat = [fpsKamera, fpsDiukur].filter(
    (rate): rate is number => typeof rate === 'number' && Number.isFinite(rate) && rate > 0,
  )
  const fpsEfektif = kandidat.length ? Math.min(...kandidat) : null
  const nilaiCahayanya = nilaiCahaya(cahaya)

  const masalah: CameraProblem[] = []
  if (fpsEfektif !== null && fpsEfektif < AMBANG_HZ) masalah.push('laju')
  if (nilaiCahayanya === 'gelap') masalah.push('gelap')
  if (nilaiCahayanya === 'backlight') masalah.push('backlight')

  return {
    status: masalah.length ? 'bermasalah' : 'siap',
    masalah,
    fpsKamera,
    fpsDiukur,
    fpsEfektif,
    ambang: AMBANG_HZ,
    lebar: setelan.width ?? null,
    tinggi: setelan.height ?? null,
    perangkat: stream.getVideoTracks()[0]?.label || null,
    cahaya: nilaiCahayanya,
    luminansi: cahaya,
    lajuDiperkirakan: !('requestVideoFrameCallback' in video),
  }
}

export function useCekKamera() {
  const [memeriksa, setMemeriksa] = useState(false)
  const [hasil, setHasil] = useState<CameraCheckResult | null>(null)
  const activeCheck = useRef<CameraCheck | null>(null)
  const lastResult = useRef<CameraCheckResult | null>(null)

  useEffect(() => {
    return () => {
      const check = activeCheck.current
      if (!check) return
      activeCheck.current = null
      check.controller.abort()
      stopCamera(check)
    }
  }, [])

  const periksa = useCallback(async (): Promise<CameraCheckResult | null> => {
    if (typeof window === 'undefined') return null
    if (activeCheck.current) return lastResult.current

    const check: CameraCheck = { controller: new AbortController(), stream: null, video: null }
    const { signal } = check.controller
    activeCheck.current = check
    setMemeriksa(true)
    setHasil(null)
    lastResult.current = null

    function complete(result: CameraCheckResult) {
      if (signal.aborted) return null
      lastResult.current = result
      setHasil(result)
      return result
    }

    try {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
        return complete({
          status: 'galat',
          kode: 'SECURE_CONTEXT_REQUIRED',
          fpsKamera: null,
          fpsDiukur: null,
          cahaya: 'tidak-terbaca',
        })
      }

      const stream = await navigator.mediaDevices.getUserMedia(SYARAT_KAMERA)
      check.stream = stream
      if (signal.aborted) return null

      const video = document.createElement('video')
      check.video = video
      video.autoplay = true
      video.muted = true
      video.playsInline = true
      video.setAttribute('playsinline', '')
      video.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none'
      video.srcObject = stream
      document.body.append(video)
      await video.play()
      return complete(await ukurKamera(video, stream, signal))
    } catch (error) {
      const failure = error as { name?: string; message?: string } | null
      const terlaluLambat = failure?.name === 'OverconstrainedError'

      return complete({
        status: terlaluLambat ? 'bermasalah' : 'galat',
        kode: failure?.name || 'CEK_KAMERA_GAGAL',
        pesan: failure?.message || String(error),
        fpsKamera: null,
        fpsDiukur: null,
        fpsEfektif: null,
        ambang: AMBANG_HZ,
        cahaya: 'tidak-terbaca',
        masalah: terlaluLambat ? ['laju'] : [],
      })
    } finally {
      stopCamera(check)
      if (activeCheck.current === check) {
        activeCheck.current = null
        setMemeriksa(false)
      }
    }
  }, [])

  return { memeriksa, hasil, periksa }
}
