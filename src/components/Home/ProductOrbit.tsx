import { type CSSProperties } from 'react'
import { useI18n } from '@/i18n'
import Logo from '@/assets/images/logo.png'
import DarkLogo from '@/assets/images/darklogo.png'
import type { ProductOrbitItem } from '@/Data/ProductOrbit'
import { useProductOrbit } from './ProductOrbit/useProductOrbit'
import { COMPACT_NAV, ITEM_COUNT, ORBIT_ITEMS, pad2 } from './ProductOrbit/orbitMath'
import { classNames } from '@/utils/classNames'
import styles from './ProductOrbit.module.css'

function logoSize(item: ProductOrbitItem): CSSProperties {
  return {
    width: `calc(${item.logoWidth}px * var(--ks))`,
    height: `calc(${item.logoHeight}px * var(--ks))`,
  }
}

export default function ProductOrbit() {
  const { t } = useI18n()
  const { engine, active, lines, ring } = useProductOrbit()

  return (
    <div
      ref={engine.attachRoot}
      role="region"
      aria-roledescription="carousel"
      aria-label={t('home.productOrbit.title')}
      className="relative z-10 flex flex-col w-full h-auto px-8 lg:px-12 xl:px-16 dark:bg-[#17181A]"
      onPointerLeave={engine.linkLeave}
      onFocus={engine.focusIn}
      onBlur={engine.focusOut}
      onKeyDown={engine.keyDown}
    >
      <div className="flex flex-col items-center gap-y-1.5 text-center">
        <p className="text-[#2AB857] font-[500] text-[18px] lg:text-[20px]">{t('home.productOrbit.eyebrow')}</p>
        <h2 className="text-[#195279] font-[500] text-[20px] lg:text-[34px] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
          {t('home.productOrbit.title')}
        </h2>
      </div>
      <div className="relative flex flex-col mt-4 md:mt-5 lg:mt-6">
        <div
          ref={engine.attachStage}
          aria-hidden="true"
          className={classNames(
            styles.orbitStage,
            'relative shrink-0 -mx-8 w-[calc(100%+4rem)] h-[200px] md:mx-0 md:w-full md:h-[270px] lg:h-[334px] xl:h-[407px] select-none touch-pan-y cursor-grab active:cursor-grabbing [--k:0.66] sm:[--k:0.76] lg:[--k:0.9] xl:[--k:1]',
            { [styles.isReady]: ring.ready },
          )}
          style={{ '--kn': ring.kn } as CSSProperties}
          onPointerDown={engine.pointerDown}
          onPointerMove={engine.pointerMove}
          onPointerUp={engine.endDrag}
          onPointerCancel={engine.endDrag}
        >
          <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
            <defs>
              <radialGradient id="po-floor">
                <stop offset="0" className={classNames(styles.poFloorIn)} />
                <stop offset="1" className={classNames(styles.poFloorOut)} />
              </radialGradient>
              <linearGradient
                id="po-track"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={ring.cy - ring.ry}
                y2={ring.cy + ring.ry}
              >
                <stop offset="0" className={classNames(styles.poTrackBack)} />
                <stop offset="1" className={classNames(styles.poTrackFront)} />
              </linearGradient>
            </defs>
            {ring.ready ? (
              <>
                <ellipse cx={ring.cx} cy={ring.cy} rx={ring.rx} ry={ring.ry} fill="url(#po-floor)" />
                <ellipse
                  className={classNames(styles.poRingInner)}
                  cx={ring.cx}
                  cy={ring.cy}
                  rx={ring.rx * 0.62}
                  ry={ring.ry * 0.62}
                  fill="none"
                  strokeWidth="1"
                />
                <ellipse
                  cx={ring.cx}
                  cy={ring.cy}
                  rx={ring.rx}
                  ry={ring.ry}
                  fill="none"
                  stroke="url(#po-track)"
                  strokeWidth="1.5"
                />
                <ellipse
                  ref={engine.attachDashRing}
                  className={classNames(styles.poRingOuter)}
                  cx={ring.cx}
                  cy={ring.cy}
                  rx={ring.rx * 1.08}
                  ry={ring.ry * 1.08}
                  fill="none"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={ring.dash}
                />
              </>
            ) : null}
          </svg>
          <div
            ref={engine.attachHub}
            className="absolute z-[60] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] md:w-[120px] md:h-[120px] lg:w-[140px] lg:h-[140px] xl:w-[160px] xl:h-[160px]"
            style={{ left: `${ring.hubX}px`, top: `${ring.hubY}px`, opacity: ring.ready ? 1 : 0 }}
          >
            <span className={classNames(styles.orbitHubGlow, 'absolute rounded-full')} />
            <span className="absolute inset-0 rounded-full bg-white dark:bg-[#1D1F23] border border-[#E3EEE9] dark:border-white/10 shadow-[0_24px_60px_-28px_rgba(25,82,121,0.45)] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]" />
            <span className={classNames(styles.orbitHubRing, 'absolute rounded-full')} />
            <img
              src={Logo}
              alt=""
              draggable="false"
              className="absolute left-1/2 top-1/2 w-[70%] lg:w-[66%] h-auto -translate-x-1/2 -translate-y-1/2 dark:hidden"
            />
            <img
              src={DarkLogo}
              alt=""
              draggable="false"
              className="absolute left-1/2 top-1/2 w-[70%] lg:w-[66%] h-auto -translate-x-1/2 -translate-y-1/2 hidden dark:block"
            />
          </div>
          {ORBIT_ITEMS.map((item, i) => (
            <div
              key={`${item.key}-${i}`}
              ref={(element) => {
                engine.attachNode(i, element)
              }}
              className={classNames(styles.orbitItem, 'absolute left-0 top-0 w-0 h-0', {
                [styles.isActive]: i === active,
              })}
              style={{ '--c': item.color } as CSSProperties}
            >
              <span className={classNames(styles.orbitPole, 'absolute')} />
              <span className={classNames(styles.orbitDot, 'absolute')} />
              <div className={classNames(styles.orbitFloat, 'absolute')}>
                <div
                  className={classNames(
                    styles.orbitCard,
                    'relative flex items-center justify-center bg-white dark:bg-[#1D1F23]',
                    { [styles.isActive]: i === active },
                  )}
                  onClick={() => {
                    engine.clickCard(i)
                  }}
                >
                  <img
                    src={`/assets/images/product-logo/light/${item.logo}`}
                    alt=""
                    draggable="false"
                    className="object-contain dark:hidden"
                    style={{ ...logoSize(item) }}
                  />
                  <img
                    src={`/assets/images/product-logo/dark/${item.darkLogo}`}
                    alt=""
                    draggable="false"
                    className={classNames(
                      'object-contain hidden dark:block',
                      item.logoPlate
                        ? 'box-content rounded-[calc(10px*var(--ks))] bg-white p-[calc(6px*var(--ks))]'
                        : '',
                    )}
                    style={{ ...logoSize(item) }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div
          ref={engine.attachCaptionBox}
          className="grid w-full max-w-[560px] mx-auto mt-4 lg:max-w-[640px] lg:mt-5 [--max-lines:3] lg:[--max-lines:2]"
          style={{ '--lines': lines } as CSSProperties}
        >
          {ORBIT_ITEMS.map((item, i) => (
            <div
              key={`${item.key}-${i}`}
              className={classNames(
                styles.orbitCaption,
                'flex flex-col items-center text-center gap-y-1.5 lg:gap-y-2',
                { [styles.isActive]: i === active },
              )}
              style={{ '--c': item.color } as CSSProperties}
              aria-hidden={i === active ? undefined : 'true'}
            >
              <p className="text-[16px] sm:text-[18px] lg:text-[22px] font-[600] text-[#195279] dark:text-[#FAFAFA]">
                {item.name}
              </p>
              <p
                ref={(element) => {
                  engine.attachDescription(i, element)
                }}
                className={classNames(
                  styles.orbitDesc,
                  'mb-2 lg:mb-3 text-[13px] sm:text-[14px] lg:text-[16px] leading-normal lg:leading-relaxed text-[#6B7280] dark:text-[#A1A1AA]',
                )}
              >
                {t(`home.banners.${item.key}`)}
              </p>
              {!item.url ? (
                <span className="mt-auto inline-flex items-center justify-center px-4 sm:px-5 py-2 rounded-full border border-dashed border-[#195279] text-[#195279] text-[12px] sm:text-[13px] lg:text-[14px] font-[500] whitespace-nowrap dark:border-[#2AB857] dark:text-[#FAFAFA]">
                  {t('common.comingSoon')}
                </span>
              ) : (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={i === active ? undefined : -1}
                  onClick={(event) => {
                    engine.clickProductLink(event, item.url)
                  }}
                  className={classNames(
                    styles.orbitLink,
                    'mt-auto inline-flex items-center justify-center gap-x-1.5 px-4 sm:px-5 py-2 rounded-full border border-[#195279] bg-[#195279] text-[#FAFAFA] text-[12px] sm:text-[13px] lg:text-[14px] font-[500] whitespace-nowrap dark:bg-[#2B2E32] dark:border-[#2AB857]',
                  )}
                  onPointerEnter={engine.linkEnter}
                  onPointerLeave={engine.linkLeave}
                >
                  {t('home.productOrbit.viewProduct')}{' '}
                  <svg
                    className="w-4 h-4 lg:w-[1.1rem] lg:h-[1.1rem]"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M14.43 18.07L20.5 12L14.43 5.93"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3.5 12H20.33"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center gap-x-3 sm:gap-x-4 mt-5 lg:mt-6">
        <button
          type="button"
          className="flex items-center justify-center w-10 h-10 rounded-full border border-[#DCE5EA] text-[#195279] hover:bg-[#195279] hover:border-[#195279] hover:text-white dark:border-white/15 dark:text-[#FAFAFA] dark:hover:bg-[#2AB857] dark:hover:border-[#2AB857] transition-colors duration-200"
          aria-label={t('home.productOrbit.previous')}
          onClick={() => {
            engine.shift(-1)
          }}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {!COMPACT_NAV ? (
          <div className="flex items-center">
            {ORBIT_ITEMS.map((item, i) => (
              <button
                key={`${item.key}-${i}`}
                type="button"
                className={classNames(styles.orbitPip, 'flex items-center h-6 px-[3px]', {
                  [styles.isActive]: i === active,
                })}
                style={{ '--c': item.color } as CSSProperties}
                aria-label={t('home.productOrbit.show', { name: item.name })}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => {
                  engine.select(i)
                }}
              >
                <span className="block h-2 rounded-full" />
              </button>
            ))}
          </div>
        ) : (
          <p className="min-w-[76px] text-center text-[14px] lg:text-[15px] font-[500] tabular-nums text-[#195279] dark:text-[#FAFAFA]">
            {pad2(active + 1)} <span className="text-[#9CA3AF]">/ {pad2(ITEM_COUNT)}</span>
          </p>
        )}
        <button
          type="button"
          className="flex items-center justify-center w-10 h-10 rounded-full border border-[#DCE5EA] text-[#195279] hover:bg-[#195279] hover:border-[#195279] hover:text-white dark:border-white/15 dark:text-[#FAFAFA] dark:hover:bg-[#2AB857] dark:hover:border-[#2AB857] transition-colors duration-200"
          aria-label={t('home.productOrbit.next')}
          onClick={() => {
            engine.shift(1)
          }}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
