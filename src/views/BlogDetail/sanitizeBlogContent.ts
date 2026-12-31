import DOMPurify from 'dompurify'

const BLOCK_SELECTOR = 'p, h1, h2, h3, h4, h5, h6, div, li, blockquote'
const MEDIA_SELECTOR = 'img, video, iframe, picture, svg, hr, table'

export function sanitizeBlogContent(raw: string | null | undefined) {
  if (!raw) return ''

  const clean = DOMPurify.sanitize(raw)
  const doc = new DOMParser().parseFromString(clean, 'text/html')

  doc.body.querySelectorAll(BLOCK_SELECTOR).forEach((element) => {
    const hasText = (element.textContent ?? '').replace(/\u00a0/g, ' ').trim() !== ''
    const hasMedia = element.querySelector(MEDIA_SELECTOR)
    if (!hasText && !hasMedia) element.remove()
  })

  return doc.body.innerHTML
}
