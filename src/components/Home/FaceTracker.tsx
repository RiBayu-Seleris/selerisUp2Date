import { useRef, useState } from 'react'
import { useRouterPush } from '@/router/useRouterPush'
import type { ScanDemoForm } from '@/composables/useScanDemoForm'
import { useBackgroundScrollLock } from './FaceTracker/useBackgroundScrollLock'
import { useCardDepth } from './FaceTracker/useCardDepth'
import { MAX_SCAN_ATTEMPTS, useScanDevice } from './FaceTracker/useScanDevice'
import gridFaceTracker from '@/assets/images/facetracker/grid-face-tracker2.svg'
import Person from '@/assets/images/facetracker/person3.png'
import FaceMask from '@/assets/images/facetracker/MaskingFace2'
import FaceIcon from '@/assets/icons/facetracker/face-icon.svg'
import CardTracker from '@/components/CardTracker'
import SdkProfileForm from '@/components/FaceScan/SdkProfileForm'
import Time from '@/assets/icons/facetracker/Time'
import Rate from '@/assets/icons/facetracker/Rate'
import UserScan from '@/assets/icons/facetracker/UserScan'
import MedicalNote from '@/assets/icons/facetracker/MedicalNote'
import { useScanDemoForm } from '@/composables/useScanDemoForm'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'
import styles from './FaceTracker.module.css'
import { useI18n } from '@/i18n'

const KUNCI_PROFIL = 'seleris:scan-profile'

const cards = [
  { icon: Time, key: 'vital-signs' },
  { icon: UserScan, key: 'micro-movement' },
  { icon: Rate, key: 'parameters' },
  { icon: MedicalNote, key: 'report' },
]

const EMPTY_FORM: ScanDemoForm = {
  firstName: '',
  businessEmail: '',
  companyName: '',
  goals: '',
  deviceId: '',
  agreeMarketing: false,
}

type ModalStep = 'lead' | 'profil'

function saveScanProfile(profil: unknown) {
  try {
    sessionStorage.setItem(KUNCI_PROFIL, JSON.stringify(profil))
    return true
  } catch {
    return false
  }
}

