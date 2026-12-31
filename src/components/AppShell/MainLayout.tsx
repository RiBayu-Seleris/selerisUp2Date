import { Outlet } from 'react-router'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import Touch from '@/components/Touch'
import ScrollTopButton from '@/components/reusable/ScrollTopButton'
import { classNames } from '@/utils/classNames'

export const FADE_IN_CLASSES = 'animate__animated animate__fadeIn animate__faster'

interface MainLayoutProps {
  pathname: string
  isLoaded: boolean
}

function hasTouchSection(pathname: string): boolean {
  return pathname !== '/blogs' && !pathname.startsWith('/blog/') && !pathname.startsWith('/workshop')
}

export default function MainLayout({ pathname, isLoaded }: MainLayoutProps) {
  const isTermsRoute = pathname === '/terms'
  const isSecurityRoute = pathname === '/security'
  const isPrivacyRoute = pathname === '/privacy'
  const isBookDemoRoute = pathname === '/book-a-demo'
  const isCompanyRoute = pathname === '/about/company'
  const isBlogDetail = pathname.startsWith('/blog/')

  return (
    <div
      className={classNames(
        'relative w-full h-auto font-poppins dark:bg-[#17181A] dark:text-white',
        isTermsRoute || isSecurityRoute || isPrivacyRoute ? 'bg-[#FFFFFF]' : 'bg-[#f9fafb]',
        isBookDemoRoute
          ? 'min-h-[100dvh] w-full dark:lg:bg-[radial-gradient(circle_at_0%_30%,_#3CFF7A_-70%,_#17181A_30%)]'
          : '',
        isCompanyRoute ? 'min-h-[100dvh] w-full' : '',
        !isBlogDetail ? 'overflow-x-clip' : '',
      )}
    >
      <main className={classNames('relative w-full max-w-[1440px] mx-auto z-10', isLoaded ? FADE_IN_CLASSES : '')}>
        <div className="flex fixed top-0 w-full h-auto z-50 transition-all duration-300 ease-in-out">
          <Navbar />
        </div>

        <ScrollTopButton />

        <Sidebar />

        <Outlet />

        {hasTouchSection(pathname) && (
          <section className="flex flex-col relative w-full mx-auto h-auto mt-32 px-8 xls:px-8 2xls:px-0">
            <Touch />
          </section>
        )}
      </main>

      <footer
        className={classNames(
          'w-full max-w-[1440px] h-auto px-8 mt-20 mx-auto z-10 dark:bg-[#17181A]/70',
          isLoaded ? FADE_IN_CLASSES : '',
        )}
      >
        <Footer />
      </footer>
    </div>
  )
}
