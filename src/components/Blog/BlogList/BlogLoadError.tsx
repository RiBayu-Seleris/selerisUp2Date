import { useI18n } from '@/i18n'

interface BlogLoadErrorProps {
  onRetry: () => void
}

export default function BlogLoadError({ onRetry }: BlogLoadErrorProps) {
  const { t } = useI18n()

  return (
    <div className="w-full h-auto mt-10 px-8 xl:px-0">
      <div className="w-full rounded-lg bg-[#D9D9D9] p-[1px] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]">
        <div
          role="alert"
          className="w-full flex flex-col items-center text-center rounded-lg bg-[#FAFAFA] dark:bg-[#1D1F23] px-6 py-14 md:py-20"
        >
          <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#195279]/10 text-[#195279] dark:bg-[#FAFAFA]/10 dark:text-[#D4D4D4]">
            <svg
              aria-hidden="true"
              className="w-8 h-8 md:w-10 md:h-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22.61 16.95A5 5 0 0 0 18 10h-1.26a8 8 0 0 0-7.05-6M5 5a8 8 0 0 0 4 15h9a5 5 0 0 0 1.7-.3" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          </div>
          <p className="mt-6 text-[20px] md:text-[24px] font-[500] text-[#195279] dark:text-[#FAFAFA]">
            {t('blog.loadErrorTitle')}
          </p>
          <p className="mt-2 max-w-md text-[14px] md:text-[16px] text-[#6E6E6E] dark:text-[#B8B8B8]">
            {t('blog.loadErrorText')}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-8 inline-flex items-center gap-x-2 px-6 py-2.5 rounded-full bg-[#2AB857] hover:bg-[#22a04a] text-white text-[14px] md:text-[16px] font-[500] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2AB857]/60"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 md:w-5 md:h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>{' '}
            {t('blog.retry')}
          </button>
        </div>
      </div>
    </div>
  )
}
