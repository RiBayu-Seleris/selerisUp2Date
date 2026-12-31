import type { LocalizedWorkshopText, WorkshopText } from '@/Data/workshops/healthpricing360'
import type { SentrisWorkshop } from '@/consumeAPI/workshopsApi'

export type SentrisText = LocalizedWorkshopText | null | undefined

export interface SentrisShowcase {
  title?: SentrisText
  body?: SentrisText
  steps?: {
    title?: SentrisText
    description?: SentrisText
    image_url?: string | null
    image_alt?: SentrisText
  }[]
  disclaimer?: SentrisText
  link_url?: string | null
  link_label?: SentrisText
}

interface SentrisBankAccount {
  bank_name?: string
  account_number?: string | number | null
  account_name?: string
}

export interface SentrisPayment {
  accounts?: (SentrisBankAccount | null)[]
  instructions?: SentrisText
}

interface SentrisSession {
  type?: string
  module?: number | null
  start_time?: string | null
  end_time?: string | null
}

export interface SentrisDay {
  day: number
  title?: SentrisText
  summary?: SentrisText
  sessions?: SentrisSession[]
}

export interface SentrisFacilitator {
  name?: string | null
  role?: WorkshopText | null
  organization?: WorkshopText | null
  photo_url?: string | null
  credentials?: string[] | null
  modules?: number[] | null
  bio?: SentrisText
  linkedin_url?: string | null
}

interface SentrisAudience {
  group?: SentrisText
  roles?: SentrisText[] | null
}

export interface SentrisWorkshopDetail extends SentrisWorkshop {
  subtitle?: SentrisText
  highlights?: SentrisText[] | null
  label?: SentrisText
  headline?: SentrisText
  summary?: SentrisText
  intro_question?: SentrisText
  description?: SentrisText
  why_it_matters?: SentrisText
  objective?: SentrisText
  key_message?: SentrisText
  learning_outcomes?: SentrisText[] | null
  curriculum_title?: SentrisText
  curriculum_description?: SentrisText
  agenda_title?: SentrisText
  learning_methods?: SentrisText[] | null
  showcase?: SentrisShowcase | null
  audience_description?: SentrisText
  audience?: (SentrisAudience | null)[] | null
  benefits_description?: SentrisText
  benefits?:
    | {
        title?: SentrisText
        description?: SentrisText
      }[]
    | null
  cta_title?: SentrisText
  cta_description?: SentrisText
  seo_title?: SentrisText
  seo_description?: SentrisText
  og_image_url?: string | null
  price_note?: SentrisText
  payment?: SentrisPayment | null
  start_time?: string | null
  end_time?: string | null
  timezone?: WorkshopText | null
  format?: string | null
  venue?: WorkshopText | null
  price?: string | number | null
  quota?: number | null
  contact_email?: string | null
  contact_whatsapp?: string | null
  cancellation_policy?: SentrisText
  agenda?: SentrisDay[] | null
  modules?:
    | {
        number: number
        day?: number | null
        title?: SentrisText
        summary?: SentrisText
        type?: string | null
        topics?: SentrisText[] | null
      }[]
    | null
  facilitators?: SentrisFacilitator[] | null
  faq?:
    | {
        question?: SentrisText
        answer?: SentrisText
      }[]
    | null
}
