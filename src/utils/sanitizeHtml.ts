import DOMPurify from 'dompurify'

export function bersihkanHtml(html: unknown): string {
  if (!html) return ''
  return DOMPurify.sanitize(String(html))
}
