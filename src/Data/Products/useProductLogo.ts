import { useLocation } from 'react-router'

function productLogo(pathname: string) {
  if (pathname === '/product/credit-cover') {
    return new URL('@/assets/Products/images/Logo/CC-Logo.png', import.meta.url).href
  }
  if (pathname === '/product/shield') {
    return new URL('@/assets/Products/images/Logo/Shield-Logo.png', import.meta.url).href
  }
  if (pathname === '/product/assure') {
    return new URL('@/assets/Products/images/Logo/Assure-Logo.png', import.meta.url).href
  }
  if (pathname === '/product/seleris-credit') {
    return new URL('@/assets/Products/images/Logo/credit-logo.png', import.meta.url).href
  }
  return null
}

export function useProductLogo() {
  const location = useLocation()
  return { logo: productLogo(location.pathname) }
}
