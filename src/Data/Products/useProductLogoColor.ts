import { useLocation } from 'react-router'

function productLogoColor(pathname: string) {
  if (pathname === '/product/credit-cover') {
    return new URL('@/assets/Products/images/Logo/CC-Logo-Color.png', import.meta.url).href
  }
  if (pathname === '/product/shield') {
    return new URL('@/assets/Products/images/Logo/Shield-Logo-Color.png', import.meta.url).href
  }
  if (pathname === '/product/assure') {
    return new URL('@/assets/Products/images/Logo/Assure-Logo.png', import.meta.url).href
  }
  if (pathname === '/product/seleris-credit') {
    return new URL('@/assets/Products/images/Logo/credit-logo.png', import.meta.url).href
  }
  return null
}

export function useProductLogoColor() {
  const location = useLocation()
  return { logo: productLogoColor(location.pathname) }
}
