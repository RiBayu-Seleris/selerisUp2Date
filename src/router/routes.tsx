import type { ComponentType } from 'react'
import type { Params, RouteObject } from 'react-router'
import {
  LICENSING_SECTION_PATH,
  LICENSING_SOLUTION_PATH,
  PARTNERSHIP_ENABLED,
  PARTNERSHIP_PAGE_PATH,
} from '@/Data/PartnershipList'
import { SOLUTION_SHOWCASE_ENABLED } from '@/Data/SolutionLists'
import { WORKSHOP_LIST_PATH } from '@/Data/workshops'

export interface RouteHandle {
  title?: string | ((params: Params) => string)
  redirectTo?: string
  externalUrl?: string
  requiresPublishedWorkshop?: boolean
}

interface PageModule {
  default: ComponentType
}

function lazyPage(importPage: () => Promise<PageModule>): RouteObject['lazy'] {
  return async () => {
    const page = await importPage()
    return { Component: page.default }
  }
}

function slugToTitle(slug: string | undefined): string {
  return String(slug ?? '')
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function redirectRoute(path: string, redirectTo: string): RouteObject {
  return { path, handle: { redirectTo } satisfies RouteHandle }
}

const partnershipRoutes: RouteObject[] = [
  {
    path: PARTNERSHIP_PAGE_PATH,
    lazy: lazyPage(() => import('@/views/Partnership')),
    handle: { title: 'Partnership' } satisfies RouteHandle,
  },
  redirectRoute('/partnership', PARTNERSHIP_PAGE_PATH),
  redirectRoute(LICENSING_SOLUTION_PATH, LICENSING_SECTION_PATH),
]

export const pageRoutes: RouteObject[] = [
  {
    index: true,
    lazy: lazyPage(() => import('@/views/Home')),
    handle: { title: 'Home' } satisfies RouteHandle,
  },
  {
    path: '/book-a-demo',
    lazy: lazyPage(() => import('@/views/BookDemo')),
    handle: { title: 'Demo' } satisfies RouteHandle,
  },
  redirectRoute('/about', '/'),
  {
    path: '/about',
    children: [
      {
        path: 'company',
        lazy: lazyPage(() => import('@/views/Company')),
        handle: { title: 'Company' } satisfies RouteHandle,
      },
      {
        path: 'teams',
        lazy: lazyPage(() => import('@/views/Team')),
        handle: { title: 'Team' } satisfies RouteHandle,
      },
      {
        path: 'innovation',
        lazy: lazyPage(() => import('@/views/Roadmap')),
        handle: { title: 'Innovation' } satisfies RouteHandle,
      },
      {
        path: 'frequently-ask-question',
        lazy: lazyPage(() => import('@/views/Faq')),
        handle: { title: 'FAQ' } satisfies RouteHandle,
      },
    ],
  },
  {
    path: '/services',
    lazy: lazyPage(() => import('@/views/Service')),
    handle: { title: 'Service' } satisfies RouteHandle,
  },
  ...(PARTNERSHIP_ENABLED ? partnershipRoutes : []),
  {
    path: '/contact',
    lazy: lazyPage(() => import('@/views/Contact')),
    handle: { title: 'Contact' } satisfies RouteHandle,
  },
  {
    path: '/seleris-chromatic-imaging',
    lazy: lazyPage(() => import('@/views/ChromaticImaging')),
    handle: { title: 'Home' } satisfies RouteHandle,
  },
  {
    path: '/seleris-deep-vitals',
    lazy: lazyPage(() => import('@/views/DeepVitals')),
    handle: { title: 'Home' } satisfies RouteHandle,
  },
  {
    path: '/seleris-deep-risk',
    lazy: lazyPage(() => import('@/views/DeepRisk')),
    handle: { title: 'Home' } satisfies RouteHandle,
  },
  {
    path: '/security',
    lazy: lazyPage(() => import('@/views/Security')),
    handle: { title: 'Security' } satisfies RouteHandle,
  },
  {
    path: '/term-and-condition',
    lazy: lazyPage(() => import('@/views/Term')),
    handle: { title: 'Terms & Conditions' } satisfies RouteHandle,
  },
  {
    path: '/privacy',
    lazy: lazyPage(() => import('@/views/Privacy')),
    handle: { title: 'Privacy & Policy' } satisfies RouteHandle,
  },
  redirectRoute('/product', '/'),
  redirectRoute('/product/medins', '/product/shield'),
  redirectRoute('/product/lifins', '/product/assure'),
  {
    path: '/product/health-care',
    handle: { externalUrl: 'https://seleriscare.ai/' } satisfies RouteHandle,
  },
  {
    path: '/product',
    lazy: lazyPage(() => import('@/views/Products/ProductLayout')),
    children: [
      {
        path: 'shield',
        lazy: lazyPage(() => import('@/views/Products/Shield')),
        handle: { title: 'Shield' } satisfies RouteHandle,
      },
      {
        path: 'credit-cover',
        lazy: lazyPage(() => import('@/views/Products/CC')),
        handle: { title: 'Credit Cover' } satisfies RouteHandle,
      },
      {
        path: 'assure',
        lazy: lazyPage(() => import('@/views/Products/Assure')),
        handle: { title: 'Assure' } satisfies RouteHandle,
      },
      {
        path: 'seleris-credit',
        lazy: lazyPage(() => import('@/views/Products/Credit')),
        handle: { title: 'Seleris Credit' } satisfies RouteHandle,
      },
    ],
  },
  redirectRoute('/solution', '/'),
  {
    path: '/solution/:slug',
    lazy: lazyPage(() =>
      SOLUTION_SHOWCASE_ENABLED ? import('@/views/SolutionShowcase') : import('@/views/Solutions'),
    ),
    handle: { title: (params) => slugToTitle(params.slug) || 'Solution' } satisfies RouteHandle,
  },
  {
    path: '/blogs',
    lazy: lazyPage(() => import('@/views/Blogs')),
    handle: { title: 'Blogs' } satisfies RouteHandle,
  },
  {
    path: '/blog/:slug',
    lazy: lazyPage(() => import('@/views/BlogDetail')),
    handle: { title: 'BlogDetail' } satisfies RouteHandle,
  },
  redirectRoute('/workshop', WORKSHOP_LIST_PATH),
  {
    path: WORKSHOP_LIST_PATH,
    lazy: lazyPage(() => import('@/views/Workshop/Workshops')),
    handle: { title: 'Workshops' } satisfies RouteHandle,
  },
  {
    path: '/workshop/healthpricing-360',
    lazy: lazyPage(() => import('@/views/Workshop/HealthPricing360')),
    handle: { title: 'HEALTHPRICING 360° Workshop', requiresPublishedWorkshop: true } satisfies RouteHandle,
  },
  {
    path: '/careers',
    lazy: lazyPage(() => import('@/views/Careers')),
    handle: { title: 'Career' } satisfies RouteHandle,
  },
  redirectRoute('/careers/apply', '/careers'),
  {
    path: '/face-tracking',
    lazy: lazyPage(() => import('@/views/SelerisFaceTracker')),
  },
  redirectRoute('*', '/'),
]
