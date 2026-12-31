import { useRef, useState } from 'react'
import type {
  Language,
  ProcessingTelemetry,
  ScanResult,
  ScannerCapabilities,
  ScannerErrorEvent,
  ScannerEventMap,
  ScannerState,
} from '@seleris/rppg-vue'
import type { SelerisScannerHandle } from '@/components/FaceScan/SelerisScanner'
import { useCekKamera } from '@/composables/useCekKamera'
import type { CameraCheckResult } from '@/composables/useCekKamera'
import { useI18n } from '@/i18n'
import { buildScannerReport, getErrorHelp, teksSDK } from './scannerReport'
import { appendSqi } from './sqiWaveMath'
import { useScannerDiagnostics } from './useScannerDiagnostics'

const CADENCE_MINIMUM_HZ = 24
const CAMERA_RELEASE_DELAY_MS = 250
const FINISHED_STAGES = ['cancelled', 'failed', 'completedInsufficient']

interface LegacyCapabilities extends Partial<ScannerCapabilities> {
  preflightAnalyzerMinimumRateHz?: number
}

interface ScannerCallbacks {
  onResult?: (result: ScanResult) => void
  onMulai?: () => void
}

function readDebugFlag() {
  try {
    return new URLSearchParams(window.location.search).has('debug')
  } catch {
    return false
  }
}

async function hasCameraPermission() {
  try {
    const permission = await navigator.permissions?.query({ name: 'camera' as PermissionName })
    return permission?.state === 'granted'
  } catch {
    return false
  }
}

