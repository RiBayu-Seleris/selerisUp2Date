import type { HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './FaceVisual.module.css'

const FACE_MESH_PATH =
  'M107 22L60 46M107 22L154 46M60 46L36 96M154 46L178 96M107 22L107 72M60 46L107 72M154 46L107 72M60 46L70 100' +
  'M154 46L144 100M36 96L70 100M178 96L144 100M107 72L70 100M107 72L144 100M70 100L107 132M144 100L107 132' +
  'M70 100L52 164M144 100L162 164M36 96L52 164M178 96L162 164M107 132L84 166M107 132L130 166M84 166L107 176' +
  'M130 166L107 176M52 164L84 166M162 164L130 166M52 164L72 208M162 164L142 208M84 166L72 208M130 166L142 208' +
  'M72 208L107 232M142 208L107 232M107 176L107 232M107 176L72 208M107 176L142 208M70 100L84 166M144 100L130 166'

const FACE_LANDMARKS = [
  [107, 22],
  [60, 46],
  [154, 46],
  [36, 96],
  [178, 96],
  [70, 100],
  [144, 100],
  [107, 132],
  [84, 166],
  [130, 166],
  [107, 176],
  [52, 164],
  [162, 164],
  [107, 232],
  [72, 208],
  [142, 208],
  [107, 72],
]

export interface FaceVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: SolutionKeyFeature
}

export default function FaceVisual(props: FaceVisualProps) {
  const { textKey, feature: _feature, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <svg className={styles.faceMesh} viewBox="0 0 214 252">
        <path d={FACE_MESH_PATH} />
        {FACE_LANDMARKS.map(([horizontal, vertical]) => (
          <circle key={`${horizontal}-${vertical}`} cx={horizontal} cy={vertical} r="3" />
        ))}
      </svg>
      <div className={styles.faceBeam} />
      <p className={styles.faceTag}>
        <b>{t(`${textKey}.value`)}</b>
        <span>{t(`${textKey}.label`)}</span>
      </p>
    </div>
  )
}
