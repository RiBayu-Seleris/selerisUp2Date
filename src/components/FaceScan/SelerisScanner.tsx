import { useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react'
import type { ComponentPropsWithRef, Ref } from 'react'
import { createScanner } from '@seleris/rppg-vue'
import type {
  Language,
  ScannerErrorEvent,
  ScannerEventMap,
  ScannerOptions,
  SelerisScannerClient,
} from '@seleris/rppg-vue'
import { classNames } from '@/utils/classNames'

type CameraFacing = NonNullable<ScannerOptions['cameraFacing']>
type ScannerCallbacks = {
  [Event in keyof ScannerEventMap as `on${Capitalize<Event>}`]?: (payload: ScannerEventMap[Event]) => void
}

export interface SelerisScannerHandle {
  start: () => Promise<void> | undefined
  retry: () => Promise<void> | undefined
  cancel: () => Promise<void> | undefined
  exportHeatmap: (options?: { composite?: boolean }) => Promise<Blob> | undefined
  setHeatmapEnabled: (enabled: boolean) => Promise<unknown> | undefined
  setCameraFacing: (facing: CameraFacing) => Promise<unknown> | undefined
  dispose: () => Promise<void> | undefined
}

export interface SelerisScannerProps
  extends Omit<ComponentPropsWithRef<'div'>, 'onError' | 'onProgress' | 'ref'>, ScannerCallbacks {
  assetBaseUrl: ScannerOptions['assetBaseUrl']
  profile: ScannerOptions['profile']
  requestId?: string
  language?: Language
  cameraFacing?: CameraFacing
  heatmapEnabled?: boolean
  captureStillFrame?: boolean
  ref?: Ref<SelerisScannerHandle>
}

function reportError(error: unknown, onError: ScannerCallbacks['onError']) {
  const failure = error as ScannerErrorEvent
  onError?.({ code: failure.code || 'SDK_ERROR', message: failure.message, details: failure.details })
}

export default function SelerisScanner(props: SelerisScannerProps) {
  const {
    assetBaseUrl,
    profile,
    requestId,
    language = 'id',
    cameraFacing = 'front',
    heatmapEnabled = true,
    captureStillFrame = false,
    onReady,
    onState,
    onProgress,
    onQuality,
    onLiveVitals,
    onResult,
    onError,
    onHeatmapStatus,
    onStillFrameReady,
    onStillFrameFailed,
    ref,
    className,
    style,
    ...attributes
  } = props
  const host = useRef<HTMLDivElement>(null)
  const client = useRef<SelerisScannerClient | null>(null)
  const initialOptions = useRef({
    assetBaseUrl,
    profile,
    requestId,
    language,
    cameraFacing,
    heatmapEnabled,
    captureStillFrame,
  })
  const previousCameraFacing = useRef(cameraFacing)
  const previousHeatmapEnabled = useRef(heatmapEnabled)
  const callbacks = useRef<ScannerCallbacks>({})

  useLayoutEffect(() => {
    callbacks.current = {
      onReady,
      onState,
      onProgress,
      onQuality,
      onLiveVitals,
      onResult,
      onError,
      onHeatmapStatus,
      onStillFrameReady,
      onStillFrameFailed,
    }
  }, [
    onReady,
    onState,
    onProgress,
    onQuality,
    onLiveVitals,
    onResult,
    onError,
    onHeatmapStatus,
    onStillFrameReady,
    onStillFrameFailed,
  ])

  useImperativeHandle(
    ref,
    () => ({
      start: () => client.current?.start(),
      retry: () => client.current?.retry(),
      cancel: () => client.current?.cancel(),
      exportHeatmap: (options) => client.current?.exportHeatmap(options),
      setHeatmapEnabled: (enabled) => client.current?.setHeatmapEnabled(enabled),
      setCameraFacing: (facing) => client.current?.setCameraFacing(facing),
      dispose: () => client.current?.dispose(),
    }),
    [],
  )

  useEffect(() => {
    if (!host.current) return
    let scanner: SelerisScannerClient
    try {
      scanner = createScanner(host.current, initialOptions.current)
    } catch (error) {
      reportError(error, callbacks.current.onError)
      return
    }

    client.current = scanner
    const unsubscribe = [
      scanner.on('ready', (payload) => callbacks.current.onReady?.(payload)),
      scanner.on('state', (payload) => callbacks.current.onState?.(payload)),
      scanner.on('progress', (payload) => callbacks.current.onProgress?.(payload)),
      scanner.on('quality', (payload) => callbacks.current.onQuality?.(payload)),
      scanner.on('liveVitals', (payload) => callbacks.current.onLiveVitals?.(payload)),
      scanner.on('result', (payload) => callbacks.current.onResult?.(payload)),
      scanner.on('error', (payload) => callbacks.current.onError?.(payload)),
      scanner.on('heatmapStatus', (payload) => callbacks.current.onHeatmapStatus?.(payload)),
      scanner.on('stillFrameReady', (payload) => callbacks.current.onStillFrameReady?.(payload)),
      scanner.on('stillFrameFailed', (payload) => callbacks.current.onStillFrameFailed?.(payload)),
    ]
    void scanner.initialize().catch((error: unknown) => {
      if (client.current === scanner) reportError(error, callbacks.current.onError)
    })

    return () => {
      client.current = null
      unsubscribe.forEach((removeListener) => removeListener())
      void scanner.dispose().catch(() => {})
    }
  }, [])

  useEffect(() => {
    if (previousHeatmapEnabled.current === heatmapEnabled) return
    previousHeatmapEnabled.current = heatmapEnabled
    const scanner = client.current
    void scanner?.setHeatmapEnabled(heatmapEnabled).catch((error: unknown) => {
      if (client.current === scanner) reportError(error, callbacks.current.onError)
    })
  }, [heatmapEnabled])

  useEffect(() => {
    if (previousCameraFacing.current === cameraFacing) return
    previousCameraFacing.current = cameraFacing
    const scanner = client.current
    void scanner?.setCameraFacing(cameraFacing).catch((error: unknown) => {
      if (client.current === scanner) reportError(error, callbacks.current.onError)
    })
  }, [cameraFacing])

  return (
    <div
      ref={host}
      className={classNames('seleris-scanner', className)}
      style={{ width: '100%', height: '100%', minHeight: '320px', position: 'relative', ...style }}
      aria-label="Seleris scanner"
      {...attributes}
    />
  )
}
