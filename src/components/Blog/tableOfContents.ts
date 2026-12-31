import { slugifyWithCounter } from '@sindresorhus/slugify'

export interface TocHeading {
  id: string
  level: number
  content: string
  subheadings: TocHeading[]
}

const HEADING_SELECTOR = 'h1, h2, h3, h4, h5, h6'

export function collectHeadings(): TocHeading[] {
  const slugify = slugifyWithCounter()
  const content = window.document.querySelector('#content')
  if (!content) return []
  return Array.from(content.querySelectorAll<HTMLElement>(HEADING_SELECTOR)).map((element) => {
    const id = slugify(element.innerText)
    element.setAttribute('id', id)
    return {
      id,
      level: parseInt(element.tagName.charAt(1), 10),
      content: element.innerText,
      subheadings: [],
    }
  })
}

export function groupHeadings(headings: TocHeading[]) {
  const items = [...headings]
  for (let index = items.length - 1; index >= 0; index--) {
    const currentItem = items[index]
    const parentItem = items.findLast((item, itemIndex) => item.level < currentItem.level && itemIndex < index)
    if (parentItem) {
      parentItem.subheadings.unshift(currentItem)
      items.splice(index, 1)
    }
  }
  return items
}
