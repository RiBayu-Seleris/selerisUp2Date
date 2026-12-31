import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import type { LinkProps } from 'react-router'
import faceScanning from '@/assets/Products/images/Shield/v2/face-scanning.webp'
import healthResult from '@/assets/Products/images/Shield/v2/health-result.webp'
import shieldMark from '@/assets/Products/images/Shield/v2/shield-mark.webp'
import RouterLink from '@/components/RouterLink'
import { useWorkshopContent } from '@/composables/useWorkshopContent'
import { productLandingPages } from '@/Data/ProductLandingPages'
import type { Workshop, WorkshopShowcase } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import WorkshopEyebrow from './WorkshopEyebrow'
import ShieldPreview from './WorkshopShield/ShieldPreview'
import styles from './WorkshopShield.module.css'

export interface WorkshopShieldProps extends ComponentPropsWithRef<'section'> {
  workshop?: Workshop | null
}

type StepMessage = {
  title: string
  desc: string
}

type ShowcaseTextField = 'title' | 'body' | 'linkLabel' | 'disclaimer'

const NS = 'workshop.healthpricing360.shield'
const IMAGES = [faceScanning, healthResult]
const INTERVAL_MS = 6500
const LINK_CLASS = classNames(
  'group mt-7 inline-flex h-11 items-center gap-2 self-start rounded-xl bg-white px-5',
  'text-[14px] font-[600] text-[#071427] transition-colors hover:bg-[#E8F2FF]',
)
const ROUTER_LINK_OPTIONS = { discover: 'none' } satisfies Pick<LinkProps, 'discover'>

