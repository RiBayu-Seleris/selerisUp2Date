import { useEffect, useRef, useState } from 'react'
import { useRouterPush } from '@/router/useRouterPush'
import { useJobApplyStore } from '@/stores/jobApply'
import type { SelectedJob } from '@/stores/jobApply'
import BoardFill from '@/components/icons/BoardFill'
import ProfileFill from '@/components/icons/ProfileFill'
import MapPin from '@/components/icons/MapPin'
import CloseIcon from '@/components/icons/CloseIcon'
import Instagram from '@/components/icons/Instagram'
import Tiktok from '@/components/icons/Tiktok'
import LinkedIn from '@/components/icons/Linkedin'
import { timeAgo } from '@/components/Helper/timeAgo'
import { formatNumberSeparator } from '@/components/Helper/numberFormat'
import Transition from '@/components/motion/Transition'
import styles from './CareerList.module.css'
import { useI18n } from '@/i18n'

interface CareerJob extends SelectedJob {
  title?: string
  department?: string
  work_type?: string
  location?: string
  employment_level?: string
  salary_status?: boolean
  salary_currency?: string
  salary_min?: number | string
  salary_max?: number | string
  posted_at?: string
  description?: string
  responsibilities?: string
  requirements?: string
  benefits?: string
}

const jobs: CareerJob[] = []

function useBodyScrollLock(isLocked: boolean) {
  const previousLockedRef = useRef(isLocked)

  useEffect(() => {
    if (previousLockedRef.current === isLocked) return
    previousLockedRef.current = isLocked
    document.body.style.overflow = isLocked ? 'hidden' : 'auto'
  }, [isLocked])
}

