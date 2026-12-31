import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { WORKSHOP_DYNAMIC, detailPathFor } from '@/Data/workshops'
import type { WorkshopEvent, WorkshopText } from '@/Data/workshops/healthpricing360'
import { useAutoRefresh } from '@/composables/useAutoRefresh'
import { getSentrisWorkshops, loadWorkshopList, useSentrisWorkshops } from '@/consumeAPI/workshopsApi'
import type { SentrisWorkshop } from '@/consumeAPI/workshopsApi'
import { useI18n } from '@/i18n'
import { finishPageLoading, startPageLoading } from '@/stores/pageLoading'
import type { WorkshopStatus } from '@/utils/workshopStatus'
import { pickText } from '@/utils/workshopText'

const STATUSES: WorkshopStatus[] = ['open', 'full', 'closed', 'past']

interface SentrisWorkshopSummary extends SentrisWorkshop {
  slug: string
  name: string
  organizer?: string | null
  subtitle?: WorkshopText | null
  summary?: WorkshopText | null
  highlights?: WorkshopText[] | null
  timezone?: WorkshopText | null
  format?: string | null
  city?: WorkshopText | null
}

interface WorkshopListEntry {
  slug: string
  path: string | null
  name: string
  organizer: string
  subtitle: string
  summary: string
  highlights: string[]
  event: Pick<WorkshopEvent, 'startDate' | 'endDate' | 'time' | 'timezone' | 'format' | 'price' | 'quota'> & {
    venue: string | null
  }
  registrationStatus: string
  featured: boolean
}

export interface WorkshopListItem extends WorkshopListEntry {
  status: WorkshopStatus
}

export type WorkshopListState = 'ready' | 'loading' | 'error'

interface LoadOptions {
  fresh?: boolean
  silent?: boolean
}

const todayKey = (): string => {
  const now = new Date()
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export const fromSentris = (source: SentrisWorkshop, locale: string): WorkshopListEntry => {
  const item = source as SentrisWorkshopSummary
  return {
    slug: item.slug,
    path: detailPathFor(item.slug),
    name: item.name,
    organizer: item.organizer || '',
    subtitle: pickText(item.subtitle, locale),
    summary: pickText(item.summary, locale),
    highlights: (item.highlights || []).map((highlight) => pickText(highlight, locale)).filter(Boolean),
    event: {
      startDate: item.start_date || null,
      endDate: item.end_date || null,
      time: null,
      timezone: item.timezone || 'WIB',
      format: item.format || null,
      venue: pickText(item.city, locale) || null,
      price: null,
      quota: null,
    },
    registrationStatus: item.registration?.status || 'closed',
    featured: Boolean(item.is_featured),
  }
}

const resolveStatus = (item: WorkshopListEntry, today: string): WorkshopStatus => {
  const lastDay = item.event.endDate || item.event.startDate
  if (lastDay && lastDay < today) return 'past'
  const status = item.registrationStatus as WorkshopStatus
  return STATUSES.includes(status) ? status : 'closed'
}

const compare = (firstItem: WorkshopListItem, secondItem: WorkshopListItem): number => {
  const rank = STATUSES.indexOf(firstItem.status) - STATUSES.indexOf(secondItem.status)
  if (rank) return rank
  const first = firstItem.event.startDate || '9999-12-31'
  const second = secondItem.event.startDate || '9999-12-31'
  return firstItem.status === 'past' ? second.localeCompare(first) : first.localeCompare(second)
}

export function useWorkshopList() {
  const { locale } = useI18n()
  const sentrisWorkshops = useSentrisWorkshops()
  const [state, setState] = useState<WorkshopListState>(!WORKSHOP_DYNAMIC || sentrisWorkshops ? 'ready' : 'loading')
  const pendingLoads = useRef<Set<() => void> | null>(null)

  const load = useCallback(({ fresh = true, silent = false }: LoadOptions = {}) => {
    const pending = pendingLoads.current
    if (!pending || !WORKSHOP_DYNAMIC) return
    if (silent) {
      return loadWorkshopList({ fresh: true })
        .then(() => {
          if (pendingLoads.current === pending) setState('ready')
        })
        .catch(() => {})
    }

    startPageLoading()
    const finish = () => {
      if (pending.delete(finish)) finishPageLoading()
    }
    pending.add(finish)

    const complete = (nextState: WorkshopListState) => {
      if (pendingLoads.current === pending) setState(nextState)
      finish()
    }
    return loadWorkshopList({ fresh }).then(
      () => complete('ready'),
      () => complete(getSentrisWorkshops() ? 'ready' : 'error'),
    )
  }, [])

  const items = useMemo(() => {
    const today = todayKey()
    return (sentrisWorkshops || [])
      .map((item) => fromSentris(item, locale))
      .map((item) => ({ ...item, status: resolveStatus(item, today) }))
      .sort(compare)
  }, [locale, sentrisWorkshops])

  useEffect(() => {
    const pending = new Set<() => void>()
    pendingLoads.current = pending
    void load()
    return () => {
      pendingLoads.current = null
      pending.forEach((finish) => finish())
    }
  }, [load])

  useAutoRefresh(WORKSHOP_DYNAMIC ? () => load({ silent: true }) : null)

  const reload = () => {
    if (WORKSHOP_DYNAMIC && !getSentrisWorkshops()) setState('loading')
    return load({ fresh: true })
  }

  return { items, state, reload }
}
