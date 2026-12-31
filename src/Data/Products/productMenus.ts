export interface ProductMenuItem {
  href: string
  labelKey: string
}

export const defaultProductMenu: ProductMenuItem[] = [
  { href: '#hero', labelKey: 'nav.product_items.home' },
  { href: '#about', labelKey: 'nav.product_items.about' },
  { href: '#testimonial', labelKey: 'nav.product_items.testimonial' },
  { href: '#faq', labelKey: 'nav.product_items.faq' },
  { href: '/contact', labelKey: 'nav.product_items.contact' },
]

export const creditProductMenu: ProductMenuItem[] = [
  { href: '#hero', labelKey: 'nav.product_items.home' },
  { href: '#about', labelKey: 'nav.product_items.product' },
  { href: '#technology', labelKey: 'nav.product_items.technology' },
  { href: '#whyus', labelKey: 'nav.product_items.whyUs' },
  { href: '/contact', labelKey: 'nav.product_items.contact' },
]

export const SELERIS_CREDIT_PATH = '/product/seleris-credit'
export const CREDIT_COVER_PATH = '/product/credit-cover'
export const SHIELD_PATH = '/product/shield'
export const ASSURE_PATH = '/product/assure'
