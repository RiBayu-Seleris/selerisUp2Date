export interface ProductLandingPages {
  creditCover: string
  assure: string
  shield: string
  selerisCredit: string
}

export const productLandingPages: ProductLandingPages = {
  creditCover: 'https://lp-scc.seleris.ai',
  assure: 'https://lp-assure.seleris.ai',
  shield: 'https://lp-shield.seleris.ai',
  selerisCredit: 'https://lp-seleris-credit.seleris.ai',
}

export const isLightProductUrl = (url: string): boolean =>
  url.startsWith('/product') || Object.values(productLandingPages).some((page) => url.startsWith(page))
