const REGISTRATION_STATUSES = ['open', 'full', 'closed'] as const

export type WorkshopRegistrationStatus = (typeof REGISTRATION_STATUSES)[number]
export type WorkshopStatus = WorkshopRegistrationStatus | 'past'

export interface WorkshopStatusItem {
  start_date?: string | null
  end_date?: string | null
  registration?: { status?: string | null } | null
  is_featured?: boolean | null
}

const endOfDay = (value: string | null | undefined): Date | null => {
  if (!value) return null
  const [y, m, d] = String(value).split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d, 23, 59, 59)
}

export function workshopStatus(item: WorkshopStatusItem | null | undefined, now: Date = new Date()): WorkshopStatus {
  const end = endOfDay(item?.end_date || item?.start_date)
  if (end && now > end) return 'past'
  const status = item?.registration?.status as WorkshopRegistrationStatus
  return REGISTRATION_STATUSES.includes(status) ? status : 'closed'
}

export function featuredWorkshop<Item extends WorkshopStatusItem>(
  list: readonly Item[],
  now: Date = new Date(),
): Item | null {
  const chosen = list.find((item) => item.is_featured && workshopStatus(item, now) !== 'past')
  if (chosen) return chosen
  return (
    list
      .filter((item) => workshopStatus(item, now) === 'open')
      .sort((a, b) => (a.start_date || '9999-12-31').localeCompare(b.start_date || '9999-12-31'))[0] || null
  )
}
