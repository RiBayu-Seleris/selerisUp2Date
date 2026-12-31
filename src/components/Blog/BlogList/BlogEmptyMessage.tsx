import { useI18n } from '@/i18n'
import { ALL_ARTICLES, hasDateRange } from './blogListFilters'
import type { BlogFilterValues } from './blogListFilters'

const MESSAGE_VARIANTS = {
  noResults: { wrapper: 'w-full h-auto mt-5 text-center py-6 text-gray-500', text: undefined, key: 'blog.noResults' },
  noArticles: { wrapper: 'w-full h-auto mt-5', text: 'text-center text-[#6E6E6E]', key: 'blog.noArticles' },
}

interface BlogEmptyMessageProps {
  variant: keyof typeof MESSAGE_VARIANTS
  filters: BlogFilterValues
}

export default function BlogEmptyMessage({ variant, filters }: BlogEmptyMessageProps) {
  const { t } = useI18n()
  const message = MESSAGE_VARIANTS[variant]
  const { category, dateRange } = filters

  return (
    <div className={message.wrapper}>
      <p className={message.text}>
        {t(message.key)}{' '}
        {category !== ALL_ARTICLES ? (
          <>
            {t('blog.inCategory')} <strong>{category}</strong>
          </>
        ) : null}
        {hasDateRange(dateRange) ? <>{t('blog.inDateRange', { start: dateRange.start, end: dateRange.end })}</> : null}
      </p>
    </div>
  )
}
