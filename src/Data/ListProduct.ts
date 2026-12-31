import { productLandingPages } from '@/Data/ProductLandingPages'

export interface ProductBannerItem {
  id: number
  banner: string
  product_name: string
  color: string
  url: string
}

export const productBannerLists: ProductBannerItem[] = [
  {
    id: 1,
    banner: 'shield.png',
    product_name: 'Shield',
    color: 'text-[#2ec4b6]',
    url: `${productLandingPages.shield}/#cara-kerja`,
  },
  {
    id: 2,
    banner: 'cc.png',
    product_name: 'Seleris Credit Cover',
    color: 'text-[#e84c7f]',
    url: `${productLandingPages.creditCover}/#cara-kerja`,
  },
  {
    id: 3,
    banner: 'assure.png',
    product_name: 'Assure',
    color: 'text-[#2ab857]',
    url: `${productLandingPages.assure}/#cara-kerja`,
  },
  {
    id: 4,
    banner: 'care.png',
    product_name: 'Seleris Care',
    color: 'text-[#13b89c]',
    url: 'https://seleriscare.ai/',
  },
]
