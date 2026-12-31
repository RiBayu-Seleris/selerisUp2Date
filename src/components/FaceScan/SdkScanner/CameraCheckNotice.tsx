import type { CameraCheckResult } from '@/composables/useCekKamera'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

const NOTICE_TONES = {
  failed: 'border-[#DEDEDE] dark:border-[#3A3B3D]',
  tooSlow: 'border-red-300 bg-red-50 dark:bg-red-950/30',
  lighting: 'border-amber-300 bg-amber-50 dark:bg-amber-950/30',
}

interface CameraCheckNoticeProps {
  check: CameraCheckResult
  cameraTooSlow: boolean
  isBlocked: boolean
  rateThreshold: number
  onRecheck: () => void
  onIgnore: () => void
}

function noticeTone(check: CameraCheckResult, cameraTooSlow: boolean): keyof typeof NOTICE_TONES {
  if (check.status === 'galat') return 'failed'
  if (cameraTooSlow) return 'tooSlow'
  return 'lighting'
}

export default function CameraCheckNotice({
  check,
  cameraTooSlow,
  isBlocked,
  rateThreshold,
  onRecheck,
  onIgnore,
}: CameraCheckNoticeProps) {
  const { t } = useI18n()
  const tone = noticeTone(check, cameraTooSlow)
  const isBacklight = check.cahaya === 'backlight'
  const measuredRate = check.fpsEfektif ? check.fpsEfektif.toFixed(0) : '?'

  return (
    <section className={classNames('rounded-2xl border p-4 flex flex-col gap-2', NOTICE_TONES[tone])}>
      {tone === 'failed' ? (
        <p className="text-[13px] text-[#6F6F6F] dark:text-[#AAAAAA]">
          {t('scanSdk.check.failed')} <span className="opacity-70">({check.kode})</span>
        </p>
      ) : (
        <>
          {cameraTooSlow ? (
            <p className="text-[14px] font-medium text-red-700 dark:text-red-300">
              {t('scanSdk.check.tooSlow', { hz: measuredRate, need: rateThreshold })}
            </p>
          ) : (
            <p className="text-[14px] font-medium text-amber-800 dark:text-amber-300">
              {isBacklight ? t('scanSdk.check.backlight') : t('scanSdk.check.tooDark')}
            </p>
          )}
          {cameraTooSlow ? (
            <p className="text-[13px] text-red-700 dark:text-red-400">{t('scanSdk.check.tooSlowHelp')}</p>
          ) : (
            <p className="text-[13px] text-amber-800 dark:text-amber-400">
              {isBacklight ? t('scanSdk.check.backlightHelp') : t('scanSdk.check.tooDarkHelp')}
            </p>
          )}
        </>
      )}
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
        <button type="button" className="text-[13px] font-medium text-[#2E97DF] hover:underline" onClick={onRecheck}>
          {t('scanSdk.check.recheck')}
        </button>
        {isBlocked ? (
          <button type="button" className="text-[13px] text-[#8E98A8] hover:underline" onClick={onIgnore}>
            {t('scanSdk.check.ignore')}
          </button>
        ) : null}
      </div>
    </section>
  )
}
