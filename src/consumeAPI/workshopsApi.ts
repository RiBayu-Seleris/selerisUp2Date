import axios from 'axios'
import { createStore, useStoreValue } from '@/stores/createStore'
import type { WorkshopStatusItem } from '@/utils/workshopStatus'

export type SentrisWorkshop = WorkshopStatusItem & { [key: string]: unknown }

interface WorkshopListResponse {
  data?: unknown
}

interface WorkshopDetailResponse {
  data?: SentrisWorkshop | null
}

interface CachedDetailRequest {
  promise: Promise<SentrisWorkshop | null>
  at: number
}

interface LoadOptions {
  fresh?: boolean
}

export const SENTRIS_BASE_URL = import.meta.env.DEV ? '' : (import.meta.env.VITE_API_URL ?? '')

const API = `${SENTRIS_BASE_URL}/api/v1/app`
const HEADERS = { Accept: 'application/json' }
const MAX_AGE_MS = 60_000

export const sentrisWorkshopsStore = createStore<{ workshops: SentrisWorkshop[] | null }>({ workshops: null })

export function getSentrisWorkshops(): SentrisWorkshop[] | null {
  return sentrisWorkshopsStore.getState().workshops
}

export function useSentrisWorkshops(): SentrisWorkshop[] | null {
  return useStoreValue(sentrisWorkshopsStore, (state) => state.workshops)
}

let listRequest: Promise<SentrisWorkshop[] | null> | null = null
let listFetchedAt = 0
let listJson = ''

export const loadWorkshopList = ({ fresh = false }: LoadOptions = {}): Promise<SentrisWorkshop[] | null> => {
  const isStale = Date.now() - listFetchedAt > MAX_AGE_MS
  if (!listRequest || (fresh && isStale)) {
    listRequest = axios
      .get<WorkshopListResponse>(`${API}/workshops`, { headers: HEADERS })
      .then(({ data }) => {
        const list = Array.isArray(data?.data) ? (data.data as SentrisWorkshop[]) : []
        const json = JSON.stringify(list)
        if (json !== listJson) {
          listJson = json
          sentrisWorkshopsStore.setState({ workshops: list })
        }
        listFetchedAt = Date.now()
        return getSentrisWorkshops()
      })
      .catch((error: unknown) => {
        listRequest = null
        throw error
      })
  }
  return listRequest
}

const detailRequests = new Map<string, CachedDetailRequest>()

function isNotFound(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 404
}

export const loadWorkshopDetail = (
  slug: string,
  { fresh = false }: LoadOptions = {},
): Promise<SentrisWorkshop | null> => {
  const cached = detailRequests.get(slug)
  if (!cached || (fresh && Date.now() - cached.at > MAX_AGE_MS)) {
    const promise: Promise<SentrisWorkshop | null> = axios
      .get<WorkshopDetailResponse>(`${API}/workshops/${encodeURIComponent(slug)}`, { headers: HEADERS })
      .then(({ data }) => data?.data ?? null)
      .catch((error: unknown) => {
        if (isNotFound(error)) return null
        if (detailRequests.get(slug)?.promise === promise) {
          detailRequests.delete(slug)
        }
        throw error
      })
    detailRequests.set(slug, { promise, at: Date.now() })
  }
  return detailRequests.get(slug)!.promise
}
