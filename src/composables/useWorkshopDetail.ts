import { useCallback, useEffect, useRef, useState } from 'react'
import { WORKSHOP_DYNAMIC } from '@/Data/workshops'
import type {
  LocalizedWorkshopText,
  Workshop,
  WorkshopAgendaDay,
  WorkshopContent,
  WorkshopFacilitator,
  WorkshopPayment,
  WorkshopShowcase,
} from '@/Data/workshops/healthpricing360'
import { loadWorkshopDetail } from '@/consumeAPI/workshopsApi'
import { useAutoRefresh } from '@/composables/useAutoRefresh'
import { toEnglish } from '@/utils/workshopText'

import type {
  SentrisDay,
  SentrisFacilitator,
  SentrisPayment,
  SentrisShowcase,
  SentrisText,
  SentrisWorkshopDetail,
} from './useWorkshopDetail/sentrisTypes'

const timeRange = (start: string | null | undefined, end: string | null | undefined): string | null => {
  if (!start) return null
  return end ? `${start}–${end}` : start
}

const bilingual = (value: SentrisText): LocalizedWorkshopText => ({
  id: value?.id || null,
  en: value?.en || toEnglish(value?.id) || value?.id || null,
})

const text = (value: SentrisText): LocalizedWorkshopText | null => (value ? bilingual(value) : null)

const texts = (items: SentrisText[] | null | undefined): LocalizedWorkshopText[] =>
  (items || []).map(bilingual).filter((item) => item.id || item.en)

const toShowcase = (showcase: SentrisShowcase | null | undefined): WorkshopShowcase | null =>
  showcase
    ? {
        title: text(showcase.title),
        body: text(showcase.body),
        steps: (showcase.steps || []).map((step) => ({
          title: text(step.title),
          description: text(step.description),
          imageUrl: step.image_url || null,
          imageAlt: text(step.image_alt),
        })),
        disclaimer: text(showcase.disclaimer),
        linkUrl: showcase.link_url || null,
        linkLabel: text(showcase.link_label),
      }
    : null

const toContent = (data: SentrisWorkshopDetail): WorkshopContent => ({
  label: text(data.label),
  headline: text(data.headline),
  summary: text(data.summary),
  introQuestion: text(data.intro_question),
  description: text(data.description),
  whyItMatters: text(data.why_it_matters),
  objective: text(data.objective),
  keyMessage: text(data.key_message),
  learningOutcomes: texts(data.learning_outcomes),
  curriculumTitle: text(data.curriculum_title),
  curriculumDescription: text(data.curriculum_description),
  agendaTitle: text(data.agenda_title),
  learningMethods: texts(data.learning_methods),
  showcase: toShowcase(data.showcase),
  audienceDescription: text(data.audience_description),
  audience: (data.audience || [])
    .filter((group) => Array.isArray(group?.roles))
    .map((group) => ({ group: text(group?.group), roles: texts(group?.roles) }))
    .filter((group) => group.roles.length),
  benefitsDescription: text(data.benefits_description),
  benefits: (data.benefits || []).map((item) => ({
    title: text(item.title),
    description: text(item.description),
  })),
  ctaTitle: text(data.cta_title),
  ctaDescription: text(data.cta_description),
  seoTitle: text(data.seo_title),
  seoDescription: text(data.seo_description),
  ogImageUrl: data.og_image_url || null,
  priceNote: text(data.price_note),
})

const toPayment = (payment: SentrisPayment | null | undefined): WorkshopPayment | null => {
  const accounts = (payment?.accounts || [])
    .map((account) => ({
      bank: account?.bank_name || '',
      number: String(account?.account_number ?? '').trim(),
      holder: account?.account_name || '',
    }))
    .filter((account) => account.number)
  return accounts.length ? { accounts, instructions: text(payment?.instructions) } : null
}

const toAgenda = (days: SentrisDay[] | null | undefined): WorkshopAgendaDay[] =>
  (days || [])
    .map((day) => ({
      day: day.day,
      title: text(day.title),
      summary: text(day.summary),
      sessions: (day.sessions || [])
        .filter(
          (session): session is typeof session & { module: number } =>
            session.type === 'module' && Boolean(session.module),
        )
        .map((session) => ({
          module: session.module,
          time: timeRange(session.start_time, session.end_time),
        })),
    }))
    .filter((day) => day.sessions.length)

const toFacilitator = (person: SentrisFacilitator): WorkshopFacilitator => ({
  name: person.name || '',
  role: person.role || '',
  organization: person.organization || '',
  photo: person.photo_url || null,
  credentials: person.credentials || [],
  modules: person.modules || [],
  bio: bilingual(person.bio),
  linkedin: person.linkedin_url || null,
})

const applyDetail = (workshop: Workshop, data: SentrisWorkshopDetail): Workshop => {
  const status = data.registration?.status || 'closed'
  const agenda = toAgenda(data.agenda)

  return {
    ...workshop,
    subtitle: text(data.subtitle),
    highlights: texts(data.highlights),
    content: toContent(data),
    payment: toPayment(data.payment),
    event: {
      ...workshop.event,
      startDate: data.start_date ?? null,
      endDate: data.end_date ?? null,
      time: timeRange(data.start_time, data.end_time),
      timezone: data.timezone || 'WIB',
      format: data.format ?? null,
      venue: data.venue ?? null,
      price: data.price ?? null,
      quota: data.quota ?? null,
      contactEmail: data.contact_email ?? null,
      contactWhatsapp: data.contact_whatsapp ?? null,
      cancellationPolicy: bilingual(data.cancellation_policy),
    },
    registration: { ...workshop.registration, status, isOpen: status === 'open' },
    agenda: agenda.length ? agenda : workshop.agenda,
    modules: (data.modules || []).map((item) => ({
      number: item.number,
      day: item.day ?? null,
      title: bilingual(item.title),
      summary: bilingual(item.summary),
      type: item.type || null,
      topics: texts(item.topics),
    })),
    facilitators: (data.facilitators || []).map(toFacilitator),
    faq: (data.faq || []).map((item) => ({
      question: bilingual(item.question),
      answer: bilingual(item.answer),
    })),
  }
}

export function useWorkshopDetail(base: Workshop): Workshop {
  const [workshop, setWorkshop] = useState<Workshop>(() => JSON.parse(JSON.stringify(base)) as Workshop)
  const lastDetail = useRef({ json: '', workshop })
  const mountVersion = useRef(0)
  const { slug } = base

  const refresh = useCallback(
    (fresh = false) => {
      const version = mountVersion.current
      return loadWorkshopDetail(slug, { fresh })
        .then((data) => {
          if (!data || version !== mountVersion.current) return
          const json = JSON.stringify(data)
          if (json === lastDetail.current.json) return
          lastDetail.current.json = json
          const nextWorkshop = applyDetail(lastDetail.current.workshop, data as SentrisWorkshopDetail)
          lastDetail.current.workshop = nextWorkshop
          setWorkshop(nextWorkshop)
        })
        .catch(() => {})
    },
    [slug],
  )

  useEffect(() => {
    if (!WORKSHOP_DYNAMIC) return
    void refresh()
    return () => {
      mountVersion.current += 1
    }
  }, [refresh])

  useAutoRefresh(WORKSHOP_DYNAMIC ? () => refresh(true) : null)

  return workshop
}
