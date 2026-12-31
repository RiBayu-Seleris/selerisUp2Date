import { healthPricing360 } from './healthpricing360.ts'
import type { Workshop } from './healthpricing360.ts'

export interface WorkshopCatalogEntry {
  i18nKey: string
  workshop: Workshop
}

export const WORKSHOP_LIST_PATH = '/workshops'

export const workshopCatalog: WorkshopCatalogEntry[] = [{ i18nKey: 'healthpricing360', workshop: healthPricing360 }]

export const WORKSHOP_DYNAMIC = true

export const detailPathFor = (slug: string): string | null =>
  workshopCatalog.find((entry) => entry.workshop.slug === slug)?.workshop.path || null
