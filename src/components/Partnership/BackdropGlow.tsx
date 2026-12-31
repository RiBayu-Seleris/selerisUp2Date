import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './BackdropGlow.module.css'

export interface BackdropGlowProps extends ComponentPropsWithRef<'div'> {
  isReverse?: boolean
}

export default function BackdropGlow(props: BackdropGlowProps) {
  const { isReverse = false, className, ...attributes } = props

  return (
    <div
      className={classNames(styles.glow, isReverse ? styles.glowReverse : '', 'absolute rounded-full', className)}
      aria-hidden="true"
      {...attributes}
    />
  )
}
