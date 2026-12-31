import HeroSection from '@/components/Careers/HeroSection'
import CareerList from '@/components/Careers/CareerList'

export default function Careers() {
  return (
    <>
      <section className="flex relative w-full h-auto md:px-12 xl:px-14">
        <HeroSection />
      </section>
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto xl:px-16 mt-10 lg:mt-8 mb-20">
        <CareerList />
      </section>
    </>
  )
}
