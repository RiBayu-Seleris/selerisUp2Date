import type { HTMLAttributes } from 'react'
import { useLocation } from 'react-router'
import RouterLink from '@/components/RouterLink'
import { classNames } from '@/utils/classNames'

export interface NavLinkProps extends HTMLAttributes<HTMLElement> {
  href: string
}

const ASSURE_PATH = '/product/assure'
const SHIELD_PATH = '/product/shield'
const CREDIT_COVER_PATH = '/product/credit-cover'
const SHIELD_HEADER_FALLBACK_HEIGHT = 90
const SHIELD_HEADER_GAP = 24
const CREDIT_COVER_HEADER_FALLBACK_HEIGHT = 72
const CREDIT_COVER_HEADER_GAP = 16

function sectionOffset(id: string) {
  if (id === 'about') return -100
  if (id === 'howapplicationwork') return -400
  return -20
}

function fixedHeaderHeight(fallbackHeight: number) {
  const header = document.querySelector<HTMLElement>('header.fixed')
  return header?.offsetHeight || fallbackHeight
}

function documentTop(element: HTMLElement) {
  let top = 0
  let node: HTMLElement | null = element
  while (node) {
    top += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return top
}

function scrollToId(id: string, pathname: string) {
  const element = document.getElementById(id)
  if (!element) return

  let yOffset = sectionOffset(id)
  if (pathname === SHIELD_PATH) {
    yOffset = -(fixedHeaderHeight(SHIELD_HEADER_FALLBACK_HEIGHT) + SHIELD_HEADER_GAP)
  }

  let targetY = element.getBoundingClientRect().top + window.pageYOffset + yOffset
  if (pathname === CREDIT_COVER_PATH) {
    const headerHeight = fixedHeaderHeight(CREDIT_COVER_HEADER_FALLBACK_HEIGHT)
    targetY = Math.max(0, documentTop(element) - headerHeight - CREDIT_COVER_HEADER_GAP)
  }

  window.scrollTo({ top: targetY, behavior: 'smooth' })
  history.replaceState(history.state, '', `#${id}`)
}

export default function NavLink({ href, className, children, ...attributes }: NavLinkProps) {
  const location = useLocation()
  const isActive = location.pathname === ASSURE_PATH || location.pathname === href
  const linkClassName = classNames(['relative inline-block font-medium', isActive ? 'text-[#374151]' : ''], className)

  if (href.startsWith('#')) {
    return (
      <button
        aria-label="Nav Link Product"
        className={linkClassName}
        {...attributes}
        onClick={() => scrollToId(href.replace('#', ''), location.pathname)}
      >
        {children}
      </button>
    )
  }

  return (
    <RouterLink to={href} className={linkClassName} {...attributes}>
      {children}
    </RouterLink>
  )
}
