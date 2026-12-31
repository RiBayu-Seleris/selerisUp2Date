import { useIsDark } from '@/utils/useIsDark'
import HeroText from '@/components/reusable/HeroText'
import designApiVideo from '@/assets/videos/DesignAPI.mp4'
import darkDesignApiVideo from '@/assets/videos/DarkDesignAPI.mp4'
import { useI18n } from '@/i18n'

export default function Benefit() {
  const { t } = useI18n()
  const isDark = useIsDark()
  return (
    <div className="flex flex-col w-full h-auto">
      <div className="flex w-full h-auto pt-[90px] md:pt-[100px] xl:pt-[100px]">
        <HeroText
          title={t('services.benefitsTitle')}
          subtitle={t('services.benefitsSubtitle')}
          description={t('services.benefitsDescription')}
        />
      </div>
      <div className="flex w-full h-full mt-20">
        {!isDark ? (
          <video autoPlay muted playsInline className="w-full h-full object-cover object-center rounded-3xl">
            <source src={designApiVideo} type="video/mp4" />
          </video>
        ) : (
          <video autoPlay muted playsInline className="w-full h-full object-cover object-center rounded-3xl">
            <source src={darkDesignApiVideo} type="video/mp4" />
          </video>
        )}
      </div>
    </div>
  )
}
