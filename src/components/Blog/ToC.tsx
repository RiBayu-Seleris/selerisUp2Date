import ToCList from '@/components/Blog/ToCList'
import { useCallback, useState } from 'react'
import { collectHeadings, groupHeadings } from './tableOfContents'
import type { TocHeading } from './tableOfContents'
import { useI18n } from '@/i18n'

const MOBILE_BREAKPOINT = 768
const MOBILE_OFFSET = 80
const DESKTOP_OFFSET = 130

export default function ToC() {
  const { t } = useI18n()
  const [groupedHeadings, setGroupedHeadings] = useState<TocHeading[]>([])
  const [offset] = useState(() => (window.innerWidth < MOBILE_BREAKPOINT ? MOBILE_OFFSET : DESKTOP_OFFSET))

  const collectOnMount = useCallback((element: HTMLDivElement | null) => {
    if (element) setGroupedHeadings(groupHeadings(collectHeadings()))
  }, [])

  return (
    <div
      ref={collectOnMount}
      className="w-full h-auto p-[1px] rounded-[10px] bg-[#D9D9D9] dark:bg-gradient-to-tl dark:from-[#17181A] dark:from-45% dark:to-[#565656]"
    >
      <div className="h-auto flex flex-col p-4 gap-y-2 rounded-[10px] bg-[#FAFAFA] dark:bg-[#1D1F23]">
        <p className="text-[#195279] font-[500] text-[16px] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
          {t('blog.content')}
        </p>
        <ToCList items={groupedHeadings} offset={offset} />
      </div>
    </div>
  )
}
