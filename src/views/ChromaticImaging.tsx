import { useLocalizedList } from '@/utils/i18nList'
import { useCarousel } from '@/utils/carousel'
import HeroText from '@/components/reusable/TechHero'
import TechLogo from '@/components/reusable/TechLogo'
import TechCard from '@/components/reusable/TechCard'
import FlowSci from '@/components/Technology/FlowSci'
import SCI_Logo from '@/assets/images/technology/SCI-Logo.svg'
import Dark_SCI_Logo from '@/assets/images/technology/Dark-SCI-Logo.svg'
import { SCI_Content } from '@/Data/SCI_Content'
import Transition from '@/components/motion/Transition'

export default function ChromaticImaging() {
  const kartu = useCarousel()
  const localizedCards = useLocalizedList('technology.sci', SCI_Content, ['title', 'body'])

  return (
    <>
      <section className="flex relative w-full h-auto px-8 bg-[radial-gradient(ellipse_at_top,_#3CFF7A_-70%,_#FAFAFA_60%)] dark:bg-[radial-gradient(ellipse_at_top,_#3CFF7A_-70%,_#17181A_60%)]">
        <HeroText subtitle="Seleris Chromatic Imaging" />
      </section>
      <section
        data-aos="fade-up"
        className="flex relative w-full max-w-[1440px] 2xl:max-w-[1440px] mx-auto h-auto px-8 justify-center"
      >
        <TechLogo imgUrl={SCI_Logo} darkImgUrl={Dark_SCI_Logo} />
      </section>
      <section
        data-aos="fade-up"
        className="flex relative w-full max-w-[1440px] 2xl:max-w-[1440px] mx-auto h-auto px-8 justify-center mt-10 md:mt-20"
      >
        <div className="w-full h-auto flex justify-center mt-10 lg:mt-20 rounded-3xl">
          <FlowSci />
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="relative w-full max-w-[1440px] 2xl:max-w-[1440px] mx-auto h-auto mt-14 md:mt-20 mb-32"
      >
        <Transition
          enterActiveClass="duration-300 ease-out"
          enterFromClass="opacity-0 scale-75 -translate-x-3"
          leaveActiveClass="duration-200 ease-in"
          leaveToClass="opacity-0 scale-75 -translate-x-3"
        >
          {kartu.bisaKeKiri ? (
            <button
              onClick={() => {
                kartu.geser('left')
              }}
              aria-label="Scroll left"
              className="flex absolute left-2 lg:left-8 top-1/2 -translate-y-1/2 z-40 w-10 h-10 lg:w-12 lg:h-12 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          ) : null}
        </Transition>
        <Transition
          enterActiveClass="duration-300 ease-out"
          enterFromClass="opacity-0 scale-75 translate-x-3"
          leaveActiveClass="duration-200 ease-in"
          leaveToClass="opacity-0 scale-75 translate-x-3"
        >
          {kartu.bisaKeKanan ? (
            <button
              onClick={() => {
                kartu.geser('right')
              }}
              aria-label="Scroll right"
              className="flex absolute right-2 lg:right-8 top-1/2 -translate-y-1/2 z-40 w-10 h-10 lg:w-12 lg:h-12 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          ) : null}
        </Transition>
        <div
          ref={kartu.pasangEl}
          onMouseDown={kartu.seretMulai}
          onMouseMove={kartu.seretGerak}
          onMouseUp={kartu.seretSelesai}
          onMouseLeave={kartu.seretSelesai}
          onDragStart={(event) => {
            event.preventDefault()
          }}
          className="cursor-grab flex relative w-full h-auto px-8 justify-start overflow-x-auto snap-x snap-mandatory scroll-smooth hide-scrollbar gap-x-5 md:gap-x-5 lg:gap-x-8 scroll-pl-8 pl-8 pr-8"
        >
          {localizedCards.map((cardContent, index) => (
            <TechCard
              key={index}
              icon={cardContent.icon}
              bgCard={cardContent.bgCard}
              title={cardContent.title}
              titleColor={cardContent.titleColor}
              body={cardContent.body}
            />
          ))}
        </div>
      </section>
    </>
  )
}
