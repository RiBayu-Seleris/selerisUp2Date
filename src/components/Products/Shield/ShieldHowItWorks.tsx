import { useRef } from 'react'
import { useHowItWorksSequence } from './ShieldHowItWorks/useHowItWorksSequence'
import { useI18n } from '@/i18n'
import rppg from '@/assets/Products/images/Shield/v2/ilustrasi-rppg.webp'
import ai from '@/assets/Products/images/Shield/v2/ilustrasi-ai.webp'
import ml from '@/assets/Products/images/Shield/v2/ilustrasi-ml.webp'
import security from '@/assets/Products/images/Shield/v2/ilustrasi-security.webp'
import mark from '@/assets/Products/images/Shield/v2/shield-mark.webp'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'
import styles from './ShieldHowItWorks.module.css'

const images = [rppg, ai, ml, security]
const corners = ['is-tl', 'is-tr', 'is-br', 'is-bl']
const lineEnds = [
  [24, 23.3],
  [76, 23.3],
  [76, 72.7],
  [24, 72.7],
]
const buttonY = [35, 125, 215, 305]

export default function ShieldHowItWorks() {
  const { t } = useI18n()
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const { active, revealed, complete, pick } = useHowItWorksSequence(images.length, { rootRef: root, stageRef: stage })
  const steps = images.map((image, index) => ({
    image,
    corner: corners[index],
    title: t(`products.shield.landing.how.steps.${index}.title`),
    description: t(`products.shield.landing.how.steps.${index}.description`),
  }))

  return (
    <section id="how-it-works" className="relative w-full bg-[#F8FAFC] px-8 pb-[52px] md:pb-[77px]">
      <div
        ref={root}
        className={classNames(
          'hw-panel mx-auto max-w-[1376px] rounded-[25px] lg:rounded-[32px] border border-[#E7EDF4] bg-[#FCFDFF] px-[16px] py-[32px] md:px-[32px] md:py-[39px] xl:px-[91px] xl:py-[45px]',
          { [styles.isComplete]: complete },
        )}
      >
        <p className="text-[#0071E7] text-[13px] lg:text-[13px] font-medium">
          {t('products.shield.landing.how.eyebrow')}
        </p>
        <h2 className="mt-[6px] text-[#0B2C5D] font-medium tracking-[-0.01em] text-[22px] md:text-[28px] xl:text-[32px] leading-tight">
          {t('products.shield.landing.how.title')}
        </h2>
        <p className="mt-[13px] max-w-[518px] text-[#434750] text-[13px] md:text-[14px] xl:text-[15px] leading-[1.7]">
          {t('products.shield.landing.how.description')}
        </p>
        <div className="mt-[26px] xl:mt-[32px] flex items-center justify-between gap-[13px]">
          <h3 className="text-[#0B2C5D] text-[14px] xl:text-[15px] font-medium">
            {t('products.shield.landing.how.aggregation')}
          </h3>
          <span className="shrink-0 rounded-md bg-[#0071E7] px-[8px] py-[4px] text-white text-[12px] xl:text-[13px]">
            {t('products.shield.landing.how.preview')}
          </span>
        </div>
        <div className="mt-[20px] xl:mt-[26px] grid grid-cols-1 lg:grid-cols-[194px_minmax(49px,1fr)_minmax(0,389px)] xl:grid-cols-[221px_minmax(65px,1fr)_minmax(0,405px)] items-center gap-y-[20px]">
          <div
            className="grid grid-cols-2 gap-[10px] lg:flex lg:flex-col lg:gap-[16px]"
            role="tablist"
            aria-label={t('products.shield.landing.how.aggregation')}
          >
            {steps.map((step, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={active === i}
                className={classNames(
                  styles.hwStep,
                  'h-[44px] lg:h-[57px] rounded-[9px] border px-[10px] text-[13px] md:text-[13px] lg:text-[15px] xl:text-[16px] font-medium',
                  [active === i && revealed > i ? styles.isActive : '', revealed > i ? styles.isRevealed : ''],
                )}
                onClick={() => {
                  pick(i)
                }}
              >
                {step.title}
              </button>
            ))}
          </div>
          <svg
            className="hidden lg:block w-full h-[276px] overflow-visible"
            viewBox="0 0 100 340"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {buttonY.map((y, i) => (
              <path
                key={i}
                d={`M0 ${y} H38 C72 ${y} 64 170 100 170`}
                className={classNames(styles.hwWire, [
                  revealed > i ? styles.isOn : '',
                  complete && active === i ? styles.isFlow : '',
                ])}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="relative w-full max-w-[356px] lg:max-w-none mx-auto">
            <span className={classNames(styles.hwNode, 'hidden lg:block', { [styles.isOn]: revealed > 0 })} />
            <div
              ref={stage}
              className={classNames(styles.hwStage, 'relative w-full aspect-[25/24] overflow-hidden rounded-[22px]')}
            >
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 96" aria-hidden="true">
                <defs>
                  <radialGradient id="hw-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#47B7FD" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#47B7FD" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <g className="hw-orbit">
                  <circle cx="50" cy="48" r="20" fill="url(#hw-glow)" />
                  <circle
                    cx="50"
                    cy="48"
                    r="35.9"
                    className={classNames(styles.hwRing)}
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle
                    cx="50"
                    cy="48"
                    r="24"
                    className={classNames(styles.hwRing, styles.hwRingInner)}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
                {lineEnds.map((end, i) => (
                  <line
                    key={i}
                    x1="50"
                    y1="48"
                    x2={end[0]}
                    y2={end[1]}
                    pathLength="1"
                    className={classNames(styles.hwLine, { [styles.isFocus]: complete && active === i })}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>
              {steps.map((step, i) => (
                <div key={i} className={classNames(styles.hwIllus, 'absolute w-[36%]', step.corner)}>
                  <div
                    className={classNames(styles.hwIllusInner, {
                      [styles.isFocus]: active === i,
                      [styles.isDim]: complete && active !== i,
                    })}
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      width="220"
                      height="236"
                      loading="lazy"
                      decoding="async"
                      className="block w-full h-auto"
                    />
                  </div>
                </div>
              ))}
              <div
                className={classNames(
                  styles.hwLogo,
                  'absolute left-1/2 top-1/2 w-[19%] aspect-square -translate-x-1/2 -translate-y-1/2',
                )}
              >
                <div
                  className={classNames(
                    styles.hwLogoDisc,
                    'flex w-full h-full items-center justify-center rounded-full bg-white',
                  )}
                >
                  <img src={mark} alt="Shield" width="268" height="320" className="w-[46%] h-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-[26px] xl:mt-[32px] grid grid-cols-1 lg:grid-cols-[216px_1fr] xl:grid-cols-[245px_1fr] gap-x-[32px] gap-y-[13px] items-start">
          <div className="flex items-center gap-[10px]">
            <span className="text-[#0071E7] text-[13px] font-medium tabular-nums tracking-wide">
              {String(Math.max(1, revealed && active + 1)).padStart(2, '0')} / 04{' '}
            </span>
            <div className="flex flex-1 gap-[4px]">
              {Array.from({ length: 4 }, (_, position) => position + 1).map((i) => (
                <span
                  key={i}
                  className={classNames(styles.hwSeg, 'h-[3px] flex-1 rounded-full', {
                    [styles.isOn]: revealed >= i,
                    [styles.isCurrent]: revealed >= i && active === i - 1,
                  })}
                />
              ))}
            </div>
          </div>
          <div className="min-h-[77px] md:min-h-[58px]" aria-live="polite">
            <Transition name="hw-caption" mode="out-in" classes={styles}>
              <div key={active}>
                <p className="text-[#0B2C5D] text-[14px] xl:text-[15px] font-medium">{steps[active].title}</p>
                <p className="mt-[4px] max-w-[583px] text-[#434750] text-[13px] md:text-[13px] xl:text-[14px] leading-[1.65]">
                  {steps[active].description}
                </p>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>
  )
}
