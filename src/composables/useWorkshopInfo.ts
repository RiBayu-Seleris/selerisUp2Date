import type { WorkshopEvent } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { pickText } from '@/utils/workshopText'

export interface WorkshopInfoSource {
  event?: Partial<WorkshopEvent> | null
}

interface WorkshopInfoValue {
  key: 'date' | 'time' | 'format' | 'location' | 'price' | 'quota'
  value: string | null
}

function parseDate(value: string | null | undefined): Date | null {
  if (!value) return null
  const [year, month, day] = String(value).split('-').map(Number)
  if (!year || !month || !day) return null
  return new Date(year, month - 1, day)
}

export const formatRupiah = (value: number): string =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

function formatDateLabel(event: Partial<WorkshopEvent>, intlLocale: string): string | null {
  const start = parseDate(event.startDate)
  if (!start) return null
  const end = parseDate(event.endDate)
  const full = new Intl.DateTimeFormat(intlLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  if (!end || end.getTime() === start.getTime()) return full.format(start)
  return full.formatRange(start, end)
}

function formatPriceLabel(price: WorkshopEvent['price'] | undefined, freeLabel: () => string): string | null {
  if (price === null || price === undefined || price === '') return null
  if (price === 0) return freeLabel()
  if (typeof price === 'number') return formatRupiah(price)
  return String(price)
}

export function useWorkshopInfo(source: WorkshopInfoSource | null | undefined) {
  const { t, locale } = useI18n()
  const event = source?.event || {}
  const intlLocale = locale === 'id' ? 'id-ID' : 'en-GB'

  const dateLabel = formatDateLabel(event, intlLocale)
  const timeLabel = event.time ? [event.time, pickText(event.timezone, locale)].filter(Boolean).join(' ') : null
  const formatLabel = event.format ? t(`workshop.formats.${event.format}`) : null
  const priceLabel = formatPriceLabel(event.price, () => t('workshop.info.free'))
  const quotaLabel = event.quota ? t('workshop.info.quotaValue', { n: event.quota }) : null

  const values: WorkshopInfoValue[] = [
    { key: 'date', value: dateLabel },
    { key: 'time', value: timeLabel },
    { key: 'format', value: formatLabel },
    { key: 'location', value: pickText(event.venue, locale) || null },
    { key: 'price', value: priceLabel },
    { key: 'quota', value: quotaLabel },
  ]

  const items = values.map((item) => ({
    ...item,
    label: t(`workshop.info.${item.key}`),
    isSet: Boolean(item.value),
    display: item.value || t('workshop.info.tba'),
  }))

  return { items, dateLabel, timeLabel, formatLabel, priceLabel, quotaLabel }
}
