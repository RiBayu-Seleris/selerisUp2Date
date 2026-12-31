import Herosection from '@/components/Home/Herosection'
import PartnersClients from '@/components/Home/PartnersClients'
import PartnersClientsMobile from '@/components/Home/PartnersClientsMobile'
import Description from '@/components/Description'
import AiDesc from '@/components/Home/AiDesc'
import Technology from '@/components/Home/Technology'
import Solutions from '@/components/Home/Solutions'
import Certificate from '@/components/Certificate'
import Supported from '@/components/Supported'
import Benefits from '@/components/Home/Benefits'
import ProductOrbit from '@/components/Home/ProductOrbit'
import Testimonial from '@/components/Home/Testimonial'
import Blogs from '@/components/Home/Blogs'
import Different from '@/components/Home/Different'
import FaceTracker from '@/components/Home/FaceTracker'
import WorkshopPopup from '@/components/Home/WorkshopPopup'

export default function Home() {
  return (
    <>
      <section className="relative flex w-full h-auto px-8">
        <Herosection />
      </section>
      <section data-aos="fade-up" className="hidden lg:flex w-full h-auto">
        <PartnersClients />
      </section>
      <section data-aos="fade-up" className="lg:hidden flex w-full h-auto">
        <PartnersClientsMobile />
      </section>
      <section data-aos="zoom-in" className="flex flex-col relative w-full h-auto mt-10 md:mt-10 lg:mt-24">
        <Certificate />
      </section>
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto mt-10 md:mt-10 lg:mt-24">
        <Supported />
      </section>
      <section
        data-aos="fade-up"
        className="flex flex-col relative w-full h-auto mt-10 lg:mt-14 motion-safe:[@media(min-width:1024px)_and_(min-height:740px)]:mt-0 px-8 xls:px-8"
      >
        <Description />
      </section>
      <section data-aos="fade-left" className="flex flex-col relative w-full h-auto mt-10 sm:mt-10 md:mt-16 xl:mt-16">
        <Benefits />
      </section>
      <section className="flex flex-col relative w-full h-auto mt-24 lg:mt-10 px-8 xl:mt-28">
        <AiDesc />
      </section>
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto mt-24 lg:mt-10 px-8 xl:mt-28">
        <Technology />
      </section>
      <section data-aos="fade-up" className="flex relative w-full h-auto mt-24 lg:mt-10 xl:mt-28">
        <FaceTracker />
      </section>
      <section className="flex flex-col relative w-full h-auto mt-24 lg:mt-10 xl:mt-36">
        <Solutions />
      </section>
      <section id="produk" data-aos="fade-up" className="flex flex-col relative w-full h-auto mt-24 xl:mt-32">
        <ProductOrbit />
      </section>
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto mt-24 xl:mt-32 mb-10">
        <Testimonial />
      </section>
      <section className="flex flex-col relative w-full h-auto mt-24 xl:mt-32 mb-10">
        <Blogs />
      </section>
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto px-8 xls:px-8 2xls:px-0 mt-24">
        <Different />
      </section>
      <WorkshopPopup />
    </>
  )
}
