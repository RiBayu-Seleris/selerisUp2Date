import TechChromaticImaging from '@/components/icons/TechChromaticImaging'
import TechDeepVitals from '@/components/icons/TechDeepVitals'
import TechDeepRisk from '@/components/icons/TechDeepRisk'
import type { IconComponent } from '@/components/icons/iconTypes'

export interface TechnologyNavItem {
  url: string
  name: string
  icon: IconComponent
}

export const technologyList: TechnologyNavItem[] = [
  {
    url: '/seleris-chromatic-imaging',
    name: 'Seleris Chromatic Imaging',
    icon: TechChromaticImaging,
  },
  {
    url: '/seleris-deep-vitals',
    name: 'Seleris Deep Vitals',
    icon: TechDeepVitals,
  },
  {
    url: '/seleris-deep-risk',
    name: 'Seleris Deep Risk',
    icon: TechDeepRisk,
  },
]
