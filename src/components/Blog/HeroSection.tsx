import HeroText from '@/components/reusable/HeroText'
import { useI18n } from '@/i18n'

export default function HeroSection() {
  const { t } = useI18n()
  return (
    <div className="flex w-full h-auto pt-[90px] md:pt-[100px] xl:pt-[140px]">
      <HeroText title={t('blog.heroTitle')} subtitle={t('blog.heroSubtitle')} description={t('blog.heroDescription')} />
    </div>
  )
}
