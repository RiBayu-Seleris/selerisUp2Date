import { Fragment } from 'react'
import type { CSSProperties, HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './CodeVisual.module.css'

export interface CodeVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: Extract<SolutionKeyFeature, { visual: 'code' }>
}

export default function CodeVisual(props: CodeVisualProps) {
  const { textKey, feature, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div
      className={classNames('solution-feature-visual', styles.codeVisual, className)}
      aria-hidden="true"
      {...attributes}
    >
      <div className={styles.codePanel}>
        {feature.lines.map((line, lineIndex) => (
          <p key={lineIndex} style={{ '--line-index': lineIndex } as CSSProperties}>
            {line.map((token, tokenIndex) => (
              <Fragment key={tokenIndex}>
                {token.kind === 'comment' ? (
                  <i>{t(`${textKey}.comment`)}</i>
                ) : token.kind === 'value' ? (
                  <em>{token.text}</em>
                ) : (
                  token.text
                )}
              </Fragment>
            ))}
          </p>
        ))}
      </div>
    </div>
  )
}
