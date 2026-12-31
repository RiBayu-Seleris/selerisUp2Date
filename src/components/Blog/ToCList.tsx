import { useState } from 'react'
import type { TocHeading } from './tableOfContents'
import { classNames } from '@/utils/classNames'

export interface ToCListProps {
  items?: TocHeading[]
  offset?: number
}

export default function ToCList({ items = [], offset = 130 }: ToCListProps) {
  const [activeId, setActiveId] = useState<string | null>(null)

  const scrollToId = (id: string) => {
    const element = document.getElementById(id)
    if (!element) return
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top, behavior: 'smooth' })
    history.replaceState(null, '', `#${id}`)
    setActiveId(id)
  }

  return (
    <ol className="list-decimal list-outside pl-4 space-y-2">
      {items.map((item, index) => (
        <li
          key={index}
          className={classNames([
            'hover:text-[#2AB857] cursor-pointer',
            activeId === item.id ? 'text-[#2AB857] font-[400]' : 'text-[#909090]',
          ])}
        >
          <a
            href={'#' + item.id}
            onClick={(event) => {
              event.preventDefault()
              scrollToId(item.id)
            }}
          >
            <span className="text-[14px]">{item.content}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}
