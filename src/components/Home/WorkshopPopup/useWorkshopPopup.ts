import { useEffect, useRef, useState } from 'react'
import { useContentReady } from '@/components/Products/Shield/useContentReady'
import { loadWorkshopList } from '@/consumeAPI/workshopsApi'
import { WORKSHOP_DYNAMIC } from '@/Data/workshops'
import { healthPricing360 as workshop } from '@/Data/workshops/healthpricing360'
import type { WorkshopEvent, WorkshopText } from '@/Data/workshops/healthpricing360'
import { featuredWorkshop, workshopStatus } from '@/utils/workshopStatus'

const DISMISS_KEY = `seleris:workshop-popup:${workshop.slug}`
const SHOW_DELAY_MS = 1400

export interface WorkshopPopupInfo {
  subtitle: WorkshopText | null
  event: Partial<WorkshopEvent>
}

const INITIAL_INFO: WorkshopPopupInfo = {
  subtitle: null,
  event: {
    startDate: null,
    endDate: null,
    time: null,
    timezone: 'WIB',
    format: null,
  },
}

function wasDismissed() {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1'
  } catch {
    return false
  }
}

function rememberDismissed() {
  try {
    sessionStorage.setItem(DISMISS_KEY, '1')
  } catch {
    return
  }
}

async function loadOpenWorkshopInfo(): Promise<WorkshopPopupInfo | null> {
  const list = await loadWorkshopList()
  if (!list) return null
  const item = featuredWorkshop(list)
  if (item?.slug !== workshop.slug || workshopStatus(item) !== 'open') return null
  return {
    subtitle: (item.subtitle as WorkshopText | undefined) || null,
    event: {
      ...INITIAL_INFO.event,
      startDate: item.start_date || null,
      endDate: item.end_date || null,
      timezone: (item.timezone as WorkshopText | undefined) || 'WIB',
      format: (item.format as string | undefined) || null,
    },
  }
}

export function useWorkshopPopup() {
  const contentReady = useContentReady()
  const [visible, setVisible] = useState(false)
  const [info, setInfo] = useState<WorkshopPopupInfo | null>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const eligible = info !== null

  useEffect(() => {
    if (!WORKSHOP_DYNAMIC || wasDismissed()) return
    loadOpenWorkshopInfo()
      .then((openInfo) => {
        if (openInfo) setInfo(openInfo)
      })
      .catch(() => undefined)
  }, [])

  useEffect(() => {
    if (!contentReady || !eligible || timerRef.current) return
    timerRef.current = window.setTimeout(() => setVisible(true), SHOW_DELAY_MS)
  }, [contentReady, eligible])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const close = () => {
    setVisible(false)
    rememberDismissed()
  }

  return { visible, info: info ?? INITIAL_INFO, close }
}