export default function CareerList() {
  const { t } = useI18n()
  const push = useRouterPush()
  const { setJob, clearJob } = useJobApplyStore()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedJob, setSelectedJob] = useState<CareerJob | null>(null)

  useBodyScrollLock(isModalOpen)

  useEffect(() => {
    clearJob()
  }, [clearJob])

  const openModal = (job: CareerJob) => {
    setSelectedJob(job)
    setIsModalOpen(true)
  }

  const closeModal = () => setIsModalOpen(false)

  const handleApply = () => {
    if (selectedJob) setJob(selectedJob)
    push('/careers/apply')
  }

  return (
    <>
      {jobs.length === 0 ? (
        <div className="w-full h-auto flex px-8 lg:px-0">
          <div className="w-full h-auto p-[1px] bg-[#E3E3E3] dark:bg-gradient-to-r dark:from-[#1D2426] dark:to-[#BCBCBC]/50 rounded-lg">
            <div className="flex w-auto bg-white py-4 rounded-lg gap-5 dark:bg-[#1D2426] justify-center items-center max-smallest:px-6 px-14 lg:px-0">
              <span className="max-smallest:text-[14px] text-[16px] text-center">{t('careers.noOpenings')}</span>
            </div>
          </div>
        </div>
      ) : (
        <section className="relative z-0 w-full h-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:mt-10 gap-4 xl:gap-6 px-8 md:px-8 xl:px-0 mt-10">
          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => {
                openModal(job)
              }}
              className="w-full h-auto rounded-[10px] p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A] dark:to-[#565656] transition-all duration-300 hover:scale-[1.03]"
            >
              <div className="flex flex-col w-full h-full p-5 rounded-[9px] bg-[#FAFAFA] dark:bg-[#1D1F23] cursor-pointer">
                <div className="w-full h-full flex items-start">
                  <p className="lg:text-[18px] xl:text-[22px] text-[#2AB857] font-[600]">
                    {job.employment_level} - {job.title}
                  </p>
                </div>
                <div className="w-full h-auto mt-1 lg:mt-3">
                  <p className="text-[12px] text-[#B8B8B8] font-[400]">{timeAgo(job.posted_at, t)}</p>
                </div>
                <div className="flex flex-wrap sm:flex-col md:flex-row md:flex-wrap gap-x-3 gap-y-2 sm:gap-y-2 mt-4 lg:mt-6 pr-0 lg:pr-4 xl:pr-0">
                  <div className="max-w-fit flex flex-row items-center gap-x-2 bg-[#FAFAFA] dark:bg-[#2D2F33] text-[#195279] dark:text-[#FAFAFA] px-5 lg:px-5 py-1 rounded-full border-[1px] border-[#DADADA] dark:border-none">
                    <BoardFill sizes="w-[16px] h-[16px] lg:w-[20px] lg:h-[20px] xl:w-[24px] xl:h-[24px]" />
                    <p className="font-[400] text-[12px] lg:text-[12px] xl:text-[14px]">
                      {job.department} {t('misc.department')}
                    </p>
                  </div>
                  <div className="max-w-fit flex flex-row items-center gap-x-2 bg-[#FAFAFA] dark:bg-[#2D2F33] text-[#195279] dark:text-[#FAFAFA] px-5 lg:px-5 py-1 rounded-full border-[1px] border-[#DADADA] dark:border-none">
                    <ProfileFill sizes="w-[16px] h-[16px] lg:w-[20px] lg:h-[20px] xl:w-[24px] xl:h-[24px]" />
                    <p className="font-[400] text-[12px] lg:text-[12px] xl:text-[14px]">{job.work_type}</p>
                  </div>
                  <div className="max-w-fit flex flex-row items-center gap-x-2 bg-[#FAFAFA] dark:bg-[#2D2F33] text-[#195279] dark:text-[#FAFAFA] px-5 lg:px-5 py-1 rounded-full border-[1px] border-[#DADADA] dark:border-none">
                    <MapPin sizes="w-[16px] h-[16px] lg:w-[20px] lg:h-[20px] xl:w-[24px] xl:h-[24px]" />
                    <p className="font-[400] text-[12px] lg:text-[12px] xl:text-[14px]">{job.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}
      <Transition name="fade" classes={styles}>
        {isModalOpen ? (
          <div className="fixed inset-0 z-50 flex flex-col transition-all duration-300 overflow-auto bg-[#1C1B1B]/80">
            <Transition name="slide" appear classes={styles}>
              <div className="ml-auto w-full h-auto p-5 lg:p-20 z-50">
                <div className="w-full h-full bg-white dark:bg-[#17181A] relative z-50 flex flex-col items-center rounded-3xl">
                  <div className="relative w-full h-auto flex flex-col bg-[#2AB857] py-10 lg:py-14 px-8 lg:px-20 rounded-t-3xl">
                    <div
                      onClick={closeModal}
                      className="w-auto h-auto absolute top-6 right-6 bg-[#94FBB5] rounded-full text-[#2AB857] cursor-pointer"
                    >
                      <CloseIcon className="w-auto h-[28px] lg:h-[36px]" />
                    </div>
                    <div className="w-full h-auto text-[#FAFAFA]">
                      <p className="text-[16px] lg:text-[20px] font-[400]">{t('careers.growWith')}</p>
                    </div>
                    <div className="w-full h-auto text-[#FAFAFA]">
                      <p className="text-[36px] lg:text-[48px] font-[600]">Seleris</p>
                    </div>
                  </div>
                  <div className="w-full h-auto py-8">
                    <div className="w-full h-auto px-8 lg:px-20">
                      <p className="text-[16px] lg:text-[24px] xl:text-[28px] font-[600] text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                        {selectedJob?.employment_level} - {selectedJob?.title} <br className="block sm:hidden" />
                        {selectedJob?.salary_status ? (
                          <span className="text-[14px] lg:text-[16px] xl:text-[18px] text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                            {' '}
                            ( {selectedJob?.salary_currency} {formatNumberSeparator(selectedJob?.salary_min)} -{' '}
                            {formatNumberSeparator(selectedJob?.salary_max)} ){' '}
                          </span>
                        ) : null}
                      </p>
                    </div>
                    <div className="w-full h-auto mt-2 lg:mt-1 px-8 lg:px-20">
                      <p className="text-[12px] lg:text-[16px] font-[400] text-[#B8B8B8] dark:text-[#B8B8B8]">
                        {timeAgo(selectedJob?.posted_at, t)}
                      </p>
                    </div>
                    <div className="w-full h-auto flex flex-wrap lg:flex-row my-8 gap-y-3 lg:gap-y-0 gap-x-5 lg:gap-x-5 px-8 lg:px-20">
                      <div className="max-w-fit flex flex-row h-auto items-center gap-x-2 bg-[#FAFAFA] dark:bg-[#2D2F33] text-[#195279] dark:text-[#FAFAFA] px-5 lg:px-5 py-1 rounded-full border-[1px] border-[#DADADA] dark:border-none">
                        <BoardFill sizes="w-[16px] h-auto lg:w-[20px] lg:h-auto xl:w-[24px] xl:h-auto" />
                        <p className="font-[400] text-[12px] lg:text-[14px]">
                          {selectedJob?.department} {t('misc.department')}
                        </p>
                      </div>
                      <div className="max-w-fit flex flex-row items-center gap-x-2 bg-[#FAFAFA] dark:bg-[#2D2F33] text-[#195279] dark:text-[#FAFAFA] px-5 lg:px-5 py-1 rounded-full border-[1px] border-[#DADADA] dark:border-none">
                        <ProfileFill sizes="w-[16px] h-auto lg:w-[20px] lg:h-auto xl:w-[24px] xl:h-auto" />
                        <p className="font-[400] text-[12px] lg:text-[14px]">{selectedJob?.work_type}</p>
                      </div>
                      <div className="max-w-fit flex flex-row items-center gap-x-2 bg-[#FAFAFA] dark:bg-[#2D2F33] text-[#195279] dark:text-[#FAFAFA] px-5 lg:px-5 py-1 rounded-full border-[1px] border-[#DADADA] dark:border-none">
                        <MapPin sizes="w-[16px] h-auto lg:w-[20px] lg:h-auto xl:w-[24px] xl:h-auto" />
                        <p className="font-[400] text-[12px] lg:text-[14px]">{selectedJob?.location}</p>
                      </div>
                    </div>
                    {selectedJob?.description ? (
                      <div className="w-full h-auto mt-10 flex flex-col gap-y-5 px-8 lg:px-20">
                        <p className="text-[14px] sm:text-[16px] lg:text-[20px] xl:text-[20px] font-[400] text-[#323232] dark:text-[#B8B8B8]">
                          {selectedJob.description}
                        </p>
                      </div>
                    ) : null}
                    <div className="hidden sm:flex flex-row w-full h-auto gap-x-2 my-6 xl:my-10">
                      {Array.from({ length: 20 }, (_, position) => position + 1).map((i) => (
                        <div key={i} className="w-full h-[1px] bg-[#E1E1E1]" />
                      ))}
                    </div>
                    <div className="sm:hidden flex flex-row w-full h-auto gap-x-2 my-8">
                      {Array.from({ length: 15 }, (_, position) => position + 1).map((i) => (
                        <div key={i} className="w-full h-[1px] bg-[#E1E1E1]" />
                      ))}
                    </div>
                    {selectedJob?.responsibilities ? (
                      <div className="w-full h-auto mt-5 lg:mt-10 flex flex-col gap-y-2 text-[18px] font-[400] text-[#323232] dark:text-[#B8B8B8] px-8 lg:px-20">
                        <p className="text-[16px] lg:text-[20px] xl:text-[22px] font-semibold text-[#195279] dark:text-[#FAFAFA]">
                          {t('careers.tanggung_jawab_utama')}
                        </p>
                        <p className="text-[14px] lg:text-[18px] xl:text-[20px]">{selectedJob.responsibilities}</p>
                      </div>
                    ) : null}
                    {selectedJob?.requirements ? (
                      <div className="w-full h-auto mt-5 lg:mt-10 flex flex-col gap-y-2 text-[18px] font-[400] text-[#323232] dark:text-[#B8B8B8] px-8 lg:px-20">
                        <p className="text-[16px] lg:text-[20px] xl:text-[22px] font-semibold text-[#195279] dark:text-[#FAFAFA]">
                          {t('careers.kualifikasi')}
                        </p>
                        <p className="text-[14px] lg:text-[18px] xl:text-[20px]">{selectedJob.requirements}</p>
                      </div>
                    ) : null}
                    {selectedJob?.benefits ? (
                      <div className="w-full h-auto mt-5 lg:mt-10 flex flex-col gap-y-2 text-[18px] font-[400] text-[#323232] dark:text-[#B8B8B8] px-8 lg:px-20">
                        <p className="text-[16px] lg:text-[20px] xl:text-[22px] font-semibold text-[#195279] dark:text-[#FAFAFA]">
                          {t('careers.benefit')}
                        </p>
                        <p className="text-[14px] lg:text-[18px] xl:text-[20px]">{selectedJob.benefits}</p>
                      </div>
                    ) : null}
                    {selectedJob?.requirements ? (
                      <div className="w-full h-auto mt-5 lg:mt-10 flex flex-col gap-y-2 text-[18px] font-[400] text-[#323232] dark:text-[#B8B8B8] px-8 lg:px-20">
                        <p className="text-[16px] lg:text-[20px] xl:text-[22px] font-semibold text-[#195279] dark:text-[#FAFAFA]">
                          {t('careers.requirements')}
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                          {selectedJob.requirements.split(',').map((item, index) => (
                            <li key={index} className="text-[14px] lg:text-[18px] xl:text-[20px]">
                              {item.trim()}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                  <div className="relative bottom-0 flex flex-col sm:flex-row sm:justify-between gap-x-10 gap-y-5 lg:gap-y-0 w-full h-auto py-5 px-8 lg:px-20 bg-[#D6E8F4] dark:bg-gradient-to-r dark:from-[#424242] dark:from-[75%] dark:to-[#696969] rounded-b-3xl">
                    <div className="flex items-center w-full gap-x-4">
                      <p className="font-medium text-[#195279] dark:text-[#FAFAFA]">{t('careers.explore')}</p>
                      <div className="flex items-center gap-x-3">
                        <button
                          aria-label="Instagram"
                          className="w-auto h-8 lg:h-10 p-2 rounded-full text-[#195279] bg-[#92D1FC]"
                        >
                          <Instagram className="w-full h-full" />
                        </button>
                        <button
                          aria-label="Linkedin"
                          className="w-auto h-8 lg:h-10 p-2 rounded-full text-[#195279] bg-[#92D1FC]"
                        >
                          <LinkedIn className="w-full h-full" />
                        </button>
                        <button
                          aria-label="Tiktok"
                          className="w-auto h-8 lg:h-10 p-2 rounded-full text-[#195279] bg-[#92D1FC]"
                        >
                          <Tiktok className="w-full h-full" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-row lg:items-center justify-between lg:justify-end w-full h-auto gap-x-5">
                      <button
                        aria-label="Close Career Modals"
                        onClick={closeModal}
                        className="w-full h-auto lg:w-auto lg:h-auto p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-r dark:from-[#565656] dark:from-0% dark:to-[#BCBCBC] shadow-lg rounded-full cursor-pointer"
                      >
                        <div className="w-full h-full flex items-center justify-center px-10 lg:px-14 py-1.5 rounded-full bg-[#FFC9C9] dark:bg-[#E43939] text-[#FF0000]">
                          <p className="text-[12px] lg:text-[16px] xl:text-[20px] text-[#FF0000] font-500 dark:text-[#FAFAFA]">
                            {t('careers.close')}
                          </p>
                        </div>
                      </button>
                      <button
                        aria-label="Apply Career"
                        onClick={handleApply}
                        className="w-full h-auto lg:w-auto lg:h-auto p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-r dark:from-[#565656] dark:from-0% dark:to-[#BCBCBC] shadow-lg rounded-full cursor-pointer"
                      >
                        <div className="w-full h-full flex items-center justify-center px-10 lg:px-14 py-1.5 rounded-full bg-[#195279] dark:bg-gradient-to-br dark:from-[#195279] dark:from-[50%] dark:to-[#2E97DF] dark:to-[100%]">
                          <p className="text-[12px] lg:text-[16px] xl:text-[20px] text-[#FAFAFA] font-500 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                            {t('careers.apply')}
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        ) : null}
      </Transition>
    </>
  )
}
