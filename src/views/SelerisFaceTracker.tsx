import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import AOS from 'aos'
import type { ScanResult, SelerisProfile } from '@seleris/rppg-vue'
import { useI18n } from '@/i18n'
import SdkScanner from '@/components/FaceScan/SdkScanner'
import type { SdkScannerHandle } from '@/components/FaceScan/SdkScanner'
import SdkResult from '@/components/FaceScan/SdkResult'
import CardIconLeft from '@/components/reusable/CardIconLeft'
import ArrowLeft from '@/components/icons/ArrowLeft'
import Logo from '@/assets/images/logo.png'
import playstore from '@/assets/images/playstore.png'
import appstore from '@/assets/images/appstore.png'
import Sun from '@/assets/icons/facetracker/sun.svg'
import Contact from '@/assets/icons/facetracker/contact.svg'
import Timer from '@/assets/icons/facetracker/timer.svg'
import HeartRate from '@/assets/icons/facetracker/heart-rate.svg'
import Heart from '@/assets/icons/facetracker/heart.svg'
import StressLevel from '@/assets/icons/facetracker/stress-level.svg'
import Blood from '@/assets/icons/facetracker/blood.svg'
import BMI from '@/assets/icons/facetracker/body-mass.svg'
import { classNames } from '@/utils/classNames'
import { useRouterPush } from '@/router/useRouterPush'

const PROFILE_KEY = 'seleris:scan-profile'
const ANALYSIS_DURATION_MS = 2000
const RING_CIRCUMFERENCE = 2 * Math.PI * 16
const ruleIcons = [Sun, Contact, Timer]
const indicators = [
  { icon: HeartRate, key: 'heartRate' },
  { icon: Heart, key: 'breathingRate' },
  { icon: Blood, key: 'hrv' },
  { icon: BMI, key: 'systolic' },
  { icon: StressLevel, key: 'diastolic' },
]
const certificateFiles = ['Cert1.png', 'Cert2.png', 'Cert5.png', 'Cert3.png', 'Cert4.png', 'dscui.svg']

type ScanPhase = 'scan' | 'analisis' | 'hasil'

