import type { ComponentPropsWithRef, MouseEvent } from 'react'
import { useLocation } from 'react-router'
import RouterLink from '@/components/RouterLink'
import { useSidebarStore } from '@/stores/sidebar'
import { classNames } from '@/utils/classNames'

export interface NavlinkProps extends ComponentPropsWithRef<'a'> {
  href: string
  target?: string
}

const isExternal = (url: string) => /^https?:\/\//.test(url)

export default function Navlink(props: NavlinkProps) {
  const { href, target = '_self', children, className, onClick, ...rootProps } = props
  const { pathname } = useLocation()
  const sidebar = useSidebarStore()

  function handleCurrentPageClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname === href) {
      sidebar.close()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    onClick?.(event)
  }

  return isExternal(href) ? (
    <a
      href={href}
      target={target}
      rel="noopener noreferrer"
      className={classNames('relative inline-block justify-start text-start', className)}
      onClick={onClick}
      {...rootProps}
    >
      {children}
    </a>
  ) : (
    <RouterLink
      to={href}
      target={target}
      className={classNames(
        'relative inline-block justify-start text-start',
        pathname === href ? 'text-[#18AB53] dark:text-[#EEEEEE]' : '',
        className,
      )}
      onClick={handleCurrentPageClick}
      {...rootProps}
    >
      {children}
    </RouterLink>
  )
}
