import { useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { clientLogos } from '@/Data/Products/Shield/ShieldClients'
import { classNames } from '@/utils/classNames'
import styles from './ShieldClients.module.css'
import { useI18n } from '@/i18n'

gsap.registerPlugin(ScrollTrigger)

const STAGGER = 1

function useClientLogosReveal(listRef: RefObject<HTMLUListElement | null>) {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const list = listRef.current
    const context = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(`.${styles.clientSlotLogo}`, list)
      gsap.set(items, { autoAlpha: 0 })

      ScrollTrigger.create({
        trigger: list,
        start: 'top 70%',
        once: true,
        onEnter: () => {
          const edge = document.documentElement.clientWidth
          const distances = items.map((item) => edge - item.getBoundingClientRect().left)
          gsap
            .timeline()
            .fromTo(
              items,
              { x: (index: number) => distances[index] },
              { x: 0, duration: 1.6, ease: 'power2.out', stagger: STAGGER },
              0,
            )
            .fromTo(items, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none', stagger: STAGGER }, 0)
        },
      })
    }, list ?? undefined)
    return () => context.revert()
  }, [listRef])
}

export default function ShieldClients() {
  const { t } = useI18n()
  const list = useRef<HTMLUListElement>(null)
  useClientLogosReveal(list)

  return (
    <section
      id="client"
      className={classNames(styles.clientSection, 'relative w-full bg-[#F8FAFC] px-8 py-[52px] md:py-[77px]')}
    >
      <div className="mx-auto max-w-[1376px] text-center">
        <h2
          data-aos="fade-up"
          className="text-[#0B2C5D] font-medium tracking-[-0.01em] text-[22px] md:text-[28px] xl:text-[36px] leading-tight"
        >
          {t('products.shared.ourClient')}
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay="80"
          className="mx-auto mt-[10px] md:mt-[13px] max-w-[454px] text-[#434750] text-[13px] md:text-[14px] xl:text-[15px] leading-[1.7]"
        >
          {t('products.shield.landing.clients.description')}
        </p>
        <ul
          ref={list}
          className="mt-[32px] md:mt-[45px] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center gap-x-[20px] gap-y-[26px]"
        >
          {clientLogos.map((logo, i) => (
            <li key={i} className="client-slot flex h-[58px] items-center justify-center">
              <img
                src={logo}
                alt=""
                width="200"
                height="72"
                decoding="async"
                className={classNames(styles.clientSlotLogo, 'h-[58px] w-auto max-w-full object-contain')}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
