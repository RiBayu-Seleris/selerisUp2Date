import type { HTMLAttributes } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './FeaturePanel.module.css'

export interface FeaturePanelProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  note: string
}

export default function FeaturePanel(props: FeaturePanelProps) {
  const { title, note, children, className, ...attributes } = props

  return (
    <div className={classNames(styles.featurePanel, className)} {...attributes}>
      <p className={styles.featurePanelHead}>
        <b>{title}</b>
        <span>{note}</span>
      </p>
      {children}
    </div>
  )
}