function readProfile(): SelerisProfile | null {
  try {
    const raw = sessionStorage.getItem(PROFILE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function SelerisFaceTracker() {
  const { t } = useI18n()
  const push = useRouterPush()
  const [profile] = useState(readProfile)
  const [result, setResult] = useState<ScanResult | null>(null)
  const [phase, setPhase] = useState<ScanPhase>('scan')
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const phaseRef = useRef<ScanPhase>('scan')
  const scannerRef = useRef<SdkScannerHandle>(null)
  const analysisFrameRef = useRef<number | null>(null)

  const changePhase = (nextPhase: ScanPhase) => {
    phaseRef.current = nextPhase
    setPhase(nextPhase)
  }

  const stopAnalysis = () => {
    if (analysisFrameRef.current) cancelAnimationFrame(analysisFrameRef.current)
    analysisFrameRef.current = null
  }

  useEffect(
    () => () => {
      if (analysisFrameRef.current) cancelAnimationFrame(analysisFrameRef.current)
    },
    [],
  )

  useLayoutEffect(() => {
    if (phase === 'hasil') AOS.refreshHard()
  }, [phase])

  const showResult = (scanResult: ScanResult) => {
    setResult(scanResult)
    changePhase('analisis')
    setAnalysisProgress(0)
    stopAnalysis()
    const startedAt = performance.now()
    const step = (now: number) => {
      const ratio = Math.min((now - startedAt) / ANALYSIS_DURATION_MS, 1)
      setAnalysisProgress(Math.round(ratio * 100))
      if (ratio < 1) {
        analysisFrameRef.current = requestAnimationFrame(step)
        return
      }
      analysisFrameRef.current = null
      if (phaseRef.current !== 'analisis') return
      changePhase('hasil')
    }
    analysisFrameRef.current = requestAnimationFrame(step)
  }

  const showScanner = () => {
    stopAnalysis()
    setResult(null)
    changePhase('scan')
  }

  const rescan = () => {
    showScanner()
    void scannerRef.current?.ulangiScan()
  }

  const goHome = () => {
    void push('/')
  }

  return (
    <div className="w-full min-h-[100dvh] xl:h-[100dvh] xl:overflow-hidden p-3 sm:p-4 xl:p-5 bg-[#F1F4F5] dark:bg-[#17181A] dark:text-[#FAFAFA]">
      <div className="w-full max-w-[1440px] h-full mx-auto flex flex-col">
        <div className="w-full flex-1 min-h-0 grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_minmax(500px,600px)_1fr] xl:grid-rows-[auto_minmax(0,1fr)]">
          <button
            type="button"
            className="w-full md:col-span-2 xl:col-span-1 xl:col-start-1 xl:row-start-1 flex flex-row gap-x-3 sm:gap-x-4 justify-start items-center bg-white dark:bg-[#232427] rounded-full text-[#000000] dark:text-[#FAFAFA] border border-[#E5E7EB] dark:border-[#3A3B3D]"
            onClick={goHome}
          >
            <span className="w-10 h-10 shrink-0 flex justify-center items-center bg-[#F7F7F7] dark:bg-[#2F3033] rounded-full p-1.5 border border-[#E5E7EB] dark:border-[#3A3B3D] [&_svg]:w-full [&_svg]:h-full">
              <ArrowLeft />
            </span>
            <span className="text-[15px] sm:text-[16px] font-[400]">{t('scanSdk.backSite')}</span>
          </button>
          <section
            data-lenis-prevent=""
            className="md:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:row-span-2 min-w-0 min-h-0 flex flex-col xl:overflow-hidden"
          >
            {!profile ? (
              <div className="w-full max-w-md mx-auto flex flex-col items-center gap-4 text-center py-16">
                <p className="text-[15px] text-[#6F6F6F] dark:text-[#AAAAAA]">{t('scanSdk.needProfile')}</p>
                <button
                  type="button"
                  className="h-12 px-6 rounded-xl bg-gradient-to-tr from-[#1E6493] to-[#2E97DF] text-white font-medium"
                  onClick={goHome}
                >
                  {t('scanSdk.backHome')}
                </button>
              </div>
            ) : (
              <>
                <div
                  style={{ display: phase === 'scan' ? undefined : 'none' }}
                  className="flex-1 min-h-0 flex flex-col"
                >
                  <SdkScanner ref={scannerRef} profile={profile} onResult={showResult} onMulai={showScanner} />
                </div>
                {phase === 'analisis' ? (
                  <div
                    className="flex-1 min-h-0 flex flex-col items-center justify-center gap-5 py-16"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="relative w-28 h-28">
                      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                        <circle
                          cx="18"
                          cy="18"
                          r="16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          className="text-black/10 dark:text-white/15"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="16"
                          fill="none"
                          stroke="#2AB857"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeDasharray={RING_CIRCUMFERENCE}
                          strokeDashoffset={RING_CIRCUMFERENCE * (1 - analysisProgress / 100)}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[20px] font-[600] text-[#195279] dark:text-[#FAFAFA]">
                        {analysisProgress}%{' '}
                      </span>
                    </div>
                    <p className="text-[15px] text-[#6F6F6F] dark:text-[#AAAAAA]">{t('scanSdk.analyzing')}</p>
                  </div>
                ) : null}
                {phase === 'hasil' && result ? (
                  <div className="flex-1 min-h-0 xl:overflow-y-auto hide-scrollbar">
                    <SdkResult result={result} onRescan={rescan} />
                  </div>
                ) : null}
              </>
            )}
          </section>
          <aside
            data-lenis-prevent=""
            className="xl:col-start-1 xl:row-start-2 min-h-0 flex flex-col gap-y-3 sm:gap-y-4 xl:overflow-y-auto hide-scrollbar"
          >
            <div className="w-full flex lg:hidden flex-col gap-y-2 bg-white dark:bg-[#232427] rounded-lg border border-[#E5E7EB] dark:border-[#3A3B3D] p-4">
              <p className="text-[16px] sm:text-[18px] text-[#195279] dark:text-[#FAFAFA] font-[600]">
                {t('scanSdk.metricsTitle')}
              </p>
              <p className="text-[14px] text-[#5A6062] dark:text-[#AAAAAA]">{t('scanSdk.metricsDesc')}</p>
            </div>
            <div
              className={classNames(
                'w-full flex flex-col gap-y-5 sm:gap-y-6 px-4 py-5 sm:py-6 bg-white dark:bg-[#232427] rounded-lg',
                { 'hidden xl:flex': phase === 'hasil' },
              )}
            >
              {ruleIcons.map((icon, index) => (
                <CardIconLeft
                  key={index}
                  icon={icon}
                  title={t(`scanSdk.sideRules.${index}.title`)}
                  description={t(`scanSdk.sideRules.${index}.description`)}
                />
              ))}
            </div>
            <div
              className={classNames('w-full p-4 sm:p-6 bg-white dark:bg-[#232427] rounded-lg', {
                'hidden xl:block': phase === 'hasil',
              })}
            >
              <p className="text-[#5A6062] dark:text-[#AAAAAA] text-[16px]">
                <span className="font-[600]">{t('scanSdk.proTipLabel')}</span> {t('scanSdk.proTip')}
              </p>
            </div>
            <div className="w-full flex flex-col gap-y-4 items-center bg-white dark:bg-[#232427] rounded-xl px-4 sm:px-6 py-4 xl:grow xl:justify-center">
              <p className="text-[17px] sm:text-[20px] text-center">{t('scanSdk.certificates')}</p>
              <div className="grid grid-cols-[repeat(3,56px)] sm:grid-cols-[repeat(3,60px)] justify-center gap-4 sm:gap-5">
                {certificateFiles.map((fileName) => (
                  <div key={fileName} className="w-full aspect-square flex justify-center items-center">
                    <img
                      src={`/assets/images/certificate-icon/${fileName}`}
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </aside>
          <aside
            data-lenis-prevent=""
            className="xl:col-start-3 xl:row-start-1 xl:row-span-2 min-h-0 flex flex-col gap-y-3 sm:gap-y-4 xl:overflow-y-auto hide-scrollbar"
          >
            <div className="hidden w-full lg:flex flex-col gap-y-2 bg-white dark:bg-[#232427] rounded-lg border border-[#E5E7EB] dark:border-[#3A3B3D] p-4">
              <p className="text-[16px] sm:text-[18px] text-[#195279] dark:text-[#FAFAFA] font-[600]">
                {t('scanSdk.metricsTitle')}
              </p>
              <p className="text-[14px] text-[#5A6062] dark:text-[#AAAAAA]">{t('scanSdk.metricsDesc')}</p>
            </div>
            <div className="w-full grid grid-cols-2 gap-3 sm:gap-4">
              {indicators.map((item) => (
                <div
                  key={item.key}
                  className="w-full flex flex-col gap-y-1 items-start bg-white dark:bg-[#232427] p-4 sm:p-6 rounded-lg"
                >
                  <span className="w-8 h-8 flex justify-center items-center p-1">
                    <img src={item.icon} alt="" className="w-full h-full object-contain" />
                  </span>
                  <p>{t(`scanSdk.${item.key}`)}</p>
                </div>
              ))}
            </div>
            <div className="w-full flex flex-col gap-y-5 items-center p-5 sm:p-8 bg-white dark:bg-[#232427] rounded-lg xl:grow xl:justify-center">
              <p className="text-[#A7A7A7]">{t('scanSdk.getApps')}</p>
              <div className="flex flex-row gap-5 w-full max-w-[320px]">
                <a
                  href="https://play.google.com/store/apps/developer?id=PT.+Seleris+Meditekno+Internasional"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-1/2 justify-center items-center"
                >
                  <img src={playstore} alt="Playstore" className="w-full h-full object-contain object-center" />
                </a>
                <div className="relative group w-1/2">
                  <img src={appstore} alt="Appstore" className="w-full h-full object-contain object-center" />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#FDFDFD]/60 text-[#195279] opacity-0 group-hover:opacity-100 transition duration-300 cursor-pointer">
                    <span>{t('scanSdk.comingSoon')}</span>
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-center items-center gap-x-4">
                <p className="text-[#A9A9A9] font-[500] text-[18px]">{t('scanSdk.poweredBy')}</p>
                <img src={Logo} alt="Seleris" className="h-[40px] w-auto object-contain" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
