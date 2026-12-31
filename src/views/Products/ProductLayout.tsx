import { Outlet, useLocation, useOutletContext } from 'react-router'
import CCNavbar from '@/components/Products/CreditCover/CCNavbar'
import ShieldNavbar from '@/components/Products/Shield/ShieldNavbar'
import Transition from '@/components/motion/Transition'
import ScrollTopButton from '@/components/reusable/ScrollTopButton'
import { CREDIT_COVER_PATH, SELERIS_CREDIT_PATH, SHIELD_PATH } from '@/Data/Products/productMenus'
import { useScrollStore } from '@/stores/scroll'
import { classNames } from '@/utils/classNames'
import Footer from '@productComponents/Footer'
import Navbar from '@productComponents/Navbar'
import Navbar3 from '@productComponents/Navbar3'
import NavbarScroll from '@productComponents/NavbarScroll'
import Sidebar from '@productComponents/Sidebar'
import styles from './ProductLayout.module.css'
import { useProductLayoutScroll } from './useProductLayoutScroll'

const HEADER_CLASS = 'fixed top-0 w-full z-50'

function ProductHeader({ pathname }: { pathname: string }) {
  const scrollStore = useScrollStore()

  if (pathname === SHIELD_PATH) {
    return (
      <header key="shield" className={HEADER_CLASS}>
        <ShieldNavbar />
      </header>
    )
  }
  if (pathname === CREDIT_COVER_PATH) {
    return (
      <header key="credit-cover" className={HEADER_CLASS}>
        <CCNavbar />
      </header>
    )
  }
  if (pathname !== SELERIS_CREDIT_PATH) {
    return (
      <header key="default" className={HEADER_CLASS}>
        <Transition name="slide-down" mode="out-in" classes={styles}>
          {scrollStore.isScrolled ? <NavbarScroll /> : <Navbar />}
        </Transition>
      </header>
    )
  }
  return (
    <header key="seleris-credit" className={HEADER_CLASS}>
      <Transition name="slide-down" mode="out-in" classes={styles}>
        {scrollStore.isScrolled ? <NavbarScroll /> : <Navbar3 />}
      </Transition>
    </header>
  )
}

export default function ProductLayout() {
  const outletClassName = useOutletContext<string | undefined>()
  const location = useLocation()

  useProductLayoutScroll()

  return (
    <div className={classNames('relative w-full mx-auto font-poppins', outletClassName)}>
      <main className="relative w-full mx-auto">
        <ProductHeader pathname={location.pathname} />
        <ScrollTopButton />
        <Sidebar />
        <Outlet />
      </main>
      <footer className="w-full max-w-[1440px] h-auto px-8 mx-auto mt-20 lg:mt-40">
        <Footer />
      </footer>
    </div>
  )
}
