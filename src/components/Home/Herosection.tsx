import { useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { gsap } from 'gsap'
import HeroDots from '@/components/Home/HeroDots'
import type { HeroDotsHandle } from '@/components/Home/HeroDots'
import HeroGlobe from '@/components/Home/HeroGlobe'
import type { HeroGlobeHandle } from '@/components/Home/HeroGlobe'
import RouterLink from '@/components/RouterLink'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { scrollToSection } from '@/utils/scrollToSection'
import styles from './Herosection.module.css'

export interface HerosectionProps extends ComponentPropsWithRef<'div'> {}

interface DotsTargets {
  globe: HeroGlobeHandle | null
  section: HTMLElement | null
  block: HTMLDivElement | null
}

const LIFT = [14, 22, 18, 16, 16]

export default function Herosection(props: HerosectionProps) {
  const { className, ref, ...rootProps } = props
  const { t } = useI18n()
  const root = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLElement>(null)
  const block = useRef<HTMLDivElement>(null)
  const globe = useRef<HeroGlobeHandle>(null)
  const dots = useRef<HeroDotsHandle>(null)
  const [need, setNeed] = useState(0)
  const [dotsLive, setDotsLive] = useState(false)
  const [targets, setTargets] = useState<DotsTargets>({ globe: null, section: null, block: null })

  useImperativeHandle(ref, () => root.current!, [])

  useLayoutEffect(() => {
    setTargets({ globe: globe.current, section: section.current, block: block.current })
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDotsLive(true)
      return
    }

    const steps = () => Array.from(block.current?.querySelectorAll('[data-hero-step]') ?? [])
    const canvases = () => [globe.current?.canvas, dots.current?.canvas].filter((canvas) => canvas != null)
    const context = gsap.context(() => {
      gsap.set(steps(), { autoAlpha: 0, y: (index: number) => LIFT[index] ?? 16 })
      gsap.set(canvases(), { opacity: 0 })
    }, root.current!)

    const animate = context.add('reveal', () => {
      const [badge, title, text, ...cta] = steps()
      const globeCanvas = globe.current?.canvas
      const dotsCanvas = dots.current?.canvas
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          context.add(() => {
            gsap.set([...steps(), ...canvases()], { clearProps: 'opacity,visibility,transform' })
          })
        },
      })

      if (globeCanvas) timeline.to(globeCanvas, { opacity: 1, duration: 0.45, ease: 'power1.out' }, 0)
      timeline.call(() => setDotsLive(true), undefined, 1.8)
      if (dotsCanvas) timeline.to(dotsCanvas, { opacity: 1, duration: 1.1, ease: 'power1.out' }, 1.9)
      if (badge) timeline.to(badge, { autoAlpha: 1, y: 0, duration: 0.6 }, 1.55)
      if (title) timeline.to(title, { autoAlpha: 1, y: 0, duration: 0.85 }, 1.7)
      if (text) timeline.to(text, { autoAlpha: 1, y: 0, duration: 0.75 }, 1.85)
      if (cta.length) timeline.to(cta, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 2)
    })

    let started = false
    let dead = false
    let revealFrame = 0
    function reveal() {
      if (started || dead) return
      started = true
      document.removeEventListener('seleris:content-ready', reveal)
      clearTimeout(fallback)
      globe.current?.play()
      animate()
    }

    document.addEventListener('seleris:content-ready', reveal)
    const fallback = setTimeout(reveal, 12500)
    if (document.body.style.overflow !== 'hidden') revealFrame = requestAnimationFrame(reveal)

    return () => {
      dead = true
      document.removeEventListener('seleris:content-ready', reveal)
      clearTimeout(fallback)
      cancelAnimationFrame(revealFrame)
      context.revert()
    }
  }, [])

  return (
    <div ref={root} className={classNames('relative w-full h-auto', className)} {...rootProps}>
      <HeroDots ref={dots} globe={targets.globe} section={targets.section} block={targets.block} live={dotsLive} />
      <section
        ref={section}
        aria-labelledby="hero-title"
        className={classNames(styles.heroScreen, 'relative isolate flex flex-col items-center w-full')}
        style={need ? ({ '--hero-need': `${need}px` } as CSSProperties) : undefined}
      >
        <HeroGlobe ref={globe} onNeed={setNeed} />
        <div
          ref={block}
          className={classNames(
            'relative z-[2] flex flex-col items-center w-full max-w-[920px] gap-[clamp(16px,2.8vh,24px)] sm:gap-5',
            'pt-[calc(96px+clamp(24px,6vh,64px))] sm:pt-[calc(96px+clamp(16px,4.5vh,52px))] text-center',
          )}
        >
          <div data-hero-step="">
            <span
              className={classNames(
                'inline-flex items-center gap-2 sm:gap-2.5 h-7 sm:h-8 px-3 sm:px-3.5 rounded-full border',
                'text-[13px] sm:text-sm font-medium bg-white/85 border-[#CDEBD8] text-[#137A3A]',
                'dark:bg-[#2AB857]/[0.12] dark:border-[#6EE7A0]/30 dark:text-[#9BF0BC]',
              )}
            >
              <span aria-hidden="true" className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-[#2AB857] opacity-60 motion-safe:animate-ping" />
                <span className="relative w-2 h-2 rounded-full bg-[#2AB857]" />
              </span>
              {` ${t('home.hero.eyebrow')}`}
            </span>
          </div>
          <h1
            id="hero-title"
            data-hero-step=""
            className={classNames(
              'm-0 text-balance text-[length:max(clamp(28px,3.7vw,56px),min(33px,8vw))] leading-[1.1]',
              'font-medium tracking-[-0.025em] text-[#195279] dark:text-white',
            )}
          >
            {`${t('home.hero.titleLine1')} `}
            <br className="lg:hidden" />
            <span
              className={classNames(
                'bg-gradient-to-r from-[#195279] via-[#16806E] to-[#1E9E4A] dark:from-white dark:via-[#9BF0BC]',
                'dark:to-[#43D27A] bg-clip-text text-transparent',
              )}
            >
              {t('home.hero.titleLine2')}
            </span>
          </h1>
          <p
            data-hero-step=""
            className={classNames(
              'm-0 max-w-[620px] text-[length:max(13.5px,min(15px,3.7vw))] sm:text-[length:clamp(13.5px,1.15vw,17px)]',
              'leading-[1.55] sm:leading-[1.6] text-[#4B5B6B] dark:text-[#C3CBD3]',
            )}
          >
            {t('home.hero.subtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mt-2">
            <div data-hero-step="">
              <RouterLink
                to="/book-a-demo"
                className={classNames(
                  'inline-flex items-center gap-2 lg:gap-2.5 h-10 sm:h-11 lg:h-[50px] px-4 sm:px-5 lg:px-6 rounded-full',
                  'border text-[13px] sm:text-sm lg:text-[15px] font-medium text-[#FAFAFA] bg-[#195279] border-[#195279]',
                  'shadow-[0_12px_26px_-12px_rgba(25,82,121,0.6)] transition-all duration-300 hover:-translate-y-0.5',
                  'hover:shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4),inset_0px_-4px_0px_0px_rgba(0,0,0,0.2),0px_0px_0px_2px_rgba(255,255,255,0.2),0px_0px_180px_0px_#2AB857]',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                  'focus-visible:outline-[#2AB857] dark:bg-[#2B2E32] dark:border-[#2AB857]',
                  'dark:shadow-[0px_4px_18.8px_0px_rgba(0,255,59,0.25)]',
                  'dark:hover:shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.4),inset_0px_-4px_0px_0px_rgba(0,0,0,0.2),0px_0px_0px_2px_rgba(0,255,59,0.25),0px_0px_180px_0px_#2AB857]',
                )}
              >
                {`${t('home.hero.bookDemo')} `}
                <svg className="w-4 h-4 lg:w-[18px] lg:h-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </RouterLink>
            </div>
            <div data-hero-step="">
              <a
                href="#produk"
                className={classNames(
                  'inline-flex items-center h-10 sm:h-11 lg:h-[50px] px-4 sm:px-5 lg:px-[22px] rounded-full border',
                  'text-[13px] sm:text-sm lg:text-[15px] font-medium text-[#195279] bg-white/80 border-[#D3DCE3]',
                  'transition-colors duration-300 hover:border-[#195279]/40 focus-visible:outline',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2AB857]',
                  'dark:text-white dark:bg-white/[0.06] dark:border-white/20 dark:hover:border-white/40',
                )}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  scrollToSection('produk')
                }}
              >
                {t('home.hero.viewProducts')}
              </a>
            </div>
          </div>
        </div>
        <div data-hero-visual="" className="relative z-[1] w-full flex-1" />
        <div data-hero-tail="" aria-hidden="true" className={classNames(styles.heroTail, 'w-full shrink-0')} />
      </section>
    </div>
  )
}
