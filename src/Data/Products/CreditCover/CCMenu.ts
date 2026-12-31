export interface CreditCoverMenuItem {
  href: string
  labelKey: string
}

export const ccMenu: CreditCoverMenuItem[] = [
  { href: '#hero', labelKey: 'nav.product_items.home' },
  { href: '#about', labelKey: 'nav.product_items.about' },
  { href: '#howapplicationwork', labelKey: 'nav.product_items.howItWorks' },
  { href: '#easyquick', labelKey: 'nav.product_items.features' },
  { href: '#testimonial', labelKey: 'nav.product_items.testimonial' },
  { href: '#faq', labelKey: 'nav.product_items.faq' },
  { href: '/contact', labelKey: 'nav.product_items.contact' },
]
