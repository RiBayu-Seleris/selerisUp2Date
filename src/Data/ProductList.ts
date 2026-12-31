import { productLandingPages } from '@/Data/ProductLandingPages'

export interface ProductItem {
  url: string
  formId?: string
  name: string
  target: string
  icon: string
  color: string
}

export const productList: ProductItem[] = [
  {
    url: productLandingPages.creditCover,
    formId: 'product-credit-cover',
    name: 'Credit Cover',
    target: '_blank',
    icon: 'credit-cover.webp',
    color: '#E84C7F',
  },
  {
    url: productLandingPages.assure,
    formId: 'product-assure',
    name: 'Assure',
    target: '_blank',
    icon: 'assure.webp',
    color: '#2AB857',
  },
  {
    url: productLandingPages.shield,
    formId: 'product-shield',
    name: 'Shield',
    target: '_blank',
    icon: 'shield.webp',
    color: '#2EC4B6',
  },
  {
    url: productLandingPages.selerisCredit,
    formId: 'product-seleris-credit',
    name: 'Credit',
    target: '_blank',
    icon: 'credit.webp',
    color: '#1485CB',
  },
  {
    url: 'https://seleriscare.ai/',
    name: 'Selica',
    target: '_blank',
    icon: 'care.webp',
    color: '#13B89C',
  },
  {
    url: 'https://selerisauto.ai',
    name: 'Drive',
    target: '_blank',
    icon: 'drive.webp',
    color: '#7CC417',
  },
  {
    url: 'https://lp-proper.seleris.ai',
    name: 'Proper',
    target: '_blank',
    icon: 'proper.webp',
    color: '#26DCA2',
  },
  {
    url: 'https://lp-selfit.seleris.ai/',
    name: 'Selfit+',
    target: '_blank',
    icon: 'selfit.webp',
    color: '#01A3E8',
  },
  {
    url: 'https://lp-selora.seleris.ai/',
    name: 'Selora',
    target: '_blank',
    icon: 'selora.webp',
    color: '#087BC1',
  },
  {
    url: 'https://auroracare.ai/',
    name: 'Aurora',
    target: '_blank',
    icon: 'aurora.webp',
    color: '#16D2A4',
  },
  {
    url: 'https://doctex.id/',
    name: 'Doctex',
    target: '_blank',
    icon: 'doctex.webp',
    color: '#4B1C8F',
  },
  {
    url: 'https://lp-seledoc.seleris.ai/',
    name: 'Seledoc',
    target: '_blank',
    icon: 'seledoc.webp',
    color: '#0A54AB',
  },
]
