import { useI18n } from '@/i18n'
import SqiWave from './SqiWave'

interface LiveScanPanelProps {
  remainingSeconds: number | null
  progressPercent: number
  liveHeartRate: number | null
  quality: number | null
  sqiHistory: number[]
  debug: boolean
  analyzerRate: number | null
  acceptedRate: number | null
  cameraRate: number | null
  rateThreshold: number
}

export default function LiveScanPanel({
  remainingSeconds,
  progressPercent,
  liveHeartRate,
  quality,
  sqiHistory,
  debug,
  analyzerRate,
  acceptedRate,
  cameraRate,
  rateThreshold,
}: LiveScanPanelProps) {
  const { t } = useI18n()

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-[13px] text-[#6F6F6F]">
        <span>{t('scanSdk.scanning')}</span>
        {remainingSeconds !== null ? (
          <span>{t('scanSdk.remaining', { seconds: Math.ceil(remainingSeconds) })}</span>
        ) : null}
      </div>
      <div className="w-full h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
        <div className="h-full bg-[#2AB857] transition-all duration-200" style={{ width: progressPercent + '%' }} />
      </div>
      <div className="mt-1 rounded-2xl border border-[#DEDEDE] dark:border-[#3A3B3D] bg-white dark:bg-[#1D1F23] px-4 py-3 flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-3">
        <div className="flex flex-col gap-1 shrink-0" title={t('scanSdk.provisionalNote')}>
          <span className="text-[12px] text-[#8E98A8] whitespace-nowrap">{t('scanSdk.liveHr')}</span>
          <div className="flex items-baseline gap-1">
            <span className="text-[22px] font-semibold leading-none tabular-nums text-[#195279] dark:text-[#FAFAFA]">
              {liveHeartRate !== null ? Math.round(liveHeartRate) : '–'}
            </span>
            <span className="text-[12px] text-[#6F6F6F] dark:text-[#AAAAAA]"> bpm </span>
          </div>
        </div>
        <div className="w-px self-stretch bg-[#DEDEDE] dark:bg-[#3A3B3D]" />
        <div className="flex flex-col gap-1 shrink-0">
          <span className="text-[12px] text-[#8E98A8] whitespace-nowrap">{t('scanSdk.quality')}</span>
          <div className="flex items-baseline gap-1">
            <span className="text-[22px] font-semibold leading-none tabular-nums text-[#195279] dark:text-[#FAFAFA]">
              {quality !== null ? Math.round(quality * 100) : '–'}
            </span>
            <span className="text-[12px] text-[#6F6F6F] dark:text-[#AAAAAA]"> % </span>
          </div>
        </div>
        <SqiWave history={sqiHistory} />
      </div>
      {debug ? (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#8E98A8]">
          {analyzerRate !== null ? (
            <span className={analyzerRate < rateThreshold ? 'text-red-600 font-medium' : ''}>
              {t('scanSdk.rateAnalyzer')}: {analyzerRate.toFixed(1)} Hz{' '}
              <span className="opacity-70"> ({t('scanSdk.rateNeeded', { hz: rateThreshold })}) </span>
            </span>
          ) : null}
          {acceptedRate !== null ? (
            <span>
              {t('scanSdk.rateAccepted')}: {acceptedRate.toFixed(1)} Hz{' '}
            </span>
          ) : null}
          {cameraRate !== null ? (
            <span>
              {t('scanSdk.rateCamera')}: {cameraRate.toFixed(0)} Hz{' '}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
