export interface KemenkesLogos {
  light: string
  dark: string
}

export interface SupportedCertificate {
  id: string
  certificate_number: string
}

export const kemenkesLogos: KemenkesLogos = {
  light: '/assets/images/certificate-icon/Kemenkes.webp',
  dark: '/assets/images/certificate-icon/Kemenkes-Dark.webp',
}

export const supportedLists: SupportedCertificate[] = [
  {
    id: 'official-statement',
    certificate_number: 'SKP-IP-01261-26',
  },
  {
    id: 'idak-statement',
    certificate_number: '20092300786420007',
  },
]
