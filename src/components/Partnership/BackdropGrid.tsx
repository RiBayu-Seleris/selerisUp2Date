import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

const GRID_VARIANTS = {
  light: classNames(
    'bg-[linear-gradient(rgba(11,49,70,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(11,49,70,0.06)_1px,transparent_1px)]',
    'dark:bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]',
  ),
  inverse:
    'bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)]',
}

export type BackdropGridVariant = keyof typeof GRID_VARIANTS

export interface BackdropGridProps extends ComponentPropsWithRef<'div'> {
  variant?: BackdropGridVariant
}

export default function BackdropGrid(props: BackdropGridProps) {
  const { variant = 'light', className, ...attributes } = props

  return (
    <div
      className={classNames('absolute bg-[length:32px_32px]', GRID_VARIANTS[variant], className)}
      aria-hidden="true"
      {...attributes}
    />
  )
}
