import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { useEffect, useState } from 'react'
import EcosystemConnections from '@/components/Partnership/EcosystemConnections'
import EcosystemOrbits from '@/components/Partnership/EcosystemOrbits'
import EcosystemPlatform from '@/components/Partnership/EcosystemPlatform'
import GlassAnalyticsPanel from '@/components/Partnership/GlassAnalyticsPanel'
import PartnerFloatingCard from '@/components/Partnership/PartnerFloatingCard'
import {
  AMBIENT_PARTICLES,
  ANALYTICS_PANELS,
  PARTNER_CARD_LAYOUT,
  PLATFORM,
  REVEAL_DELAY_MS,
  toPercentBox,
  toPercentX,
  toPercentY,
} from '@/components/Partnership/ecosystemLayout'
import { partnerPaths } from '@/Data/PartnershipList'
import type { PartnerPathKey } from '@/Data/PartnershipList'
import { classNames } from '@/utils/classNames'
import styles from './PartnershipEcosystem.module.css'

const WIDE_CARD_KEY = 'solution'

const cards = partnerPaths.map((path) => ({
  ...path,
  ...PARTNER_CARD_LAYOUT[path.key],
  isWide: path.key === WIDE_CARD_KEY,
}))

const panels = ANALYTICS_PANELS.map((panel) => ({
  ...panel,
  boxStyle: toPercentBox(panel.box),
  revealStyle: { '--reveal-delay': `${panel.revealDelay}ms` } as CSSProperties,
  floatStyle: {
    animationDuration: `${panel.floatDuration}s`,
    animationDelay: `${panel.floatDelay}s`,
  },
}))

const particles = AMBIENT_PARTICLES.map((particle) => ({
  ...particle,
  style: {
    left: `calc(${toPercentX(particle.x)} - ${particle.size / 2}px)`,
    top: `calc(${toPercentY(particle.y)} - ${particle.size / 2}px)`,
    width: `${particle.size}px`,
    height: `${particle.size}px`,
    animationDuration: `${particle.duration}s`,
    animationDelay: `${particle.delay}s`,
  },
}))

const orbitRevealStyle = { '--reveal-delay': `${REVEAL_DELAY_MS.orbits}ms` } as CSSProperties
const particleRevealStyle = { '--reveal-delay': `${REVEAL_DELAY_MS.flow}ms` } as CSSProperties
const platformRevealStyle = {
  '--reveal-delay': `${REVEAL_DELAY_MS.platform}ms`,
  transformOrigin: `${toPercentX(PLATFORM.x)} ${toPercentY(PLATFORM.y)}`,
} as CSSProperties

export interface PartnershipEcosystemProps extends ComponentPropsWithRef<'div'> {}

export default function PartnershipEcosystem(props: PartnershipEcosystemProps) {
  const { className, ...attributes } = props
  const [activePathKey, setActivePathKey] = useState<PartnerPathKey | null>(null)
  const [isMotionAllowed, setIsMotionAllowed] = useState(false)

  const activatePath = (key: PartnerPathKey) => {
    setActivePathKey(key)
  }
  const deactivatePath = (key: PartnerPathKey) => {
    setActivePathKey((currentKey) => (currentKey === key ? null : currentKey))
  }

  useEffect(() => {
    setIsMotionAllowed(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  return (
    <div
      className={classNames(
        'partnership-ecosystem relative -mx-4 w-[calc(100%+2rem)] [container-type:inline-size] sm:mx-auto',
        'sm:w-full sm:max-w-[640px] lg:max-w-[760px]',
        className,
      )}
      data-aos="partnership-ecosystem"
      aria-hidden="true"
      {...attributes}
    >
      <div className="relative aspect-[840/660] w-full">
        <div className={classNames(styles.ecosystemFade, 'absolute inset-0')} style={orbitRevealStyle}>
          <EcosystemOrbits />
        </div>
        {panels.map((panel) => (
          <div key={panel.variant} className="pointer-events-none absolute hidden sm:block" style={panel.boxStyle}>
            <div className={classNames(styles.ecosystemRise, 'h-full w-full')} style={panel.revealStyle}>
              <div className={classNames(styles.panelFloat, 'h-full w-full')} style={panel.floatStyle}>
                <div className="h-full w-full" style={{ transform: panel.transform }}>
                  <GlassAnalyticsPanel variant={panel.variant} />
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className={classNames(styles.ecosystemPop, 'absolute inset-0')} style={platformRevealStyle}>
          <EcosystemPlatform isHighlighted={activePathKey !== null} />
        </div>
        <EcosystemConnections activeKey={activePathKey} isMotionAllowed={isMotionAllowed} />
        {cards.map((card) => (
          <PartnerFloatingCard
            key={card.key}
            pathKey={card.key}
            icon={card.icon}
            anchor={card.anchor}
            placement={card.placement}
            revealDelay={card.revealDelay}
            swayDelay={card.swayDelay}
            isWide={card.isWide}
            onActivate={() => activatePath(card.key)}
            onDeactivate={() => deactivatePath(card.key)}
          />
        ))}
        <div
          className={classNames(styles.ecosystemFade, 'pointer-events-none absolute inset-0')}
          style={particleRevealStyle}
        >
          {particles.map((particle, index) => (
            <span
              key={index}
              className={classNames(
                styles.ambientParticle,
                'absolute rounded-full bg-[radial-gradient(circle,#F0FFF5_0%,#4ADE80_45%,transparent_72%)]',
                particle.isCompactVisible ? '' : 'hidden sm:block',
              )}
              style={particle.style}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
