import type { ScannerErrorEvent } from '@seleris/rppg-vue'
import { useI18n } from '@/i18n'

interface ScanErrorNoticeProps {
  error: ScannerErrorEvent
  message: string
  help: string
}

export default function ScanErrorNotice({ error, message, help }: ScanErrorNoticeProps) {
  const { t } = useI18n()

  return (
    <div role="alert" className="rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/30 px-4 py-3">
      <p className="text-[14px] font-medium text-red-700 dark:text-red-300">{t('scanSdk.errorTitle')}</p>
      {message ? <p className="text-[13px] text-red-600 dark:text-red-400 mt-1">{message}</p> : null}
      {help ? <p className="text-[13px] text-red-600 dark:text-red-400">{help}</p> : null}
      {error.code ? <p className="text-[11px] text-red-500/70 mt-1">{error.code}</p> : null}
    </div>
  )
}
