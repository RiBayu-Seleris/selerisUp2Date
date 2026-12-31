import { useMemo } from 'react'
import AboutFaq from '@/components/icons/AboutFaq'
import ResourceBlog from '@/components/icons/ResourceBlog'
import ResourceCareer from '@/components/icons/ResourceCareer'
import ResourceCustomerStories from '@/components/icons/ResourceCustomerStories'
import ResourceWorkshop from '@/components/icons/ResourceWorkshop'
import type { IconComponent } from '@/components/icons/iconTypes'
import { NEW_NAV_ENABLED } from '@/Data/NavMenu'
import { WORKSHOP_DYNAMIC, WORKSHOP_LIST_PATH } from '@/Data/workshops'
import { useSentrisWorkshops } from '@/consumeAPI/workshopsApi'
import { workshopStatus } from '@/utils/workshopStatus'

export interface ResourceItem {
  key: string
  url?: string
  activePrefix?: string
  icon: IconComponent
  isNew: boolean
  isComingSoon?: boolean
}

const blogItem: ResourceItem = {
  key: 'blogs',
  url: '/blogs',
  icon: ResourceBlog,
  isNew: false,
}

const careerItem: ResourceItem = {
  key: 'careers',
  url: '/careers',
  icon: ResourceCareer,
  isNew: false,
}

const customerStoriesItem: ResourceItem = {
  key: 'customerStories',
  icon: ResourceCustomerStories,
  isNew: false,
  isComingSoon: true,
}

export const FAQ_PATH = '/about/frequently-ask-question'

const faqItem: ResourceItem = {
  key: 'faq',
  url: FAQ_PATH,
  icon: AboutFaq,
  isNew: false,
}

export function useResourceList(): ResourceItem[] {
  const sentrisWorkshops = useSentrisWorkshops()

  return useMemo(() => {
    const workshops = WORKSHOP_DYNAMIC ? sentrisWorkshops || [] : []
    const workshopItem: ResourceItem = {
      key: NEW_NAV_ENABLED ? 'events' : 'workshops',
      url: WORKSHOP_LIST_PATH,
      activePrefix: '/workshop',
      icon: ResourceWorkshop,
      isNew: workshops.some((item) => workshopStatus(item) === 'open'),
    }
    if (NEW_NAV_ENABLED) {
      return [blogItem, workshopItem, customerStoriesItem, faqItem]
    }
    return [blogItem, careerItem, workshopItem]
  }, [sentrisWorkshops])
}
