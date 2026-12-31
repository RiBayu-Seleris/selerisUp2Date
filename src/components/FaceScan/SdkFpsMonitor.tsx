import { useMemo, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface RateSample {
  detik: number
  analyzer: number | null
  accepted: number | null
}

export interface SdkFpsMonitorProps extends ComponentPropsWithRef<'section'> {
  samples?: RateSample[]
  threshold?: number
  report?: string
  pageFps?: number | null
}

const EMPTY_SAMPLES: RateSample[] = []
const TINGGI = 40
const angka = (value: number | null) => (typeof value === 'number' ? value.toFixed(1) : '—')

function getFpsGraph(samples: RateSample[], threshold: number) {
  const nilaiAnalyzer = samples.map((sample) => sample.analyzer).filter((rate) => typeof rate === 'number')
  const nilaiDiterima = samples.map((sample) => sample.accepted).filter((rate) => typeof rate === 'number')
  const terkini = nilaiAnalyzer.length ? nilaiAnalyzer[nilaiAnalyzer.length - 1] : null
  const terendah = nilaiAnalyzer.length ? Math.min(...nilaiAnalyzer) : null
  const rataRata = nilaiAnalyzer.length
    ? nilaiAnalyzer.reduce((total, value) => total + value, 0) / nilaiAnalyzer.length
    : null
  const persenDiBawah = nilaiAnalyzer.length
    ? Math.round((nilaiAnalyzer.filter((rate) => rate < threshold).length / nilaiAnalyzer.length) * 100)
    : null
  const batasAtas = Math.max(30, Math.ceil(Math.max(...nilaiAnalyzer, ...nilaiDiterima, threshold, 0) / 5) * 5)
  const titik = (rate: 'analyzer' | 'accepted') =>
    samples
      .map((sample, index) => {
        const nilai = sample[rate]
        if (typeof nilai !== 'number') return null
        const horizontal = samples.length === 1 ? 0 : (index / (samples.length - 1)) * 100
        const vertical = TINGGI - (nilai / batasAtas) * TINGGI
        return `${horizontal.toFixed(2)},${vertical.toFixed(2)}`
      })
      .filter(Boolean)
      .join(' ')
  return {
    terkini,
    terendah,
    rataRata,
    persenDiBawah,
    garisAnalyzer: titik('analyzer'),
    garisDiterima: titik('accepted'),
    yAmbang: TINGGI - (threshold / batasAtas) * TINGGI,
  }
}

export default function SdkFpsMonitor(props: SdkFpsMonitorProps) {
  const { samples = EMPTY_SAMPLES, threshold = 24, report = '', pageFps = null, className, ...attributes } = props
  const { t } = useI18n()
  const [statusSalin, setStatusSalin] = useState<'ok' | 'gagal' | ''>('')
  const { terkini, terendah, rataRata, persenDiBawah, garisAnalyzer, garisDiterima, yAmbang } = useMemo(
    () => getFpsGraph(samples, threshold),
    [samples, threshold],
  )

  const salinLaporan = async () => {
    try {
      await navigator.clipboard.writeText(report)
      setStatusSalin('ok')
    } catch {
      setStatusSalin('gagal')
    }
  }

  return (
    <section
      className={classNames(
        'rounded-2xl border border-[#DEDEDE] dark:border-[#3A3B3D] p-4 flex flex-col gap-3',
        className,
      )}
      {...attributes}
    >
      <h3 className="text-[14px] font-semibold text-[#374151] dark:text-[#D4D4D4]">{t('scanSdk.fpsTitle')}</h3>
      {!samples.length ? (
        <p className="text-[13px] text-[#8E98A8]">{t('scanSdk.fpsEmpty')}</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: t('scanSdk.fpsNow'), nilai: terkini, cek: true },
              { label: t('scanSdk.fpsMin'), nilai: terendah, cek: true },
              { label: t('scanSdk.fpsAvg'), nilai: rataRata, cek: true },
            ].map((kotak) => (
              <div key={kotak.label} className="flex flex-col">
                <span className="text-[11px] text-[#8E98A8]">{kotak.label}</span>
                <span
                  className={classNames(
                    'text-[18px] font-semibold',
                    kotak.cek && typeof kotak.nilai === 'number' && kotak.nilai < threshold
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-[#195279] dark:text-[#FAFAFA]',
                  )}
                >
                  {angka(kotak.nilai)} <span className="text-[11px] font-normal text-[#8E98A8]">{'Hz'}</span>
                </span>
              </div>
            ))}
            <div className="flex flex-col">
              <span className="text-[11px] text-[#8E98A8]">{t('scanSdk.fpsBelow')}</span>
              <span
                className={classNames(
                  'text-[18px] font-semibold',
                  persenDiBawah ? 'text-red-600 dark:text-red-400' : 'text-[#195279] dark:text-[#FAFAFA]',
                )}
              >
                {persenDiBawah === null ? '—' : persenDiBawah}{' '}
                <span className="text-[11px] font-normal text-[#8E98A8]">{'%'}</span>
              </span>
            </div>
          </div>
          <svg
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            className="w-full h-[90px] rounded-lg bg-black/[0.03] dark:bg-white/[0.04]"
            role="img"
            aria-label={t('scanSdk.fpsTitle')}
          >
            <line
              x1="0"
              y1={yAmbang}
              x2="100"
              y2={yAmbang}
              stroke="#EF4444"
              strokeWidth="0.5"
              strokeDasharray="2 2"
              vectorEffect="non-scaling-stroke"
            />
            {garisDiterima ? (
              <polyline
                points={garisDiterima}
                fill="none"
                stroke="#2AB857"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            ) : null}
            {garisAnalyzer ? (
              <polyline
                points={garisAnalyzer}
                fill="none"
                stroke="#2E97DF"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            ) : null}
          </svg>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#8E98A8]">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#2E97DF]"></span> {t('scanSdk.rateAnalyzer')}
            </span>
            {pageFps !== null ? (
              <span className="flex items-center gap-1.5">
                {t('scanSdk.fpsPage')}
                {': '}
                {pageFps.toFixed(0)}
                {' Hz '}
              </span>
            ) : null}
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#2AB857]"></span> {t('scanSdk.rateAccepted')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 border-t border-dashed border-red-500"></span>{' '}
              {t('scanSdk.fpsThreshold', { hz: threshold })}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="h-10 px-4 rounded-lg border border-[#DEDEDE] dark:border-[#3A3B3D] text-[13px] font-medium"
              onClick={salinLaporan}
            >
              {t('scanSdk.fpsCopy')}
            </button>
            {statusSalin === 'ok' ? <span className="text-[12px] text-[#2AB857]">{t('scanSdk.fpsCopied')}</span> : null}
            {statusSalin === 'gagal' ? (
              <span className="text-[12px] text-red-600">{t('scanSdk.fpsCopyFailed')}</span>
            ) : null}
          </div>
          {statusSalin === 'gagal' ? (
            <pre
              className={classNames(
                'text-[11px] whitespace-pre-wrap break-words bg-black/[0.04] dark:bg-white/[0.06] rounded-lg',
                'p-3 text-[#374151] dark:text-[#D4D4D4]',
              )}
            >
              {report}
            </pre>
          ) : null}
        </>
      )}
    </section>
  )
}
