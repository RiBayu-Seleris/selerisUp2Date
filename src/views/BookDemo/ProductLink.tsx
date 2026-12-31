import type { ReactNode } from 'react'
import RouterLink from '@/components/RouterLink'

interface ProductLinkProps {
  url: string
  className: string
  children: ReactNode
}

export default function ProductLink({ url, className, children }: ProductLinkProps) {
  if (url.startsWith('http')) {
    return (
      <a href={url} className={className}>
        {children}
      </a>
    )
  }
  return (
    <RouterLink to={url} className={className}>
      {children}
    </RouterLink>
  )
}
