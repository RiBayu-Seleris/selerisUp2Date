import { Fragment, useImperativeHandle } from 'react'
import type { ComponentPropsWithRef } from 'react'
import facePhoto from '@/assets/images/ai-face-scan.webp'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import {
  IH,
  IW,
  STAGES,
  aiTitleStyle,
  blockStyle,
  checks,
  dotD,
  faceBox,
  featD,
  hidden,
  meshD,
  meshWrap,
  outputs,
  panes,
  ppgD,
  resultStyle,
  rois,
  scanLine,
  strips,
  wires,
} from './AiLayers/scene'
import { useAiLayersAnimation } from './AiLayers/useAiLayersAnimation'
import styles from './AiLayers.module.css'

export interface AiLayersProps extends ComponentPropsWithRef<'div'> {}

export default function AiLayers(props: AiLayersProps) {
  const { className, ref, ...rootProps } = props
  const { t } = useI18n()
  const elements = useAiLayersAnimation(t)
  const paneOutline = classNames(styles.pane, styles.paneO)

  useImperativeHandle(ref, () => elements.root.current!, [elements.root])

  return (
    <div
      ref={elements.root}
      className={classNames(styles.fl, className)}
      role="img"
      aria-label={t('home.aiLayers.label')}
      {...rootProps}
    >
      <div className={styles.flView}>
        <div className={styles.flGlow} />
        <div ref={elements.stack} className={styles.flStack} aria-hidden="true">
          <div className={paneOutline} style={panes.back} />
          <div className={paneOutline} style={panes.result}>
            <div className={styles.out} style={resultStyle}>
              <div className={styles.ring}>
                <svg viewBox="0 0 72 72">
                  <circle className={styles.trk} cx="36" cy="36" r="33" />
                  <circle
                    ref={elements.arc}
                    className={styles.arc}
                    cx="36"
                    cy="36"
                    r="33"
                    pathLength="100"
                    strokeDasharray="100"
                    strokeDashoffset="100"
                  />
                </svg>
                <b ref={elements.score} />
              </div>
              <div className={styles.ocap}>
                {t('home.aiLayers.score')}
                <b ref={elements.level} />
              </div>
            </div>
          </div>
          <div className={paneOutline} style={panes.outputs}>
            {outputs.map((output, index) => (
              <Fragment key={output.key}>
                <i className={styles.nd} style={output.nodeStyle} />
                <span
                  ref={(element) => {
                    elements.labelEls.current[index] = element
                  }}
                  className={styles.ol}
                  style={output.labelStyle}
                >
                  {t(`home.aiLayers.outputs.${output.key}`)}
                  <b
                    ref={(element) => {
                      elements.valueEls.current[index] = element
                    }}
                  />
                </span>
              </Fragment>
            ))}
          </div>
          <div className={paneOutline} style={panes.hidden}>
            <span className={styles.aiT} style={aiTitleStyle}>
              <i />
              AI &amp; ML
            </span>
            {hidden.map((node, index) => (
              <i key={index} className={styles.hn} style={node.style} />
            ))}
          </div>
          <div className={paneOutline} style={panes.signal}>
            <div className={styles.blk} style={blockStyle}>
              <span className={styles.ttl}>{t('home.aiLayers.rgb')}</span>
              {strips.map((strip) => (
                <div key={strip.color} className={styles.strip} style={strip.style}>
                  <em>{strip.label}</em>
                  <span className={classNames(styles.wv, styles.wvRaw)}>
                    <svg width="200" height="16" viewBox="0 0 200 16">
                      <g className={styles.mv}>
                        <path d={strip.d} />
                      </g>
                    </svg>
                  </span>
                </div>
              ))}
              <span className={classNames(styles.ttl, styles.ttlPpg)}>
                {t('home.aiLayers.rppg')}
                <small>
                  {t('home.aiLayers.filter')}
                  <br />
                  {t('home.aiLayers.noise')}
                </small>
              </span>
              <span ref={elements.ppg} className={classNames(styles.wv, styles.wvPpg)}>
                <svg width="232" height="34" viewBox="0 0 232 34">
                  <g className={styles.mv}>
                    <path d={ppgD} />
                  </g>
                </svg>
              </span>
            </div>
          </div>
          <div className={classNames(styles.pane, styles.pPhoto)} style={panes.photo}>
            <img src={facePhoto} alt="" decoding="async" />
          </div>
          <div className={classNames(styles.pane, 'p-m')} style={panes.marks}>
            <div className={styles.meshwrap} style={meshWrap}>
              <svg className={styles.mesh} viewBox={`0 0 ${IW} ${IH}`}>
                <path className={styles.tess} d={meshD} />
                <path className={styles.feat} d={featD} />
                <path className={styles.dots} d={dotD} />
              </svg>
              <i className={styles.scanl} style={scanLine} />
            </div>
            <div
              className={classNames(
                styles.det,
                faceBox.classes.map((name) => styles[name]),
              )}
              style={faceBox.style}
            >
              <b>
                {`${t('home.aiLayers.face')} `}
                <span ref={elements.confidence} />
              </b>
              <i />
              <i />
              <i />
              <i />
            </div>
            {rois.map((roi, index) => (
              <div
                key={index}
                className={classNames(
                  styles.det,
                  roi.classes.map((name) => styles[name]),
                )}
                style={roi.style}
              >
                <b>{t(`home.aiLayers.${roi.key}`)}</b>
                <i />
                <i />
                <i />
                <i />
              </div>
            ))}
            {checks.map((check) => (
              <span key={check.key} className={styles.req} style={check.style}>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.2 4.2L19 7" />
                </svg>
                {t(`home.aiLayers.checks.${check.key}`)}
              </span>
            ))}
          </div>
          {wires.map((wire, index) => (
            <div
              key={index}
              ref={(element) => {
                elements.wireEls.current[index] = element
              }}
              className={classNames(styles.wire, styles[wire.set])}
              style={wire.style}
            >
              <svg>
                <path className={styles.wBase} pathLength="1" />
                {wire.pulse ? <path className={styles.wPulse} pathLength="100" /> : null}
              </svg>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.flCap} aria-hidden="true">
        <div className={styles.flSwap}>
          {STAGES.map((stage, index) => (
            <span
              key={stage}
              ref={(element) => {
                elements.stageEls.current[index] = element
              }}
            >
              <b>{`0${index + 1}`}</b>
              {t(`home.aiLayers.steps.${stage}`)}
            </span>
          ))}
        </div>
        <div className={styles.flBars}>
          {[1, 2, 3].map((index) => (
            <i
              key={index}
              ref={(element) => {
                elements.barEls.current[index - 1] = element
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
