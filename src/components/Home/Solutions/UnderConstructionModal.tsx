import { createPortal } from 'react-dom'
import Transition from '@/components/motion/Transition'
import { useI18n } from '@/i18n'

interface UnderConstructionModalProps {
  open: boolean
  onClose: () => void
}

export default function UnderConstructionModal({ open, onClose }: UnderConstructionModalProps) {
  const { t } = useI18n()

  return createPortal(
    <Transition
      enterActiveClass="transition-opacity duration-200 ease-out"
      leaveActiveClass="transition-opacity duration-150 ease-in"
      enterFromClass="opacity-0"
      leaveToClass="opacity-0"
    >
      {open ? (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target !== event.currentTarget) return
            onClose()
          }}
        >
          <div className="relative bg-white dark:bg-[#1D2426] rounded-2xl shadow-xl p-8 w-[90%] max-w-md flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#ADF9C5] dark:bg-[#2AB857]/20 flex items-center justify-center text-4xl">
              {' '}
              🚧{' '}
            </div>
            <h2 className="text-[20px] font-[700] text-[#374151] dark:text-white">{t('underConstruction.title')}</h2>
            <p className="text-[14px] text-[#9CA3AF] text-center dark:text-[#D1D5DB]">
              {t('underConstruction.description')}
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2 bg-[#2AB857] hover:bg-[#22a04a] text-white text-[14px] font-[600] rounded-xl transition-colors duration-200"
            >
              {t('underConstruction.close')}
            </button>
          </div>
        </div>
      ) : null}
    </Transition>,
    document.body,
  )
}
