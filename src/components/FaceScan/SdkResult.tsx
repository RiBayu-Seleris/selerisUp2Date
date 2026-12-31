import type { ComponentPropsWithRef } from 'react'
import type { ScanResult, VitalMetric } from '@seleris/rppg-vue'
import { useI18n } from '@/i18n'
import HeartRate from '@/assets/icons/facetracker/heart-rate.svg'
import Heart from '@/assets/icons/facetracker/heart.svg'
import Blood from '@/assets/icons/facetracker/blood.svg'
import BMI from '@/assets/icons/facetracker/body-mass.svg'
import StressLevel from '@/assets/icons/facetracker/stress-level.svg'
import { classNames } from '@/utils/classNames'

export interface SdkResultProps extends ComponentPropsWithRef<'div'> {
  result: ScanResult
  onRescan?: () => void
}

function nilaiTampil(data: VitalMetric | undefined) {
  return data && data.value !== null && data.value !== undefined ? String(Math.round(Number(data.value))) : null
}

export default function SdkResult(props: SdkResultProps) {
  const { result, onRescan, className, ...attributes } = props
  const { t } = useI18n()
  const metrics = result?.metrics
  const daftar = [
    { kunci: 'heartRate', label: t('scanSdk.heartRate'), ikon: HeartRate, data: metrics?.heartRate },
    { kunci: 'breathingRate', label: t('scanSdk.breathingRate'), ikon: Heart, data: metrics?.breathingRate },
    { kunci: 'hrv', label: t('scanSdk.hrv'), ikon: Blood, data: metrics?.hrv },
    { kunci: 'systolic', label: t('scanSdk.systolic'), ikon: BMI, data: metrics?.systolic },
    { kunci: 'diastolic', label: t('scanSdk.diastolic'), ikon: StressLevel, data: metrics?.diastolic },
  ]
  const labelSatuan = (satuan?: string) => (satuan === 'napas/menit' ? t('scanSdk.unitBreaths') : satuan)

  return (
    <div className={classNames('w-full mx-auto flex flex-col gap-6', className)} {...attributes}>
      <h2
        data-aos="fade-up"
        className="text-[22px] md:text-[26px] font-semibold text-[#195279] dark:text-[#FAFAFA] text-center"
      >
        {t('scanSdk.resultTitle')}
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {daftar.map((item, index) => (
          <div
            key={item.kunci}
            data-aos="fade-up"
            data-aos-delay={80 + index * 70}
            className={classNames(
              'rounded-2xl border border-[#DEDEDE] dark:border-[#3A3B3D] bg-white dark:bg-[#1D1F23] px-4 py-3',
              'sm:px-5 sm:py-4 flex flex-row items-center justify-between gap-2 sm:gap-3',
            )}
          >
            <div className="min-w-0 flex flex-col gap-0.5 sm:gap-1">
              <span className="text-[12px] sm:text-[13px] text-[#8E98A8]">{item.label}</span>
              <div className="flex items-baseline gap-1.5">
                {nilaiTampil(item.data) !== null ? (
                  <>
                    <span
                      className={classNames(
                        'text-[26px] sm:text-[28px] font-semibold leading-none text-[#195279]',
                        'dark:text-[#FAFAFA]',
                      )}
                    >
                      {nilaiTampil(item.data)}
                    </span>
                    <span className="text-[12px] sm:text-[13px] text-[#6F6F6F] dark:text-[#AAAAAA]">
                      {labelSatuan(item.data?.unit)}
                    </span>
                  </>
                ) : (
                  <span className="text-[16px] text-[#8E98A8]">{t('scanSdk.unavailable')}</span>
                )}
              </div>
            </div>
            <img src={item.ikon} alt="" aria-hidden="true" className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 object-contain" />
          </div>
        ))}
      </div>
      <button
        type="button"
        className="w-full h-12 rounded-xl border border-[#DEDEDE] dark:border-[#3A3B3D] font-medium"
        onClick={onRescan}
      >
        {t('scanSdk.rescan')}
      </button>
    </div>
  )
}
