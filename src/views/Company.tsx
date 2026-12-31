import { useState } from 'react'
import Hero from '@/components/About/Hero'
import DescAbout from '@/components/About/DescAbout'
import VisiMisi from '@/components/About/VisiMisi'
import Description from '@/components/Description'
import StepDescription from '@/components/About/StepDescription'
import Certificate from '@/components/Certificate'
import Deliver from '@/components/About/Deliver'
import Visionary from '@/components/About/Visionary'
import HeroDots from '@/components/Home/HeroDots'

export default function Company() {
  const [bagianAtas, setBagianAtas] = useState<HTMLDivElement | null>(null)

  return (
    <>
      <div ref={setBagianAtas} className="relative flex flex-col w-full h-auto">
        <HeroDots section={bagianAtas} live={true} lamps={2} lampScale={1.35} />
        <section
          data-aos="fade-up"
          className="flex flex-col relative w-full h-auto md:px-8 lg:px-16 xl:px-20 dark:md:px-20"
        >
          <Hero />
        </section>
        <section data-aos="fade-up" className="flex flex-col relative w-full h-auto px-8 mt-20 lg:mt-28">
          <DescAbout />
        </section>
      </div>
      <section data-aos="fade-up" className="relative w-full h-auto px-0 mt-32 md:mt-40 lg:mt-36 xl:mt-56">
        <Visionary />
      </section>
      <section data-aos="fade-up" className="relative w-full h-auto px-8 mt-20 lg:mt-28 xl:mt-40">
        <VisiMisi />
      </section>
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto px-8 mt-40 lg:mt-28 xl:mt-0">
        <Description />
      </section>
      <section
        data-aos="fade-up"
        className="flex flex-col relative w-full md:mt-10 lg:mt-10 xl:mt-0 pt-4 pb-8 lg:pt-0 lg:pb-0"
      >
        <Certificate />
      </section>
      <section
        data-aos="fade-up"
        className="flex relative w-full h-auto pb-8 lg:pb-0 px-8 md:px-8 lg:px-14 xl:px-20 mt-10 sm:mt-14 xl:mt-40 mb-20 md:mb-4 lg:mb-20 xl:mb-20"
      >
        <StepDescription />
      </section>
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto px-8">
        <Deliver />
      </section>
    </>
  )
}