export default function WorkshopShield(props: WorkshopShieldProps) {
  const { workshop = null, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const content = useWorkshopContent(workshop)
  const showcase: WorkshopShowcase | null = workshop?.content?.showcase || null

  const showText = (field: ShowcaseTextField, key: string) => content.pick(showcase?.[field]) || t(`${NS}.${key}`)

  const ownSteps = (showcase?.steps || [])
    .map((step) => ({
      title: content.pick(step.title),
      desc: content.pick(step.description),
      image: step.imageUrl,
      alt: content.pick(step.imageAlt),
    }))
    .filter((step) => step.title)
  const steps = ownSteps.length
    ? ownSteps
    : tm<StepMessage[]>(`${NS}.steps`).map((message) => ({
        title: rt(message.title),
        desc: rt(message.desc),
        image: null,
        alt: '',
      }))
  const imageAlts = tm<string[]>(`${NS}.imageAlt`).map((message) => rt(message))
  const visuals = steps.map((step, index) => ({
    index,
    image: step.image || IMAGES[index] || null,
    alt: step.alt || imageAlts[index] || '',
  }))
  const imageVisuals = visuals.filter((visual) => visual.image)
  const flowIndex = visuals.findIndex((visual) => !visual.image)

  const url = showcase?.linkUrl || productLandingPages.shield
  const site = url.match(/^https?:\/\/(?:www\.)?seleris\.ai(\/[^?#]*)?/i)
  const LinkComponent = site || url.startsWith('/') ? RouterLink : 'a'
  const linkContent = (
    <>
      <img src={shieldMark} alt="" width="16" height="16" className="w-4 h-4 object-contain" />
      {` ${showText('linkLabel', 'cta')} `}
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </>
  )

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const [autoplay, setAutoplay] = useState(false)
  const [inView, setInView] = useState(false)
  const panel = useRef<HTMLDivElement>(null)

  const select = (index: number) => {
    setActive(index)
    setInteracted(true)
  }

  const advance = () => {
    if (interacted) return
    setActive((index) => (index + 1) % steps.length)
  }

  useEffect(() => {
    setAutoplay(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.35 },
    )
    if (panel.current) observer.observe(panel.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="shield"
      className={classNames('relative w-full px-4 sm:px-8 mt-20 lg:mt-32', className)}
      {...attributes}
    >
      <div
        ref={panel}
        data-aos="fade-up"
        className={classNames(
          styles.shPanel,
          'relative isolate overflow-hidden rounded-[28px] md:rounded-[36px] text-white',
        )}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 -left-[10%] -top-[30%] w-[55%] aspect-square rounded-full bg-[#0071E7]/30 blur-[120px]',
          )}
        />
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 right-[-15%] bottom-[-40%] w-[60%] aspect-square rounded-full bg-[#1AB24F]/15',
            'blur-[120px]',
          )}
        />
        <div aria-hidden="true" className={classNames(styles.shGrid, 'absolute inset-0 -z-10')} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 px-6 py-10 sm:px-10 sm:py-14 xl:px-16 xl:py-16">
          <div className="lg:col-span-5 flex flex-col">
            <WorkshopEyebrow index="04" label={t(`${NS}.eyebrow`)} dark />
            <h2 className="mt-6 text-[26px] sm:text-[34px] xl:text-[40px] font-[700] leading-[1.15] tracking-[-0.02em]">
              {showText('title', 'title')}
            </h2>
            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.75] text-white/70">{showText('body', 'body')}</p>

            <ol className="mt-8 flex flex-col gap-2.5">
              {steps.map((step, index) => (
                <li key={index}>
                  <button
                    type="button"
                    aria-pressed={active === index}
                    className={classNames(
                      'group relative w-full overflow-hidden rounded-[18px] border p-4 sm:p-5 text-left',
                      'transition-all duration-300',
                      active === index
                        ? 'border-[#4AA8FF]/50 bg-white/[0.09] shadow-[0_16px_40px_-24px_rgba(74,168,255,0.8)]'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]',
                    )}
                    onClick={() => select(index)}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span
                        className={classNames(
                          'text-[15px] sm:text-[16px] font-[600]',
                          active === index ? 'text-white' : 'text-white/80',
                        )}
                      >
                        {step.title}
                      </span>
                      <span
                        className={classNames(
                          'font-mono text-[11px] font-[600]',
                          active === index ? 'text-[#4AA8FF]' : 'text-white/35',
                        )}
                      >
                        {`0${index + 1}`}
                      </span>
                    </span>
                    <span
                      className={classNames(
                        'mt-1.5 block text-[13px] sm:text-[13.5px] leading-[1.6]',
                        active === index ? 'text-white/75' : 'text-white/50',
                      )}
                    >
                      {step.desc}
                    </span>
                    {autoplay && active === index && !interacted ? (
                      <span
                        key={`p-${active}`}
                        aria-hidden="true"
                        className={classNames(styles.shProgress, 'absolute inset-x-0 bottom-0 h-[2px] bg-[#4AA8FF]', {
                          [styles.isPaused]: paused || !inView,
                        })}
                        style={{ animationDuration: `${INTERVAL_MS}ms` }}
                        onAnimationEnd={advance}
                      />
                    ) : null}
                  </button>
                </li>
              ))}
            </ol>

            {LinkComponent === 'a' ? (
              <LinkComponent href={url} target="_blank" rel="noopener" className={LINK_CLASS}>
                {linkContent}
              </LinkComponent>
            ) : (
              <LinkComponent to={site ? site[1] || '/' : url} className={LINK_CLASS} {...ROUTER_LINK_OPTIONS}>
                {linkContent}
              </LinkComponent>
            )}
          </div>

          <ShieldPreview active={active} imageVisuals={imageVisuals} flowIndex={flowIndex} />
        </div>

        <div className="px-3 pb-3 sm:px-4 sm:pb-4">
          <aside
            className={classNames(
              'flex flex-col sm:flex-row items-start gap-3 sm:gap-4 rounded-[18px] md:rounded-[24px] border',
              'border-[#FCD34D]/25 bg-[#FCD34D]/[0.07] px-5 py-4 sm:px-6 sm:py-5',
            )}
          >
            <svg
              viewBox="0 0 24 24"
              className="shrink-0 w-6 h-6 text-[#FCD34D]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5" />
              <path d="M12 7.5h.01" />
            </svg>
            <p className="text-[13.5px] sm:text-[14.5px] leading-[1.65] text-white/85">
              <strong className="font-[600] text-[#FDE68A]">{`${t(`${NS}.disclaimerTitle`)}.`}</strong>
              {` ${showText('disclaimer', 'disclaimer')}`}
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
