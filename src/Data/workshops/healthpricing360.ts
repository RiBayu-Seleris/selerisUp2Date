export interface LocalizedWorkshopText {
  id?: string | null
  en?: string | null
}

export type WorkshopText = string | LocalizedWorkshopText

export interface WorkshopEvent {
  startDate: string | null
  endDate: string | null
  time: string | null
  timezone: WorkshopText
  format: string | null
  venue: WorkshopText | null
  price: number | string | null
  quota: number | null
  contactEmail: string | null
  contactWhatsapp: string | null
  cancellationPolicy: LocalizedWorkshopText
}

export interface WorkshopSession {
  module: number
  time: string | null
}

export interface WorkshopAgendaDay {
  day: number
  title?: LocalizedWorkshopText | null
  summary?: LocalizedWorkshopText | null
  sessions: WorkshopSession[]
}

export interface WorkshopFacilitator {
  name: string
  role: WorkshopText
  organization: WorkshopText
  photo: string | null
  credentials: string[]
  modules: number[]
  bio: LocalizedWorkshopText
  linkedin: string | null
}

export interface WorkshopFaq {
  question: LocalizedWorkshopText
  answer: LocalizedWorkshopText
}

export interface WorkshopModule {
  number: number
  day: number | null
  title: LocalizedWorkshopText
  summary: LocalizedWorkshopText
  type: string | null
  topics: LocalizedWorkshopText[]
}

export interface WorkshopShowcaseStep {
  title: LocalizedWorkshopText | null
  description: LocalizedWorkshopText | null
  imageUrl: string | null
  imageAlt: LocalizedWorkshopText | null
}

export interface WorkshopShowcase {
  title: LocalizedWorkshopText | null
  body: LocalizedWorkshopText | null
  steps: WorkshopShowcaseStep[]
  disclaimer: LocalizedWorkshopText | null
  linkUrl: string | null
  linkLabel: LocalizedWorkshopText | null
}

export interface WorkshopAudience {
  group: LocalizedWorkshopText | null
  roles: LocalizedWorkshopText[]
}

export interface WorkshopBenefit {
  title: LocalizedWorkshopText | null
  description: LocalizedWorkshopText | null
}

export interface WorkshopContent {
  label: LocalizedWorkshopText | null
  headline: LocalizedWorkshopText | null
  summary: LocalizedWorkshopText | null
  introQuestion: LocalizedWorkshopText | null
  description: LocalizedWorkshopText | null
  whyItMatters: LocalizedWorkshopText | null
  objective: LocalizedWorkshopText | null
  keyMessage: LocalizedWorkshopText | null
  learningOutcomes: LocalizedWorkshopText[]
  curriculumTitle: LocalizedWorkshopText | null
  curriculumDescription: LocalizedWorkshopText | null
  agendaTitle: LocalizedWorkshopText | null
  learningMethods: LocalizedWorkshopText[]
  showcase: WorkshopShowcase | null
  audienceDescription: LocalizedWorkshopText | null
  audience: WorkshopAudience[]
  benefitsDescription: LocalizedWorkshopText | null
  benefits: WorkshopBenefit[]
  ctaTitle: LocalizedWorkshopText | null
  ctaDescription: LocalizedWorkshopText | null
  seoTitle: LocalizedWorkshopText | null
  seoDescription: LocalizedWorkshopText | null
  ogImageUrl: string | null
  priceNote: LocalizedWorkshopText | null
}

export interface WorkshopBankAccount {
  bank: string
  number: string
  holder: string
}

export interface WorkshopPayment {
  accounts: WorkshopBankAccount[]
  instructions: LocalizedWorkshopText | null
}

export interface WorkshopRegistration {
  endpoint: string
  isOpen: boolean
  status: string
}

export interface Workshop {
  slug: string
  path: string
  name: string
  organizer: string
  subtitle: LocalizedWorkshopText | null
  highlights: LocalizedWorkshopText[]
  content: WorkshopContent | null
  payment: WorkshopPayment | null
  durationDays: number
  moduleCount: number
  handsOnModule: number
  event: WorkshopEvent
  agenda: WorkshopAgendaDay[]
  facilitators: WorkshopFacilitator[]
  faq: WorkshopFaq[]
  modules: WorkshopModule[]
  seo: { ogImage: string | null }
  registration: WorkshopRegistration
}

export const healthPricing360: Workshop = {
  slug: 'healthpricing-360',
  path: '/workshop/healthpricing-360',
  name: 'HEALTHPRICING 360°',
  organizer: 'Shield',
  subtitle: null,
  highlights: [],
  content: null,
  payment: null,
  durationDays: 2,
  moduleCount: 10,
  handsOnModule: 8,

  event: {
    startDate: null,
    endDate: null,
    time: null,
    timezone: 'WIB',
    format: null,
    venue: null,
    price: null,
    quota: null,
    contactEmail: null,
    contactWhatsapp: null,
    cancellationPolicy: { id: null, en: null },
  },

  agenda: [
    {
      day: 1,
      sessions: [
        { module: 1, time: null },
        { module: 2, time: null },
        { module: 3, time: null },
        { module: 4, time: null },
        { module: 5, time: null },
      ],
    },
    {
      day: 2,
      sessions: [
        { module: 6, time: null },
        { module: 7, time: null },
        { module: 8, time: null },
        { module: 9, time: null },
        { module: 10, time: null },
      ],
    },
  ],

  facilitators: [],

  faq: [],

  modules: [],

  seo: {
    ogImage: null,
  },

  registration: {
    endpoint: '/api/v1/app/workshop-registrations',
    isOpen: true,
    status: 'open',
  },
}

export const facilitatorTemplate: WorkshopFacilitator = {
  name: '',
  role: '',
  organization: '',
  photo: null,
  credentials: [],
  modules: [],
  bio: { id: '', en: '' },
  linkedin: null,
}
