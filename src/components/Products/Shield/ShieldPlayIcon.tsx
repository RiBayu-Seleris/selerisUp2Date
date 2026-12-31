import type { SVGProps } from 'react'

export default function ShieldPlayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4.5 3.2c-.3.3-.5.8-.5 1.4v14.8c0 .6.2 1.1.5 1.4l8.3-8.8-8.3-8.8Z" fill="currentColor" />
      <path d="m15.6 15-2.8-3 2.8-3 3.6 2c1 .6 1 1.5 0 2l-3.6 2Z" fill="currentColor" opacity=".75" />
      <path d="M5.4 21.4c.4.2.9.1 1.4-.2l8.8-5-2.8-3-7.4 8.2Z" fill="currentColor" opacity=".55" />
      <path d="M5.4 2.6 12.8 11l2.8-3-8.8-5c-.5-.3-1-.4-1.4-.2Z" fill="currentColor" opacity=".9" />
    </svg>
  )
}
