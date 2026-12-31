import type { AnchorHTMLAttributes } from 'react'
import { Link, useLocation, useResolvedPath, type To } from 'react-router'
import { classNames } from '@/utils/classNames'

const ACTIVE_CLASS = 'router-link-active'
const EXACT_ACTIVE_CLASS = 'router-link-exact-active'

export interface RouterLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: To
  replace?: boolean
}

function normalizePathname(pathname: string): string {
  const withoutTrailingSlash = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return decodeURI(withoutTrailingSlash).toLowerCase()
}

export default function RouterLink({ to, replace, className, children, ...anchorProps }: RouterLinkProps) {
  const location = useLocation()
  const resolvedPath = useResolvedPath(to)
  const isActive = normalizePathname(resolvedPath.pathname) === normalizePathname(location.pathname)

  return (
    <Link
      to={to}
      replace={replace}
      discover="none"
      className={classNames(className, isActive && ACTIVE_CLASS, isActive && EXACT_ACTIVE_CLASS)}
      aria-current={isActive ? 'page' : undefined}
      {...anchorProps}
    >
      {children}
    </Link>
  )
}
