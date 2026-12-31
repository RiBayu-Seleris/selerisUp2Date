import { useEffect, useRef, useState } from 'react'
import type { MotionTelemetry } from '@seleris/rppg-vue'
import type { RateSample } from '@/components/FaceScan/SdkFpsMonitor'

const MOTION_HISTORY_LIMIT = 5
const RATE_HISTORY_LIMIT = 1200
const ONE_SECOND_MS = 1000
const HIDDEN_CAMERA_LABEL = '(nama disembunyikan sampai izin diberikan)'

export function useScannerDiagnostics() {
  const [rateSamples, setRateSamples] = useState<RateSample[]>([])
  const [motionHistory, setMotionHistory] = useState<MotionTelemetry[]>([])
  const [motionAlgorithm, setMotionAlgorithm] = useState<string | null>(null)
  const [pageFps, setPageFps] = useState<number | null>(null)
  const [cameraLabel, setCameraLabel] = useState('')
  const rateBufferRef = useRef<RateSample[]>([])
  const recordingStartedAtRef = useRef(0)
  const frameIdRef = useRef(0)

  useEffect(
    () => () => {
      if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current)
      frameIdRef.current = 0
    },
    [],
  )

  const stopPageMeter = () => {
    if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current)
    frameIdRef.current = 0
    setRateSamples(rateBufferRef.current.slice())
  }

  const startPageMeter = () => {
    stopPageMeter()
    let frameCount = 0
    let lastTick = performance.now()
    const step = (time: number) => {
      frameCount += 1
      const elapsed = time - lastTick
      if (elapsed >= ONE_SECOND_MS) {
        setPageFps((frameCount * ONE_SECOND_MS) / elapsed)
        frameCount = 0
        lastTick = time
      }
      frameIdRef.current = requestAnimationFrame(step)
    }
    frameIdRef.current = requestAnimationFrame(step)
  }

  const readCameraLabel = async () => {
    try {
      const devices = await navigator.mediaDevices?.enumerateDevices()
      if (!devices) return
      setCameraLabel(
        devices
          .filter((device) => device.kind === 'videoinput')
          .map((device) => device.label || HIDDEN_CAMERA_LABEL)
          .join(' | '),
      )
    } catch {
      return
    }
  }

  const startRecording = () => {
    rateBufferRef.current = []
    setRateSamples([])
    setMotionHistory([])
    recordingStartedAtRef.current = Date.now()
    setPageFps(null)
    startPageMeter()
    void readCameraLabel()
  }

  const recordRates = (analyzer: number | null, accepted: number | null) => {
    if (!recordingStartedAtRef.current) return
    if (typeof analyzer !== 'number' && typeof accepted !== 'number') return
    const buffer = rateBufferRef.current
    buffer.push({
      detik: (Date.now() - recordingStartedAtRef.current) / ONE_SECOND_MS,
      analyzer: typeof analyzer === 'number' ? analyzer : null,
      accepted: typeof accepted === 'number' ? accepted : null,
    })
    if (buffer.length > RATE_HISTORY_LIMIT) buffer.shift()
  }

  const recordMotion = (motion: MotionTelemetry | null | undefined) => {
    if (!motion || motion.detectorState === 'warming_up') return
    setMotionAlgorithm(motion.algorithmVersion || null)
    setMotionHistory((current) => [...current, motion].slice(-MOTION_HISTORY_LIMIT))
  }

  const reportSamples = () => (rateSamples.length ? rateBufferRef.current : [])

  return {
    rateSamples,
    motionHistory,
    motionAlgorithm,
    pageFps,
    cameraLabel,
    reportSamples,
    startRecording,
    stopPageMeter,
    recordRates,
    recordMotion,
  }
}
