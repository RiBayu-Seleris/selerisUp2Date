import { useRef } from 'react'
import { REVIEW_DURATION_MS, useReviewCarousel } from './ShieldReviews/useReviewCarousel'
import { useLocalizedList } from '@/utils/i18nList'
import { shieldTestimonials } from '@/Data/Products/Shield/ShieldTestimonials'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'
import styles from './ShieldReviews.module.css'
import { useI18n } from '@/i18n'

const EMPTY_REVIEW = { comment: '', authorName: '', authorPosition: '' }

export default function ShieldReviews() {
  const { t } = useI18n()
  const reviews = useLocalizedList('products.shield.testimonials', shieldTestimonials, [
    'comment',
    'authorName',
    'authorPosition',
  ])
  const root = useRef<HTMLElement>(null)
  const {
    active,
    direction,
    paused,
    cycleKey,
    offsetOf,
    userGo,
    next,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onKey,
  } = useReviewCarousel(reviews.length, root)
  const current = reviews[active] || EMPTY_REVIEW

  return (
    <section id="testimonial" ref={root} className="relative w-full bg-[#F8FAFC] px-8 pt-[20px] pb-[65px] md:pb-[91px]">
      <div className="mx-auto max-w-[1376px]">
        <h2
          data-aos="fade-up"
          className="text-[#0B2C5D] font-medium tracking-[-0.01em] text-[22px] md:text-[24px] xl:text-[28px] leading-tight"
        >
          {t('products.shield.landing.reviews.title')}
        </h2>
        <div
          className="mt-[32px] md:mt-[45px] grid grid-cols-1 lg:grid-cols-[minmax(0,405px)_1fr] gap-[32px] lg:gap-[52px] items-center"
          role="region"
          aria-roledescription="carousel"
          aria-label={t('products.shield.landing.reviews.title')}
          tabIndex={0}
          onKeyDown={onKey}
        >
          <div className="rv-names relative hidden lg:block h-[267px] overflow-hidden" aria-hidden="true">
            {reviews.map((review, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                className={classNames(
                  styles.rvName,
                  'absolute left-0 right-0 top-1/2 flex items-start gap-[16px] pl-[49px] text-left',
                  {
                    [styles.isActive]: i === active,
                    [styles.isNear]: Math.abs(offsetOf(i)) === 1,
                  },
                )}
                style={{
                  transform: `translateY(calc(-50% + ${offsetOf(i) * 89}px)) scale(${i === active ? 1 : 0.94})`,
                }}
                onClick={() => {
                  userGo(i)
                }}
              >
                <span className={classNames(styles.rvDot, 'mt-[8px] h-[9px] w-[9px] shrink-0 rounded-full')} />
                <span>
                  <span
                    className={classNames(
                      styles.rvNameTitle,
                      'block text-[16px] xl:text-[20px] font-normal leading-snug',
                    )}
                  >
                    {review.authorName}
                  </span>
                  <span className="mt-[4px] block text-[#434750] text-[13px] leading-snug">
                    {review.authorPosition}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div
            className={classNames(styles.rvStage, 'relative select-none touch-pan-y')}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <svg
              className="h-[18px] w-[22px] text-[#0B2C5D]"
              viewBox="0 0 28 22"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5.2 22 0 22l6.4-22h7.1L5.2 22Zm14 0H14l6.4-22h7.1l-8.3 22Z" />
            </svg>
            <div className="relative mt-[20px] min-h-[186px] md:min-h-[162px]" aria-live="polite">
              <Transition name={direction > 0 ? 'rv-next' : 'rv-prev'} mode="out-in" classes={styles}>
                <figure key={active} className="m-0">
                  <blockquote className="text-[#0B2C5D] italic text-[17px] md:text-[20px] xl:text-[21px] leading-[1.55] font-normal">
                    {current.comment}
                  </blockquote>
                  <figcaption className="mt-[26px] flex flex-wrap items-baseline gap-x-[6px] gap-y-[4px]">
                    <span className="text-[#0B2C5D] text-[15px] xl:text-[17px]">{current.authorName}</span>
                    <span className="text-[#434750] text-[12px] xl:text-[13px]"> • {current.authorPosition}</span>
                  </figcaption>
                </figure>
              </Transition>
            </div>
            <div className="mt-[26px] flex items-center gap-[13px]">
              <button
                type="button"
                className={classNames(styles.rvArrow)}
                aria-label={t('products.shield.landing.reviews.previous')}
                onClick={() => {
                  userGo(active - 1, -1)
                }}
              >
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M12 5l-5 5 5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className={classNames(styles.rvArrow)}
                aria-label={t('products.shield.landing.reviews.next')}
                onClick={() => {
                  userGo(active + 1, 1)
                }}
              >
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M8 5l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className="flex flex-1 items-center gap-[4px] max-w-[211px]">
                {reviews.map((review, i) => (
                  <button
                    key={i}
                    type="button"
                    className={classNames(styles.rvSeg, 'relative h-[3px] flex-1 overflow-hidden rounded-full')}
                    aria-label={review.authorName}
                    aria-current={i === active}
                    onClick={() => {
                      userGo(i)
                    }}
                  >
                    {i === active ? (
                      <span
                        key={cycleKey}
                        className={classNames(styles.rvSegFill, 'absolute inset-0 rounded-full', {
                          [styles.isPaused]: paused,
                        })}
                        style={{ animationDuration: `${REVIEW_DURATION_MS}ms` }}
                        onAnimationEnd={next}
                      />
                    ) : null}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
