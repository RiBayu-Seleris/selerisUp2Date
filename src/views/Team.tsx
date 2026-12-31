import HeroSection from '@/components/Team/HeroSection'
import TeamList from '@/components/Team/TeamList'
import DevelopmentTeam from '@/components/Team/DevelopmentTeam'
import PositionDescription from '@/components/Team/PositionDescription'
import Description from '@/components/Team/Description'

export default function Team() {
  return (
    <>
      <section className="flex relative w-full h-auto md:px-10 xl:px-14">
        <HeroSection />
      </section>
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto mt-20 sm:mt-32 xl:mt-28">
        <TeamList />
      </section>
      <section data-aos="fade-up" className="flex relative w-full h-auto mt-24 sm:mt-32 md:mt-36 lg:mt-36">
        <DevelopmentTeam />
      </section>
      <section data-aos="fade-up" className="flex relative w-full h-auto mt-5 sm:mt-10">
        <PositionDescription />
      </section>
      <section data-aos="fade-up" className="flex relative w-full h-auto mt-20 lg:mt-28 px-8 lg:px-16">
        <Description />
      </section>
    </>
  )
}
