import type { ComponentPropsWithRef } from 'react'
import DifferentSection from '@/components/reusable/Different'
import DifferentMobileSection from '@/components/reusable/DifferentMobile'
import RobotAI from '@/assets/images/robot-ai4.png'
import RobotAI2 from '@/assets/images/robot-ai3.webp'
import DifferentCard from '@/components/reusable/DifferentCard'
import teamIcon from '@/assets/icons/our-team.svg'
import innovationIcon from '@/assets/icons/innovation.svg'
import missionIcon from '@/assets/icons/mission.svg'
import performanceIcon from '@/assets/icons/performance.svg'
import { useI18n } from '@/i18n'

export interface DifferentProps extends ComponentPropsWithRef<'div'> {}

const MOBILE_SUBTITLE_CLASS = 'pr-10'

const mobileCards = [
  { key: 'team', image: teamIcon, subtitleClass: MOBILE_SUBTITLE_CLASS },
  { key: 'innovation', image: innovationIcon, subtitleClass: MOBILE_SUBTITLE_CLASS },
  { key: 'missions', image: missionIcon, subtitleClass: MOBILE_SUBTITLE_CLASS },
  { key: 'performance', image: performanceIcon, subtitleClass: undefined },
]

export default function Different(props: DifferentProps) {
  const { t } = useI18n()
  const title = t('home.different.title')
  const subtitle = t('home.different.subtitle')

  return (
    <DifferentSection
      bgImage="bg-different dark:bg-differentDark bg-cover bg-no-repeat"
      title={title}
      subtitle={subtitle}
      robotImage={RobotAI}
      mobileSlot={
        <DifferentMobileSection
          title={title}
          subtitle={subtitle}
          robotImage={RobotAI2}
          mobileContentDifferentSlot={mobileCards.map((card) => (
            <div key={card.key} className="w-full mb-5">
              <DifferentCard
                image={card.image}
                title={t(`home.different.items.${card.key}.title`)}
                subtitle={t(`home.different.items.${card.key}.subtitle`)}
                subtitleClass={card.subtitleClass}
              />
            </div>
          ))}
        />
      }
      {...props}
    >
      <div className="flex flex-row mb-10">
        <DifferentCard
          image={teamIcon}
          title={t('home.different.items.team.title')}
          subtitle={t('home.different.items.team.subtitle')}
          subtitleClass="xl:pr-32"
        />
        <DifferentCard
          image={innovationIcon}
          title={t('home.different.items.innovation.title')}
          subtitle={t('home.different.items.innovation.subtitle')}
          subtitleClass="lg:pr-10 xl:pr-20"
        />
      </div>
      <div className="flex flex-row">
        <DifferentCard
          image={missionIcon}
          title={t('home.different.items.missions.title')}
          subtitle={t('home.different.items.missions.subtitle')}
          subtitleClass="lg:pr-14 xl:pr-24"
        />
        <DifferentCard
          image={performanceIcon}
          title={t('home.different.items.performance.title')}
          subtitle={t('home.different.items.performance.subtitle')}
        />
      </div>
    </DifferentSection>
  )
}
