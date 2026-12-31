import HeroText from '@/components/reusable/HeroText'
import { useI18n } from '@/i18n'

export default function Contact() {
  const { t } = useI18n()
  return (
    <div className="flex w-full h-auto pt-[120px] md:pt-[150px] lg:pt-[160px] xl:pt-[160px] px-6 md:px-0">
      <HeroText
        title={t('contact.contactTitle')}
        subtitle={t('contact.contactSubtitle')}
        description={t('contact.contactDescription')}
      />
    </div>
  )
}
