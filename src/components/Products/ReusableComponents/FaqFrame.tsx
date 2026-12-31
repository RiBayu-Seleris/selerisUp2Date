import { useState } from 'react'
import type { HTMLAttributes } from 'react'
import { bersihkanHtml } from '@/utils/sanitizeHtml'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqFrameProps extends HTMLAttributes<HTMLDivElement> {
  Faq: FaqItem[]
  opencolortext?: string
}

const DESKTOP_ANSWER_TRANSITION = {
  enterActiveClass: 'transition-all duration-300 ease-out',
  enterFromClass: 'opacity-0',
  enterToClass: 'opacity-100',
  leaveActiveClass: 'transition-all duration-300 ease-in',
  leaveFromClass: 'opacity-100',
  leaveToClass: 'opacity-0',
}

const MOBILE_ANSWER_TRANSITION = {
  enterActiveClass: 'transition-all duration-500',
  enterFromClass: 'opacity-0',
  enterToClass: 'opacity-100',
  leaveActiveClass: 'transition-all duration-500',
  leaveFromClass: 'opacity-100',
  leaveToClass: 'opacity-0',
}

export default function FaqFrame({ Faq, opencolortext, className, ...attributes }: FaqFrameProps) {
  const [openedIndex, setOpenedIndex] = useState<string[]>([])
  const [openedIndexMobile, setOpenedIndexMobile] = useState<number | null>(null)
  const leftFaqs = Faq.filter((_, index) => index % 2 === 0)
  const rightFaqs = Faq.filter((_, index) => index % 2 !== 0)

  const toggle = (key: string) => {
    setOpenedIndex((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]))
  }

  const toggleMobile = (index: number) => {
    setOpenedIndexMobile((current) => (current === index ? null : index))
  }

  const questionClass = (isOpen: boolean) =>
    classNames([
      'flex-1 text-start font-medium text-[14px] lg:text-[14px]',
      isOpen ? opencolortext : 'text-blue-800 dark:text-white',
    ])

  return (
    <>
      <div
        {...attributes}
        className={classNames(
          className,
          'hidden md:grid md:grid-cols-2 lg:max-w-7xl mx-auto gap-y-5 gap-x-10 px-8 lg:px-16 xl:px-10',
        )}
      >
        <div className="flex flex-col gap-y-5">
          {leftFaqs.map((faq, index) => {
            const key = `left-${index}`
            const isOpen = openedIndex.includes(key)
            return (
              <div key={key} className="rounded-lg shadow-md bg-white dark:bg-gray-800">
                <button
                  aria-label="Open FAQ"
                  className="w-full flex items-center gap-x-3 px-6 py-4"
                  onClick={() => toggle(key)}
                >
                  <span className="text-[14px] lg:text-[18px]">
                    {isOpen ? (
                      <span className={classNames(opencolortext)}>–</span>
                    ) : (
                      <span className="text-blue-800 dark:text-white">+</span>
                    )}
                  </span>
                  <span className={questionClass(isOpen)}>{faq.question}</span>
                </button>
                <Transition {...DESKTOP_ANSWER_TRANSITION}>
                  {isOpen ? (
                    <div className="overflow-hidden transition-all duration-500">
                      <div
                        className="px-6 pb-4 text-sm text-gray-700 dark:text-gray-100"
                        dangerouslySetInnerHTML={{ __html: bersihkanHtml(faq.answer) }}
                      />
                    </div>
                  ) : null}
                </Transition>
              </div>
            )
          })}
        </div>
        <div className="flex flex-col gap-y-5">
          {rightFaqs.map((faq, index) => {
            const key = `right-${index}`
            const isOpen = openedIndex.includes(key)
            return (
              <div key={key} className="rounded-lg shadow-md bg-white dark:bg-gray-800">
                <button
                  aria-label="Open FAQ"
                  className="w-full flex items-center gap-x-3 px-6 py-4"
                  onClick={() => toggle(key)}
                >
                  <span className="text-[14px] lg:text-[18px]">
                    {isOpen ? (
                      <span className="text-green-500">–</span>
                    ) : (
                      <span className="text-blue-800 dark:text-white">+</span>
                    )}
                  </span>
                  <span className={questionClass(isOpen)}>{faq.question}</span>
                </button>
                <Transition {...DESKTOP_ANSWER_TRANSITION}>
                  {isOpen ? (
                    <div className="overflow-hidden">
                      <div
                        className="px-6 pb-4 text-sm text-gray-700 dark:text-gray-100"
                        dangerouslySetInnerHTML={{ __html: bersihkanHtml(faq.answer) }}
                      />
                    </div>
                  ) : null}
                </Transition>
              </div>
            )
          })}
        </div>
      </div>
      <div className="w-full flex md:hidden flex-col px-8 gap-y-5">
        {Faq.map((faq, index) => {
          const isOpen = openedIndexMobile === index
          return (
            <div
              key={index}
              className="w-full h-auto p-[0.7px] rounded-lg dark:bg-gradient-to-tr dark:from-[#565656] from-0% dark:to-[#BCBCBC]"
            >
              <div className="w-full rounded-lg shadow-md bg-[#FFFFFF] dark:bg-[#323232]">
                <button
                  aria-label="Open FAQ"
                  className="w-full flex flex-row gap-x-3 items-center px-6 py-4"
                  onClick={() => toggleMobile(index)}
                >
                  <span className="text-[14px]">
                    {isOpen ? (
                      <span className="text-[#2AB857] dark:text-[#52BD95]">−</span>
                    ) : (
                      <span className="text-[#195279] dark:text-[#FAFAFA]">+</span>
                    )}
                  </span>
                  <span
                    className={classNames(
                      'text-[14px] justify-start text-start',
                      isOpen ? 'text-[#2AB857] font-medium' : 'text-[#195279] dark:text-[#FAFAFA] font-medium',
                    )}
                  >
                    {faq.question}
                  </span>
                </button>
                <Transition {...MOBILE_ANSWER_TRANSITION}>
                  {isOpen ? (
                    <div
                      className="px-6 pb-4 text-[#363049] dark:text-[#FFFFFF] text-[14px]"
                      dangerouslySetInnerHTML={{ __html: bersihkanHtml(faq.answer) }}
                    />
                  ) : null}
                </Transition>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