export default function FaceTracker() {
  const { t } = useI18n()
  const push = useRouterPush()
  const kartu3D = useRef<HTMLDivElement>(null)
  const { gayaKartu, gayaPetak, gayaOrang } = useCardDepth(kartu3D)
  const { deviceId, isBlocked } = useScanDevice()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState<ScanDemoForm>(EMPTY_FORM)
  const [langkahModal, setLangkahModal] = useState<ModalStep>('lead')
  const { mengirim, kirim } = useScanDemoForm()

  useBackgroundScrollLock(isModalOpen)

  const updateForm = <Field extends keyof ScanDemoForm>(field: Field, value: ScanDemoForm[Field]) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const openModal = () => {
    if (isBlocked) return
    updateForm('deviceId', deviceId)
    setLangkahModal('lead')
    setIsModalOpen(true)
  }

  const closeModal = () => setIsModalOpen(false)

  const lanjutKeScan = (profil: unknown) => {
    saveScanProfile(profil)
    closeModal()
    localStorage.removeItem('lp_facetracker_last_result')
    push('/face-tracking')
  }

  const submitForm = async () => {
    const bolehLanjut = await kirim(form)
    if (!bolehLanjut) return
    setLangkahModal('profil')
  }

  return (
    <div className="relative w-full h-auto flex flex-col gap-y-14 bg-[#F9FAFB] dark:bg-[#17181A]">
      <div className="absolute w-full h-auto" />
      <div className="w-full h-auto flex flex-col gap-y-1.5 text-center justify-center items-center px-6 sm:px-8">
        <p className="text-[20px] text-[#2AB857] font-[500]">{t('home.faceTracker.eyebrow')}</p>
        <p className="max-w-[22rem] sm:max-w-none text-[22px] max-smallest:text-[20px] sm:text-[28px] md:text-[32px] lg:text-[34px] xl:text-[46px] leading-snug text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] font-[500]">
          {t('home.faceTracker.titleLine1')} <br className="hidden sm:block" /> {t('home.faceTracker.titleLine2')}
        </p>
      </div>
      <div className="relative w-full h-auto hidden lg:block">
        <div className="relative w-full h-full">
          <img src={gridFaceTracker} alt="" />
        </div>
        <div className="absolute inset-0 w-full h-auto">
          <div className="absolute z-10 inset-0 w-auto h-auto bottom-0 left-1/2 -translate-x-1/2">
            <div className="relative w-full h-auto">
              <div className="absolute w-auto h-auto top-[9.5%] xl:top-[9%] left-1/2 -translate-x-1/2">
                <div className="w-[50%] md:w-[70%] xl:w-[85%] h-auto object-contain object-center ml-[17%] xl:ml-[10.5%]">
                  <FaceMask />
                </div>
              </div>
              <img src={Person} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="hidden lg:block absolute z-20 w-full h-full">
            <div className={classNames('absolute left-[10%] top-[20%]', styles.cardFloatLeft)}>
              <CardTracker
                icon={cards[0].icon}
                title={t(`home.faceTracker.cards.${cards[0].key}.title`)}
                description={t(`home.faceTracker.cards.${cards[0].key}.description`)}
              />
            </div>
            <div
              className={classNames(
                'absolute left-[14%] bottom-[20%] lg:bottom-[25%] xl:bottom-[20%]',
                styles.cardFloatLeftDelay,
              )}
            >
              <CardTracker
                icon={cards[1].icon}
                title={t(`home.faceTracker.cards.${cards[1].key}.title`)}
                description={t(`home.faceTracker.cards.${cards[1].key}.description`)}
              />
            </div>
            <div className={classNames('absolute right-[10%] top-[20%]', styles.cardFloatRight)}>
              <CardTracker
                icon={cards[2].icon}
                title={t(`home.faceTracker.cards.${cards[2].key}.title`)}
                description={t(`home.faceTracker.cards.${cards[2].key}.description`)}
              />
            </div>
            <div
              className={classNames(
                'absolute right-[14%] bottom-[20%] lg:bottom-[25%] xl:bottom-[20%]',
                styles.cardFloatRightDelay,
              )}
            >
              <CardTracker
                icon={cards[3].icon}
                title={t(`home.faceTracker.cards.${cards[3].key}.title`)}
                description={t(`home.faceTracker.cards.${cards[3].key}.description`)}
              />
            </div>
          </div>
        </div>
        <div
          onClick={openModal}
          className={classNames([
            'absolute z-30 w-fit h-auto flex flex-row gap-x-5 justify-center items-center left-1/2 -translate-x-1/2 bottom-6 xl:bottom-10 px-10 py-2.5 rounded-xl transition-all duration-300 ease-in-out',
            isBlocked
              ? 'bg-gray-400 cursor-not-allowed opacity-60'
              : 'bg-gradient-to-tr from-[#1E6493] from-[20%] to-[#2E97DF] to-[100%] shadow-[0_20px_20px_0_rgba(39,128,188,0.16)] hover:scale-[1.1] cursor-pointer',
          ])}
        >
          <div className="w-6 h-6 shrink-0 flex justify-center items-center">
            <img src={FaceIcon} alt="" className="w-full h-full" />
          </div>
          <div className="w-fit h-auto flex justify-center items-center">
            <p className="text-white font-medium">
              {isBlocked
                ? t('home.faceTracker.scanLimit', {
                    count: MAX_SCAN_ATTEMPTS,
                  })
                : t('home.faceTracker.scanButton')}
            </p>
          </div>
        </div>
      </div>
      <div className="lg:hidden flex flex-col md:flex-row gap-6 px-8 sm:px-8">
        <div
          ref={kartu3D}
          style={{ ...gayaKartu }}
          className="relative w-full max-w-[420px] mx-auto aspect-[4/5] sm:aspect-[1/1] rounded-3xl overflow-hidden bg-[#EEF3F2] dark:bg-[#1D1F23] transition-transform duration-300 ease-out will-change-transform"
        >
          <img
            src={gridFaceTracker}
            alt=""
            style={{ ...gayaPetak }}
            className="absolute inset-0 w-full h-full object-cover opacity-70 dark:opacity-20 will-change-transform"
          />
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[18%] w-[70%] aspect-square rounded-full bg-[#2AB857]/10 blur-2xl dark:bg-[#63FD94]/10" />
          <img
            src={Person}
            alt=""
            style={{ ...gayaOrang }}
            className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none object-contain object-bottom will-change-transform"
          />
        </div>
        <div className="w-full md:w-[62%] min-w-0 shrink-0 flex flex-col-reverse gap-4 md:gap-5">
          <div
            onClick={openModal}
            className={classNames([
              'w-full flex flex-row gap-x-3 justify-center items-center px-6 py-3.5 rounded-xl transition-all duration-300 ease-in-out',
              isBlocked
                ? 'bg-gray-400 cursor-not-allowed opacity-60'
                : 'bg-gradient-to-tr from-[#1E6493] from-[20%] to-[#2E97DF] to-[100%] shadow-[0_12px_20px_0_rgba(39,128,188,0.20)] active:scale-[0.98] cursor-pointer',
            ])}
          >
            <div className="w-6 h-6 shrink-0 flex justify-center items-center">
              <img src={FaceIcon} alt="" className="w-full h-full" />
            </div>
            <p className="text-white font-medium">
              {isBlocked
                ? t('home.faceTracker.scanLimit', { count: MAX_SCAN_ATTEMPTS })
                : t('home.faceTracker.scanButton')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((kartu) => (
              <CardTracker
                key={kartu.key}
                icon={kartu.icon}
                title={t(`home.faceTracker.cards.${kartu.key}.title`)}
                description={t(`home.faceTracker.cards.${kartu.key}.description`)}
              />
            ))}
          </div>
        </div>
      </div>
      <Transition name="fade" classes={styles}>
        {isModalOpen ? (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
            <div
              data-lenis-prevent=""
              className={classNames([
                'relative w-full rounded-3xl bg-white dark:bg-[#1E1F22] p-6 md:p-8 shadow-2xl max-h-[90dvh] overflow-y-auto',
                langkahModal === 'profil' ? 'max-w-[640px]' : 'max-w-[500px]',
              ])}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F3F4F6] dark:bg-[#2A2B2F] flex items-center justify-center hover:scale-110 transition"
              >
                {' '}
                ✕{' '}
              </button>
              {langkahModal === 'lead' ? (
                <div className="flex flex-col gap-y-2 mb-6">
                  <p className="text-[28px] font-semibold text-[#195279] dark:text-white">
                    {t('home.faceTracker.modal.title')}
                  </p>
                  <p className="text-[#6B7280] dark:text-[#A1A1AA]">{t('home.faceTracker.modal.description')}</p>
                </div>
              ) : null}
              {langkahModal === 'lead' ? (
                <form
                  className="flex flex-col gap-y-4"
                  onSubmit={(event) => {
                    event.preventDefault()
                    submitForm()
                  }}
                >
                  <input required type="hidden" value={form.deviceId} name="deviceId" />
                  <div className="flex flex-col gap-y-2">
                    <label className="text-sm font-medium text-[#374151] dark:text-white">
                      {t('home.faceTracker.modal.firstName')}
                    </label>
                    <input
                      required
                      value={form.firstName}
                      onChange={(event) => updateForm('firstName', event.target.value)}
                      type="text"
                      placeholder={t('home.faceTracker.modal.firstNamePlaceholder')}
                      className="w-full rounded-xl border border-[#D1D5DB] dark:border-[#3F3F46] bg-white dark:bg-[#27272A] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2E97DF] text-black dark:text-white"
                    />
                  </div>
                  <div className="w-full h-auto flex flex-row justify-between items-center gap-x-5">
                    <div className="w-full h-auto flex flex-col gap-y-2">
                      <label className="text-sm font-medium text-[#374151] dark:text-white">
                        {t('home.faceTracker.modal.businessEmail')}
                      </label>
                      <input
                        required
                        value={form.businessEmail}
                        onChange={(event) => updateForm('businessEmail', event.target.value)}
                        type="email"
                        placeholder={t('home.faceTracker.modal.businessEmailPlaceholder')}
                        className="w-full rounded-xl border border-[#D1D5DB] dark:border-[#3F3F46] bg-white dark:bg-[#27272A] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2E97DF] text-black dark:text-white"
                      />
                    </div>
                    <div className="w-full h-auto flex flex-col gap-y-2">
                      <label className="text-sm font-medium text-[#374151] dark:text-white">
                        {t('home.faceTracker.modal.companyName')}
                      </label>
                      <input
                        required
                        value={form.companyName}
                        onChange={(event) => updateForm('companyName', event.target.value)}
                        type="text"
                        placeholder={t('home.faceTracker.modal.companyNamePlaceholder')}
                        className="w-full rounded-xl border border-[#D1D5DB] dark:border-[#3F3F46] bg-white dark:bg-[#27272A] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2E97DF] text-black dark:text-white"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-y-2">
                    <label className="text-sm font-medium text-[#374151] dark:text-white">
                      {t('home.faceTracker.modal.goals')}
                    </label>
                    <textarea
                      required
                      value={form.goals}
                      onChange={(event) => updateForm('goals', event.target.value)}
                      rows={4}
                      placeholder={t('home.faceTracker.modal.goalsPlaceholder')}
                      className="w-full rounded-xl border border-[#D1D5DB] dark:border-[#3F3F46] bg-white dark:bg-[#27272A] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2E97DF] text-black dark:text-white resize-none"
                    />
                  </div>
                  <div className="flex flex-row gap-x-3 items-start">
                    <input
                      required
                      checked={form.agreeMarketing}
                      onChange={(event) => updateForm('agreeMarketing', event.target.checked)}
                      type="checkbox"
                      id="agreeMarketing"
                      className="mt-1 w-4 h-4 shrink-0 accent-[#2E97DF] cursor-pointer"
                    />
                    <label
                      htmlFor="agreeMarketing"
                      className="text-sm text-[#6B7280] dark:text-[#A1A1AA] leading-relaxed cursor-pointer"
                    >
                      {t('home.faceTracker.modal.consentBefore')}{' '}
                      <span className="text-[#195279] dark:text-white font-medium">Seleris AI</span>{' '}
                      {t('home.faceTracker.modal.consentAfter')}{' '}
                      <a href="/privacy" className="text-[#2E97DF] hover:underline cursor-pointer">
                        {t('home.faceTracker.modal.privacyPolicy')}
                      </a>{' '}
                      {t('home.faceTracker.modal.consentWithdraw')} <span className="text-red-400">*</span>
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={!form.agreeMarketing || mengirim}
                    className={classNames([
                      'mt-4 w-full rounded-xl py-3 text-white font-medium transition',
                      form.agreeMarketing
                        ? 'bg-gradient-to-r from-[#1E6493] to-[#2E97DF] hover:scale-[1.02] cursor-pointer'
                        : 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed opacity-60',
                    ])}
                  >
                    {t('home.faceTracker.modal.submit')}
                  </button>
                </form>
              ) : (
                <SdkProfileForm onSubmit={lanjutKeScan} />
              )}
            </div>
          </div>
        ) : null}
      </Transition>
    </div>
  )
}
