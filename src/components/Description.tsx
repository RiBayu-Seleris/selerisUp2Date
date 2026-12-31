import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, CSSProperties } from 'react'
import designVectorVideo from '@/assets/videos/Design-Vector-Web2.mp4'
import designDarkVectorVideo from '@/assets/videos/Design-Dark-Vector-Web2.mp4'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { useIsDark } from '@/utils/useIsDark'
import styles from './Description.module.css'

export interface DescriptionProps extends ComponentPropsWithRef<'div'> {}

interface StepMeasurement {
  titleHeight: number
  descriptionHeight: number
  bottomPadding: number
}

interface TimelinePosition {
  index: number
  progress: number
  position: number
}

const steps = [{ key: 'rppg' }, { key: 'ai' }, { key: 'security' }]
const READING_POSITION = 0.95
const SWITCH_START = 0.5
const SWITCH_END = 0.95
const SWING = 0.55
const BLUR_PER_STEP = 2
const FADE_PER_STEP = 0.3

function getPathAnchors(measurements: StepMeasurement[]): number[] | null {
  if (!measurements.length) return null

  const lastIndex = measurements.length - 1
  const anchors = measurements.map((measurement, index) => {
    let top = 0
    for (let previousIndex = 0; previousIndex < index; previousIndex += 1) {
      top += measurements[previousIndex].titleHeight + measurements[previousIndex].bottomPadding
    }
    return top + (measurement.titleHeight + measurement.descriptionHeight) / 2
  })

  let lastTop = 0
  for (let index = 0; index < lastIndex; index += 1) {
    lastTop += measurements[index].titleHeight + measurements[index].bottomPadding
  }
  const lastStep = measurements[lastIndex]
  anchors.push(lastTop + lastStep.titleHeight + lastStep.descriptionHeight)
  return anchors
}

function getTimelinePosition(anchors: number[] | null, progress: number): TimelinePosition | null {
  if (!anchors) return null
  const lastIndex = steps.length - 1
  const length = anchors[anchors.length - 1] - anchors[0]
  if (length <= 0) return null

  const clampedProgress = Math.min(1, Math.max(0, progress))
  let index = 0
  while (index < lastIndex && clampedProgress >= (anchors[index + 1] - anchors[0]) / length) index += 1

  const start = (anchors[index] - anchors[0]) / length
  const end = (anchors[index + 1] - anchors[0]) / length
  const distance = end > start ? (clampedProgress - start) / (end - start) : 1
  const easedProgress = distance - (SWING * Math.sin(2 * Math.PI * distance)) / (2 * Math.PI)

  return {
    index,
    progress: easedProgress,
    position: anchors[index] + (anchors[index + 1] - anchors[index]) * easedProgress,
  }
}

function getStepOpenness(isPinned: boolean, timeline: TimelinePosition | null): number[] {
  if (!isPinned) return steps.map(() => 1)
  if (!timeline) return steps.map((_step, index) => (index === 0 ? 1 : 0))

  const lastIndex = steps.length - 1
  if (timeline.index === lastIndex) return steps.map((_step, index) => (index === lastIndex ? 1 : 0))

  const progress = Math.min(1, Math.max(0, (timeline.progress - SWITCH_START) / (SWITCH_END - SWITCH_START)))
  const easedProgress = progress * progress * (3 - 2 * progress)
  return steps.map((_step, index) =>
    index === timeline.index ? 1 - easedProgress : index === timeline.index + 1 ? easedProgress : 0,
  )
}

