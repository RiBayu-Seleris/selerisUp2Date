import type { ComponentPropsWithRef } from 'react'
import HeroWaves from '@/components/Partnership/HeroWaves'
import { classNames } from '@/utils/classNames'
import styles from './HeroBackground.module.css'

export interface HeroBackgroundProps extends ComponentPropsWithRef<'div'> {}

export default function HeroBackground(props: HeroBackgroundProps) {
  const { className, ...attributes } = props

  return (
    <div
      className={classNames(
        'pointer-events-none absolute inset-y-0 left-[calc(50%-50vw)] -z-10 w-screen overflow-hidden',
        className,
      )}
      aria-hidden="true"
      {...attributes}
    >
      <div
        className={classNames(
          'absolute inset-0 bg-[linear-gradient(115deg,#F9FBFC_0%,#F2F7F9_45%,#E6F1F2_100%)] dark:bg-none',
          'dark:bg-[#17181A]',
        )}
      />
      <div
        className={classNames(
          styles.heroAmbient,
          'absolute right-[-12%] top-[2%] h-[86%] w-[70%] rounded-full',
          'bg-[radial-gradient(closest-side,rgba(26,178,79,0.13),rgba(26,178,79,0.04)_55%,transparent)]',
          'dark:bg-[radial-gradient(closest-side,rgba(26,178,79,0.2),rgba(20,184,166,0.06)_55%,transparent)]',
        )}
      />
      <div
        className={classNames(
          'absolute left-[-14%] top-[-24%] h-[70%] w-[56%] rounded-full',
          'bg-[radial-gradient(closest-side,rgba(25,82,121,0.07),transparent)]',
          'dark:bg-[radial-gradient(closest-side,rgba(20,184,166,0.08),transparent)]',
        )}
      />
      <div
        className={classNames(
          'absolute inset-0 bg-[radial-gradient(rgba(25,82,121,0.14)_1px,transparent_1.5px)]',
          'bg-[length:22px_22px]',
          '[mask-image:radial-gradient(ellipse_48%_56%_at_74%_42%,#000_15%,transparent_72%)]',
          'dark:bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1.5px)]',
        )}
      />
      <svg
        className="absolute inset-0 hidden h-full w-full lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path d="M551 119A560 560 0 0 1 1518 677" className="stroke-white dark:stroke-white/[0.05]" strokeWidth="1.5" />
        <path
          d="M497 -22A690 690 0 0 1 1666 653"
          className="stroke-white/70 dark:stroke-white/[0.035]"
          strokeWidth="1.2"
          strokeDasharray="2 8"
          strokeLinecap="round"
        />
      </svg>
      <HeroWaves className="absolute bottom-0 left-1/2 h-[clamp(150px,18vw,280px)] w-[max(100%,780px)] -translate-x-1/2" />
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#F9FAFB] dark:to-[#17181A]" />
    </div>
  )
}
