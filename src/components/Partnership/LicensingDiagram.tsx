import type { CSSProperties, ComponentPropsWithRef } from 'react'
import LicensingModelVisual from '@/components/Partnership/LicensingModelVisual'
import {
  LICENSING_CARD_CLASS,
  LICENSING_CARD_TEXT_CLASS,
  LICENSING_CARD_TITLE_CLASS,
} from '@/components/Partnership/licensingStyles'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { classNames } from '@/utils/classNames'
import styles from './LicensingDiagram.module.css'

export interface LicensingDiagramModel {
  key: number
  title: string
  description: string
  feature: SolutionKeyFeature
  textKey: string
}

export interface LicensingDiagramProps extends ComponentPropsWithRef<'ul'> {
  models: LicensingDiagramModel[]
  coreLabel: string
}

const CARD_STAGGER_MS = 120
const MODELS_PER_ROW = 2

function placementClass(index: number) {
  const side = index % MODELS_PER_ROW === 0 ? styles.modelLeft : styles.modelRight
  const row = index < MODELS_PER_ROW ? styles.modelTop : styles.modelBottom
  return classNames(side, row)
}

function PulseMark() {
  return (
    <svg className={styles.pulse} viewBox="0 0 48 20" fill="none" aria-hidden="true">
      <path
        d="M1 11h9l3-5 4 11 5-15 4 13 3-4h18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LineSegment({ className }: { className: string }) {
  return (
    <span className={classNames(styles.line, className)}>
      <span className={styles.lineFill} />
    </span>
  )
}

export default function LicensingDiagram(props: LicensingDiagramProps) {
  const { models, coreLabel, className, ...attributes } = props

  return (
    <ul data-aos="partnership-licensing" className={classNames(styles.diagram, className)} {...attributes}>
      <li className={styles.hub} aria-hidden="true">
        <LineSegment className={classNames(styles.spoke, styles.spokeLeft)} />
        <LineSegment className={classNames(styles.spoke, styles.spokeRight)} />
        <LineSegment className={classNames(styles.rail, styles.railLeft)} />
        <LineSegment className={classNames(styles.rail, styles.railRight)} />
        <span className={styles.orbit}>
          <span className={styles.satelliteTrack}>
            <span className={styles.satellite} />
          </span>
        </span>
        <span className={styles.core}>
          <PulseMark />
          <span className={styles.coreLabel}>{coreLabel}</span>
        </span>
      </li>
      {models.map((model, index) => (
        <li
          key={model.key}
          className={classNames(styles.model, placementClass(index), LICENSING_CARD_CLASS)}
          style={{ '--card-delay': `${index * CARD_STAGGER_MS}ms` } as CSSProperties}
        >
          <span className={classNames(styles.line, styles.connector)} aria-hidden="true">
            <span className={styles.lineFill} />
            <span className={styles.dataDot} />
          </span>
          <LicensingModelVisual className={styles.modelVisual} feature={model.feature} textKey={model.textKey} />
          <div className="px-3.5 pb-4 pt-4 sm:px-4 sm:pb-5">
            <h3 className={LICENSING_CARD_TITLE_CLASS}>{model.title}</h3>
            <p className={LICENSING_CARD_TEXT_CLASS}>{model.description}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