export default function Description(props: DescriptionProps) {
  const { className, style, ref, ...rootProps } = props
  const { t } = useI18n()
  const isDark = useIsDark()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const [mode, setMode] = useState<{ isPinned: boolean }>()
  const isPinned = mode?.isPinned ?? false
  const isPinnedRef = useRef(false)
  const [progress, setProgress] = useState(0)
  const [listProgress, setListProgress] = useState(0)
  const [measurements, setMeasurements] = useState<StepMeasurement[]>([])

  useImperativeHandle(ref, () => wrapperRef.current!, [])

  const measurePinProgress = useCallback(() => {
    const wrapper = wrapperRef.current
    const panel = panelRef.current
    if (!isPinnedRef.current || !wrapper || !panel) return
    const distance = wrapper.offsetHeight - panel.offsetHeight
    if (distance <= 0) {
      setProgress(0)
      return
    }
    const scrolled = -wrapper.getBoundingClientRect().top
    setProgress(Math.min(1, Math.max(0, scrolled / distance)))
  }, [])

  const measureListProgress = useCallback(() => {
    const list = listRef.current
    if (isPinnedRef.current || !list) return
    const rect = list.getBoundingClientRect()
    if (rect.height <= 0) return
    const readingLine = window.innerHeight * READING_POSITION
    setListProgress(Math.min(1, Math.max(0, (readingLine - rect.top) / rect.height)))
  }, [])

  const measureSteps = useCallback(() => {
    const list = listRef.current
    if (!list) return
    setMeasurements(
      Array.from(list.querySelectorAll('li'), (item) => {
        const contents = item.firstElementChild!
        const title = contents.querySelector('h3')!
        const description = contents.querySelector('p')!
        return {
          titleHeight: title.getBoundingClientRect().height,
          descriptionHeight:
            description.getBoundingClientRect().height + parseFloat(getComputedStyle(description).marginTop),
          bottomPadding: parseFloat(getComputedStyle(item).paddingBottom),
        }
      }),
    )
  }, [])

  useLayoutEffect(() => {
    if (!mode) return
    isPinnedRef.current = mode.isPinned
    measurePinProgress()
    measureListProgress()
    measureSteps()
  }, [mode, measurePinProgress, measureListProgress, measureSteps])

  const hasMeasuredMode = mode !== undefined
  useLayoutEffect(() => {
    if (!hasMeasuredMode) return
    measureSteps()
    measureListProgress()
    const list = listRef.current
    if (!list || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measureSteps)
    list.querySelectorAll('h3, p').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [hasMeasuredMode, measureListProgress, measureSteps])

  useEffect(() => {
    const roomQuery = window.matchMedia('(min-width: 1024px) and (min-height: 740px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId: number | null = null

    function updateMode() {
      setMode({ isPinned: roomQuery.matches && !motionQuery.matches })
    }

    function handleScroll() {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        measurePinProgress()
        measureListProgress()
        frameId = null
      })
    }

    function handleResize() {
      handleScroll()
      measureSteps()
    }

    updateMode()
    roomQuery.addEventListener('change', updateMode)
    motionQuery.addEventListener('change', updateMode)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      roomQuery.removeEventListener('change', updateMode)
      motionQuery.removeEventListener('change', updateMode)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [measurePinProgress, measureListProgress, measureSteps])

  const listHeight = measurements.length
    ? measurements.reduce((height, item) => height + item.titleHeight + item.bottomPadding, 0) +
      Math.max(...measurements.map((item) => item.descriptionHeight))
    : 0
  const timeline = isPinned ? getTimelinePosition(getPathAnchors(measurements), progress) : null
  const listDots: number[] = []
  let stepTop = 0
  for (const item of measurements) {
    listDots.push(stepTop + (item.titleHeight + item.descriptionHeight) / 2)
    stepTop += item.titleHeight + item.descriptionHeight + item.bottomPadding
  }
  const listTrackHeight = measurements.reduce(
    (height, item) => height + item.titleHeight + item.descriptionHeight + item.bottomPadding,
    0,
  )
  const dotPosition = isPinned ? (timeline?.position ?? 0) : listTrackHeight * listProgress

  const openness = getStepOpenness(isPinned, timeline)
  let activeIndex = 0
  for (let index = 1; index < openness.length; index += 1) {
    if (openness[index] > openness[activeIndex]) activeIndex = index
  }

  const isStepActive = (index: number) => !isPinned || index === activeIndex

  function getStepStyle(index: number): CSSProperties {
    if (!isPinned) return {}
    const distance = Math.abs(index - activeIndex)
    return {
      filter: `blur(${distance * BLUR_PER_STEP}px)`,
      opacity: 1 - distance * FADE_PER_STEP,
    }
  }

  const videoWrapperClassName = isPinned
    ? 'lg:row-start-1 lg:row-span-2 lg:self-stretch lg:h-auto'
    : 'lg:row-start-2 lg:h-full xl:h-[425px]'
  const videoClassName = isPinned
    ? 'lg:absolute lg:top-0 lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 lg:h-full lg:w-auto lg:max-w-full'
    : 'lg:w-[400px] lg:h-[400px] xl:w-[500px] xl:h-[500px] lg:ml-20'

  return (
    <div
      ref={wrapperRef}
      className={classNames(styles.pembungkusPin, 'relative w-full', className)}
      style={
        {
          '--jarak-pin': `${steps.length * 50}vh`,
          ...style,
        } as CSSProperties
      }
      {...rootProps}
    >
      <div
        ref={panelRef}
        className={classNames(
          styles.panelPin,
          'grid grid-cols-1 lg:grid-cols-2 lg:content-center px-0 lg:px-6 dark:bg-[#17181A]',
        )}
      >
        <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1 flex flex-col w-full dark:bg-[#17181A]">
          <div className="w-full pb-0 sm:pb-2 md:pb-0 xl:pb-6">
            <p className="text-[20px] md:text-[24px] text-[#1AB24F] font-[500] dark:text-[#FAFAFA]">
              {t('home.howItWorks.eyebrow')}
            </p>
          </div>
          <div
            className={classNames(
              'w-full h-auto flex flex-col lg:-space-y-2 xl:-space-y-4 pb-4 md:pb-5 lg:pb-0 xl:pb-0',
              'text-[#195279]',
            )}
          >
            <p
              className={classNames(
                'text-[26px] sm:text-[34px] md:text-[40px] lg:text-[44px] xl:text-[48px] font-[500]',
                'dark:text-[#FAFAFA]',
              )}
            >
              {`${t('home.howItWorks.titleLine1')} `}
              <span className="inline-flex lg:hidden dark:text-[#FAFAFA]">{t('home.howItWorks.titleLine2')}</span>
            </p>
            <p
              className={classNames(
                'hidden lg:block text-[26px] sm:text-[34px] md:text-[40px] lg:text-[44px] xl:text-[48px] font-[500]',
                'dark:text-[#FAFAFA]',
              )}
            >
              {t('home.howItWorks.titleLine2')}
            </p>
          </div>
        </div>
        <div
          className={classNames(
            'order-3 lg:order-none lg:col-start-1 lg:row-start-2 w-full mt-5',
            isPinned ? 'h-[390px] xl:h-[380px]' : '',
          )}
          style={isPinned && listHeight ? { height: `${listHeight}px` } : undefined}
        >
          <ol ref={listRef} className="relative w-full flex flex-col">
            <span
              className={classNames(
                'absolute left-3 -translate-x-1/2 top-0 bottom-0 w-[3px]',
                'bg-gray-200 dark:bg-[#FAFAFA]/15',
              )}
            />
            <span
              className="absolute left-3 -translate-x-1/2 top-0 w-[3px] bg-green-500"
              style={{ height: `${dotPosition}px` }}
            />
            {isPinned ? (
              <span
                className="absolute left-3 -translate-x-1/2 w-4 h-4 rounded-full bg-green-500"
                style={{ top: `${dotPosition - 8}px` }}
              />
            ) : null}
            {steps.map((step, index) => (
              <li key={step.key} className="relative pb-7 xl:pb-12 last:pb-0">
                <div
                  className="relative pl-10 xl:pl-16 transition-[filter,opacity] duration-500 ease-out"
                  style={getStepStyle(index)}
                >
                  {!isPinned ? (
                    <span
                      className={classNames(
                        'absolute left-3 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full',
                        'transition-colors duration-300 ease-out',
                        dotPosition >= listDots[index] ? 'bg-green-500' : 'bg-gray-200 dark:bg-[#FAFAFA]/15',
                      )}
                    />
                  ) : null}
                  <h3
                    className={classNames(
                      'text-[16px] sm:text-[20px] md:text-[24px] lg:text-[22px] xl:text-[24px] leading-[20px]',
                      'sm:leading-normal font-[500] transition-colors duration-500 ease-out',
                      isStepActive(index) ? 'text-green-600' : 'text-gray-400 dark:text-[#FAFAFA]/30',
                    )}
                  >
                    {t(`home.howItWorks.steps.${step.key}.title`)}
                  </h3>
                  <div
                    className="grid"
                    style={{
                      gridTemplateRows: `${openness[index]}fr`,
                      opacity: openness[index],
                    }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={classNames(
                          'mt-3.5 md:mt-4 text-[12px] sm:text-[14px] leading-relaxed text-[#195279]',
                          'dark:text-[#FAFAFA] max-w-xl',
                        )}
                      >
                        {t(`home.howItWorks.steps.${step.key}.description`)}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div
          className={classNames(
            'order-1 lg:order-none lg:col-start-2 relative flex w-full h-full md:h-[500px] justify-end items-center',
            'mb-12 md:mb-20 lg:mb-0',
            videoWrapperClassName,
          )}
        >
          {!isDark ? (
            <video
              key="light"
              aria-hidden="true"
              autoPlay
              loop
              muted
              playsInline
              onContextMenu={(event) => event.preventDefault()}
              className={classNames(
                'w-full h-auto md:w-auto md:h-[500px] lg:aspect-[483/431] object-contain',
                videoClassName,
              )}
            >
              <source src={designVectorVideo} type="video/mp4" />
            </video>
          ) : (
            <video
              key="dark"
              aria-hidden="true"
              autoPlay
              loop
              muted
              playsInline
              onContextMenu={(event) => event.preventDefault()}
              className={classNames(
                'w-full h-auto md:w-auto md:h-[500px] lg:aspect-[75/71] object-contain rounded-[20px] bg-[#FFFFFF]',
                'dark:bg-[#151819] border-[0.1px] dark:border-[#FAFAFA]/25',
                videoClassName,
              )}
            >
              <source src={designDarkVectorVideo} type="video/mp4" />
            </video>
          )}
        </div>
      </div>
    </div>
  )
}
