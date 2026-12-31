import HeroSection from '@/components/Service/HeroSection'
import ApiService from '@/components/Service/ApiService'
import Benefit from '@/components/Service/Benefit'
import GetStarted from '@/components/Service/GetStarted'

export default function Service() {
  return (
    <>
      <section className="flex relative w-full h-auto px-8">
        <HeroSection />
      </section>
      <section data-aos="fade-up" className="flex relative w-full h-auto px-8 mt-16">
        <ApiService />
      </section>
      <section data-aos="fade-up" className="flex relative w-full h-auto px-8">
        <Benefit />
      </section>
      <section data-aos="fade-up" className="flex relative w-full h-auto px-8">
        <GetStarted />
      </section>
    </>
  )
}
