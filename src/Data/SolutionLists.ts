import shield from '@/assets/icons/Solutions/shield'
import phone from '@/assets/icons/Solutions/phone'
import trash from '@/assets/icons/Solutions/trash'
import lens from '@/assets/icons/Solutions/lens'
import dna from '@/assets/icons/Solutions/dna'
import users from '@/assets/icons/Solutions/users'
import hands from '@/assets/icons/Solutions/hands'
import type { IconComponent } from '@/components/icons/iconTypes'
import { IS_PREVIEW_HOST } from '@/utils/previewHost'

export interface SolutionStat {
  value: string
}

export interface SolutionItem {
  id: number
  slug: string
  url: string
  icons: IconComponent
  bgColor: string
  darkBgColor: string
  iconColor: string
  darkIconColor: string
  overview: { stats: SolutionStat[] }
  keyFeatures: {
    image: string
    count: number
  }
  moreFeaturesCount: number
  businessBenefitsCount: number
  cta: { buttonUrl: string }
  isUnderConstruction?: boolean
}

export const SOLUTION_SHOWCASE_ENABLED = IS_PREVIEW_HOST

export const SolutionLists: SolutionItem[] = [
  {
    id: 1,
    slug: 'ai-powered',
    url: '/solution/ai-powered',
    icons: shield,
    bgColor: '#ADF9C5',
    darkBgColor: '#2AB857',
    iconColor: '#2AB857',
    darkIconColor: '#FFFFFF',

    overview: {
      stats: [{ value: '60+' }, { value: '60s' }, { value: '70%' }],
    },

    keyFeatures: {
      image: '/images/solutions/ai-powered.png',
      count: 4,
    },

    moreFeaturesCount: 1,
    businessBenefitsCount: 4,

    cta: {
      buttonUrl: '/contact',
    },
  },
  {
    id: 2,
    slug: 'mobile-health',
    url: '/solution/mobile-health',
    icons: phone,
    bgColor: '#ADF9D6',
    darkBgColor: '#23D88F',
    iconColor: '#02C285',
    darkIconColor: '#FFFFFF',

    overview: {
      stats: [{ value: '60s' }, { value: 'D2C' }, { value: '4' }],
    },

    keyFeatures: {
      image: '/images/solutions/mobile-health.png',
      count: 4,
    },

    moreFeaturesCount: 2,
    businessBenefitsCount: 4,

    cta: {
      buttonUrl: '/contact',
    },
  },
  {
    id: 3,
    slug: 'corporate-wellness',
    url: '/solution/corporate-wellness',
    icons: trash,
    bgColor: '#ADECF9',
    darkBgColor: '#3595E8',
    iconColor: '#2A7FB8',
    darkIconColor: '#FFFFFF',

    overview: {
      stats: [{ value: 'Zero' }, { value: 'Real-time' }, { value: 'ROI' }],
    },

    keyFeatures: {
      image: '/images/solutions/corporate-wellness.png',
      count: 4,
    },

    moreFeaturesCount: 2,
    businessBenefitsCount: 4,

    cta: {
      buttonUrl: '/contact',
    },
  },
  {
    id: 4,
    slug: 'remote-patient-monitoring',
    url: '/solution/remote-patient-monitoring',
    icons: lens,
    bgColor: '#FFCDB5',
    darkBgColor: '#F5942C',
    iconColor: '#F05222',
    darkIconColor: '#FFFFFF',

    overview: {
      stats: [{ value: '24/7' }, { value: 'Instant' }, { value: 'EMR' }],
    },

    keyFeatures: {
      image: '/images/solutions/remote-monitoring.png',
      count: 4,
    },

    moreFeaturesCount: 2,
    businessBenefitsCount: 4,

    cta: {
      buttonUrl: '/contact',
    },
  },
  {
    id: 5,
    slug: 'biological-age',
    url: '/solution/biological-age',
    icons: dna,
    bgColor: '#FFC2C2',
    darkBgColor: '#FF5F46',
    iconColor: '#FF5F46',
    darkIconColor: '#FFFFFF',

    overview: {
      stats: [{ value: 'AI' }, { value: 'SEA' }, { value: '∞' }],
    },

    keyFeatures: {
      image: '/images/solutions/biological-age.png',
      count: 4,
    },

    moreFeaturesCount: 1,
    businessBenefitsCount: 4,

    cta: {
      buttonUrl: '/contact',
    },
  },
  {
    id: 6,
    slug: 'population-health',
    url: '/solution/population-health',
    icons: users,
    bgColor: '#F9F1AD',
    darkBgColor: '#FFBE4D',
    iconColor: '#E9A928',
    darkIconColor: '#FFFFFF',

    overview: {
      stats: [{ value: '240M' }, { value: 'SaaS' }, { value: '∞' }],
    },

    keyFeatures: {
      image: '/images/solutions/population-health.png',
      count: 4,
    },

    moreFeaturesCount: 1,
    businessBenefitsCount: 4,

    cta: {
      buttonUrl: '/contact',
    },
  },
  {
    id: 7,
    slug: 'b2b-partnership',
    url: '/solution/b2b-partnership',
    icons: hands,
    bgColor: '#ADF9C5',
    darkBgColor: '#2AB857',
    iconColor: '#2AB857',
    darkIconColor: '#FFFFFF',

    overview: {
      stats: [{ value: '30+' }, { value: 'API' }, { value: '30yr' }],
    },

    keyFeatures: {
      image: '/images/solutions/b2b.png',
      count: 4,
    },

    moreFeaturesCount: 1,
    businessBenefitsCount: 4,

    cta: {
      buttonUrl: '/contact',
    },
  },
]
