import { useImperativeHandle } from 'react'
import type { Ref } from 'react'
import type { ScanResult, SelerisProfile } from '@seleris/rppg-vue'
import SdkFpsMonitor from '@/components/FaceScan/SdkFpsMonitor'
import SelerisScanner from '@/components/FaceScan/SelerisScanner'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import CameraCheckNotice from './SdkScanner/CameraCheckNotice'
import LiveScanPanel from './SdkScanner/LiveScanPanel'
import ScanErrorNotice from './SdkScanner/ScanErrorNotice'
import { assetBaseUrl } from './SdkScanner/scannerReport'
import { useSdkScanner } from './SdkScanner/useSdkScanner'

const NOTICE_CLASS =
  'rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-[13px] text-amber-800 dark:text-amber-300'

export interface SdkScannerHandle {
  ulangiScan: () => Promise<void>
}

export interface SdkScannerProps {
  profile: SelerisProfile
  onResult?: (result: ScanResult) => void
  onMulai?: () => void
  ref?: Ref<SdkScannerHandle>
}

export default function SdkScanner({ profile, onResult, onMulai, ref }: SdkScannerProps) {
  const { t } = useI18n()
  const scanner = useSdkScanner({ onResult, onMulai })
  const { isReady, hasCamera, isRunning, isCheckingCamera, isBlocked, scanError, cameraCheck, debug } = scanner
  const canStart = isReady && hasCamera && !isCheckingCamera && !isBlocked

  useImperativeHandle(ref, () => ({ ulangiScan: scanner.retryScan }), [scanner.retryScan])

  const startButtonLabel = () => {
    if (!isReady) return t('scanSdk.preparing')
    if (isCheckingCamera) return t('scanSdk.check.running')
    if (isBlocked) return t('scanSdk.check.blocked')
    if (scanError) return t('scanSdk.retry')
    return t('scanSdk.start')
  }

  const handleStartClick = () => {
    if (scanError) {
      void scanner.retryScan()
      return
    }
    void scanner.start()
  }

  return (
    <div className="w-full mx-auto flex flex-col gap-4 sm:gap-5 xl:flex-1 xl:min-h-0">
      <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] max-h-[50dvh] md:max-h-none xl:aspect-auto xl:max-h-none xl:flex-1 xl:min-h-0 rounded-2xl overflow-hidden bg-black/5 dark:bg-white/5">
        <SelerisScanner
          ref={scanner.scannerRef}
          assetBaseUrl={assetBaseUrl}
          profile={profile}
          language={scanner.language}
          cameraFacing="front"
          heatmapEnabled={false}
          {...scanner.scannerEvents}
        />
      </div>
      <div className="flex flex-col gap-4 sm:gap-5 xl:h-[190px] xl:shrink-0 xl:overflow-y-auto hide-scrollbar">
        {isReady && !hasCamera ? <div className={NOTICE_CLASS}>{t('scanSdk.cameraUnavailable')}</div> : null}
        {scanner.accessory ? (
          <div className={NOTICE_CLASS}>{t('scanSdk.accessoryBlocking', { item: scanner.accessory })}</div>
        ) : null}
        {scanner.lightingMessage && scanner.lightingStatus !== 'ready' ? (
          <p className="text-[13px] text-center text-amber-700 dark:text-amber-400">
            {t('scanSdk.lightingLabel')}: {scanner.lightingMessage}
          </p>
        ) : null}
        {scanner.guidance ? (
          <p aria-live="polite" className="text-[14px] text-center text-[#6F6F6F] dark:text-[#AAAAAA]">
            {scanner.guidance}
          </p>
        ) : null}
        {isRunning ? (
          <LiveScanPanel
            remainingSeconds={scanner.remainingSeconds}
            progressPercent={scanner.progressPercent}
            liveHeartRate={scanner.liveHeartRate}
            quality={scanner.quality}
            sqiHistory={scanner.sqiHistory}
            debug={debug}
            analyzerRate={scanner.analyzerRate}
            acceptedRate={scanner.acceptedRate}
            cameraRate={scanner.cameraRate}
            rateThreshold={scanner.rateThreshold}
          />
        ) : null}
        {scanError ? (
          <ScanErrorNotice error={scanError} message={scanner.sdkText(scanError.message)} help={scanner.errorHelp} />
        ) : null}
        {debug && scanner.isolated === false ? (
          <p className="text-[11px] text-amber-700 dark:text-amber-400">{t('scanSdk.notIsolated')}</p>
        ) : null}
        {debug && scanner.stageTrace ? (
          <p className="text-[11px] text-[#8E98A8]">
            {t('scanSdk.techStatus')}: {scanner.stageTrace}
          </p>
        ) : null}
        {debug ? (
          <SdkFpsMonitor
            samples={scanner.rateSamples}
            threshold={scanner.rateThreshold}
            report={scanner.report}
            pageFps={scanner.pageFps}
          />
        ) : null}
        {!isRunning && cameraCheck && scanner.hasCameraProblem ? (
          <CameraCheckNotice
            check={cameraCheck}
            cameraTooSlow={scanner.cameraTooSlow}
            isBlocked={isBlocked}
            rateThreshold={scanner.rateThreshold}
            onRecheck={scanner.recheckCamera}
            onIgnore={scanner.ignoreCameraWarning}
          />
        ) : null}
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        {isRunning ? (
          <button
            type="button"
            className="flex-1 h-12 rounded-xl border border-[#DEDEDE] dark:border-[#3A3B3D] font-medium"
            onClick={() => void scanner.cancel()}
          >
            {t('scanSdk.cancel')}
          </button>
        ) : (
          <button
            type="button"
            disabled={!canStart}
            className={classNames(
              'flex-1 h-auto lg:h-12 rounded-xl text-white font-medium transition-all duration-300 py-3 lg:py-0',
              canStart
                ? 'bg-gradient-to-tr from-[#1E6493] to-[#2E97DF] active:scale-[0.99]'
                : 'bg-gray-400 cursor-not-allowed opacity-60',
            )}
            onClick={handleStartClick}
          >
            {startButtonLabel()}
          </button>
        )}
      </div>
    </div>
  )
}
