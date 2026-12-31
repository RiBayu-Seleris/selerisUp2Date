import { productLandingPages } from '@/Data/ProductLandingPages'

export interface ProductOrbitItem {
  key: string
  name: string
  url: string
  logo: string
  darkLogo: string
  color: string
  logoWidth: number
  logoHeight: number
  logoPlate?: boolean
}

export const productOrbit: ProductOrbitItem[] = [
  {
    key: 'credit-cover',
    name: 'Credit Cover',
    url: productLandingPages.creditCover,
    logo: 'credit-cover.png',
    darkLogo: 'credit-cover.png',
    color: '#E84C7F',
    logoWidth: 135,
    logoHeight: 63,
  },
  {
    key: 'assure',
    name: 'Assure',
    url: productLandingPages.assure,
    logo: 'assure.png',
    darkLogo: 'assure.png',
    color: '#2AB857',
    logoWidth: 140,
    logoHeight: 46,
  },
  {
    key: 'shield',
    name: 'Shield',
    url: productLandingPages.shield,
    logo: 'shield.png',
    darkLogo: 'shield.png',
    color: '#2EC4B6',
    logoWidth: 130,
    logoHeight: 49,
  },
  {
    key: 'credit',
    name: 'Credit',
    url: productLandingPages.selerisCredit,
    logo: 'credit.png',
    darkLogo: 'credit.png',
    color: '#1485CB',
    logoWidth: 122,
    logoHeight: 52,
  },
  {
    key: 'care',
    name: 'Selica',
    url: 'https://seleriscare.ai/',
    logo: 'care.svg',
    darkLogo: 'care.png',
    color: '#13B89C',
    logoWidth: 135,
    logoHeight: 47,
  },
  {
    key: 'drive',
    name: 'Drive',
    url: 'https://selerisauto.ai',
    logo: 'drive.png',
    darkLogo: 'drive.png',
    color: '#7CC417',
    logoWidth: 150,
    logoHeight: 40,
  },
  {
    key: 'proper',
    name: 'Proper',
    url: 'https://lp-proper.seleris.ai',
    logo: 'proper.svg',
    darkLogo: 'proper.svg',
    color: '#26DCA2',
    logoWidth: 148,
    logoHeight: 43,
  },
  {
    key: 'selfit',
    name: 'Selfit+',
    url: 'https://lp-selfit.seleris.ai/',
    logo: 'selfit.svg',
    darkLogo: 'selfit.svg',
    color: '#01A3E8',
    logoWidth: 145,
    logoHeight: 44,
  },
  {
    key: 'selora',
    name: 'Selora',
    url: 'https://lp-selora.seleris.ai/',
    logo: 'selora.svg',
    darkLogo: 'selora.svg',
    color: '#087BC1',
    logoWidth: 147,
    logoHeight: 44,
  },
  {
    key: 'aurora',
    name: 'Aurora',
    url: 'https://auroracare.ai/',
    logo: 'aurora.webp',
    darkLogo: 'aurora.webp',
    color: '#16D2A4',
    logoWidth: 160,
    logoHeight: 33,
  },
  {
    key: 'doctex',
    name: 'Doctex',
    url: 'https://doctex.id/',
    logo: 'doctex.webp',
    darkLogo: 'doctex.webp',
    color: '#4B1C8F',
    logoWidth: 140,
    logoHeight: 46,
  },
  {
    key: 'seledoc',
    name: 'Seledoc',
    url: 'https://lp-seledoc.seleris.ai/',
    logo: 'seledoc.webp',
    darkLogo: 'seledoc.webp',
    color: '#0A54AB',
    logoWidth: 160,
    logoHeight: 35,
  },
]