const isCameraTooSlow = (check: CameraCheckResult | null) => check?.masalah?.includes('laju') === true

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export function useSdkScanner({ onResult, onMulai }: ScannerCallbacks) {
  const { t, locale } = useI18n()
  const scannerRef = useRef<SelerisScannerHandle>(null)
  const isRunningRef = useRef(false)
  const cameraCheckedRef = useRef(false)
  const [debug] = useState(readDebugFlag)
  const [isReady, setIsReady] = useState(false)
  const [hasCamera, setHasCamera] = useState(true)
  const [runtimeVersion, setRuntimeVersion] = useState<string | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null)
  const [quality, setQuality] = useState<number | null>(null)
  const [guidance, setGuidance] = useState('')
  const [stageTrace, setStageTrace] = useState('')
  const [faceStatus, setFaceStatus] = useState('')
  const [lightingMessage, setLightingMessage] = useState('')
  const [lightingStatus, setLightingStatus] = useState('')
  const [accessory, setAccessory] = useState<string | null>(null)
  const [scanError, setScanError] = useState<ScannerErrorEvent | null>(null)
  const [liveHeartRate, setLiveHeartRate] = useState<number | null>(null)
  const [sqiHistory, setSqiHistory] = useState<number[]>([])
  const [rateThreshold, setRateThreshold] = useState(CADENCE_MINIMUM_HZ)
  const [ignoreWarning, setIgnoreWarning] = useState(false)
  const [analyzerRate, setAnalyzerRate] = useState<number | null>(null)
  const [acceptedRate, setAcceptedRate] = useState<number | null>(null)
  const [cameraRate, setCameraRate] = useState<number | null>(null)
  const [processing, setProcessing] = useState<ProcessingTelemetry | null>(null)
  const [isolated, setIsolated] = useState<boolean | null>(null)
  const [accessoryMode, setAccessoryMode] = useState<string | null>(null)
  const { memeriksa: isCheckingCamera, hasil: cameraCheck, periksa } = useCekKamera()
  const diagnostics = useScannerDiagnostics()
  const language: Language = locale === 'en' ? 'en' : 'id'

  const cameraTooSlow = isCameraTooSlow(cameraCheck)
  const isBlocked = cameraTooSlow && !ignoreWarning
  const hasLightingProblem = cameraCheck?.cahaya === 'gelap' || cameraCheck?.cahaya === 'backlight'
  const hasCameraProblem = cameraCheck?.status === 'galat' || cameraTooSlow || hasLightingProblem
  const sdkText = (value: unknown) => teksSDK(value, locale)

  const setRunning = (running: boolean) => {
    if (running && !isRunningRef.current) setSqiHistory([])
    isRunningRef.current = running
    setIsRunning(running)
  }

  const stopScanActivity = () => {
    setRunning(false)
    setLiveHeartRate(null)
    diagnostics.stopPageMeter()
  }

  const handleReady = (capabilities: LegacyCapabilities) => {
    setIsReady(true)
    setHasCamera(capabilities?.camera !== false)
    setRuntimeVersion(capabilities?.sdkVersion || null)
    const sdkThreshold = capabilities?.minimumAnalyzerRateHz ?? capabilities?.preflightAnalyzerMinimumRateHz
    if (typeof sdkThreshold === 'number' && sdkThreshold > 0) setRateThreshold(sdkThreshold)
    setIsolated(typeof capabilities?.crossOriginIsolated === 'boolean' ? capabilities.crossOriginIsolated : null)
    setAccessoryMode(capabilities?.accessoryInference || null)
    if (cameraCheckedRef.current) return
    void hasCameraPermission().then((granted) => {
      if (!granted || cameraCheckedRef.current) return
      cameraCheckedRef.current = true
      void periksa()
    })
  }

  const handleState = (state: ScannerState) => {
    setGuidance(sdkText(state?.guidance))
    setFaceStatus(state?.faceStatus || '')
    setLightingStatus(state?.lighting?.status || '')
    setLightingMessage(sdkText(state?.lighting?.message))
    setAccessory(state?.accessory || null)
    const motion = state?.motion
    diagnostics.recordMotion(motion)
    const motionTrace = motion?.active ? `moving:${motion.reason || '?'}` : motion?.detectorState
    setStageTrace(
      [state?.stage, state?.guidanceCode, state?.faceStatus, state?.lighting?.status, state?.accessory, motionTrace]
        .filter(Boolean)
        .join(' · '),
    )
    if (FINISHED_STAGES.includes(state?.stage ?? '')) stopScanActivity()
  }

  const handleProgress = (payload: ScannerEventMap['progress']) => {
    setProgress(payload?.value ?? 0)
    setRemainingSeconds(payload?.remainingSeconds ?? null)
  }

  const handleQuality = (payload: ScannerEventMap['quality']) => {
    const score = payload?.score
    setQuality(score ?? null)
    if (isRunningRef.current && typeof score === 'number' && Number.isFinite(score)) {
      setSqiHistory((history) => appendSqi(history, score))
    }
    const analyzer = payload?.analyzerRateHz ?? null
    const accepted = payload?.acceptedRateHz ?? null
    setAnalyzerRate(analyzer)
    setAcceptedRate(accepted)
    setCameraRate(payload?.cameraRateHz ?? null)
    setProcessing(payload?.processing ?? null)
    diagnostics.recordRates(analyzer, accepted)
  }

  const handleLiveVitals = (payload: ScannerEventMap['liveVitals']) => {
    if (typeof payload?.heartRate === 'number') setLiveHeartRate(payload.heartRate)
  }

  const handleResult = (result: ScanResult) => {
    stopScanActivity()
    onResult?.(result)
  }

  const handleError = (error: ScannerErrorEvent) => {
    stopScanActivity()
    setScanError(error)
  }

  const resetForScan = () => {
    onMulai?.()
    setScanError(null)
    setProgress(0)
    setRemainingSeconds(null)
  }

  const start = async () => {
    resetForScan()
    let latestCheck = cameraCheck
    if (!cameraCheckedRef.current) {
      cameraCheckedRef.current = true
      latestCheck = await periksa()
      await wait(CAMERA_RELEASE_DELAY_MS)
    }
    if (isCameraTooSlow(latestCheck) && !ignoreWarning) return
    diagnostics.startRecording()
    setRunning(true)
    try {
      await scannerRef.current?.start()
    } catch (error) {
      const failure = error as { code?: string; message?: string } | null
      setRunning(false)
      handleError({ code: failure?.code || 'SDK_ERROR', message: failure?.message || String(error) })
    }
  }

  const cancel = async () => {
    try {
      await scannerRef.current?.cancel()
    } finally {
      setRunning(false)
      setLiveHeartRate(null)
      setProgress(0)
      setRemainingSeconds(null)
      diagnostics.stopPageMeter()
    }
  }

  const retryScan = async () => {
    resetForScan()
    diagnostics.startRecording()
    setRunning(true)
    try {
      await scannerRef.current?.retry()
    } catch {
      await start()
    }
  }

  const recheckCamera = () => {
    setIgnoreWarning(false)
    void periksa()
  }

  const report = debug
    ? buildScannerReport({
        samples: diagnostics.reportSamples(),
        versiRuntime: runtimeVersion,
        labelKamera: diagnostics.cameraLabel,
        cekKamera: cameraCheck,
        bahasa: language,
        terisolasi: isolated,
        modeAksesori: accessoryMode,
        lajuKamera: cameraRate,
        ambangHz: rateThreshold,
        waktuProses: processing,
        fpsHalaman: diagnostics.pageFps,
        kualitas: quality,
        tahap: stageTrace,
        statusWajah: faceStatus,
        statusCahaya: lightingStatus,
        aksesori: accessory,
        galat: scanError,
        versiAlgoritmaGerak: diagnostics.motionAlgorithm,
        riwayatGerak: diagnostics.motionHistory,
      })
    : ''

  return {
    scannerRef,
    debug,
    language,
    isReady,
    hasCamera,
    isRunning,
    progressPercent: Math.round(progress * 100),
    remainingSeconds,
    quality,
    guidance,
    stageTrace,
    lightingMessage,
    lightingStatus,
    accessory,
    scanError,
    errorHelp: getErrorHelp(scanError, rateThreshold, t),
    liveHeartRate,
    sqiHistory,
    rateThreshold,
    isCheckingCamera,
    cameraCheck,
    cameraTooSlow,
    isBlocked,
    hasCameraProblem,
    analyzerRate,
    acceptedRate,
    cameraRate,
    isolated,
    report,
    rateSamples: diagnostics.rateSamples,
    pageFps: diagnostics.pageFps,
    sdkText,
    scannerEvents: {
      onReady: handleReady,
      onState: handleState,
      onProgress: handleProgress,
      onQuality: handleQuality,
      onLiveVitals: handleLiveVitals,
      onResult: handleResult,
      onError: handleError,
    },
    start,
    cancel,
    retryScan,
    recheckCamera,
    ignoreCameraWarning: () => setIgnoreWarning(true),
  }
}
