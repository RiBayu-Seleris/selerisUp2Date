import { useState } from 'react'
import HeroSection from '@/components/Blog/HeroSection'
import BlogList from '@/components/Blog/BlogList'
import ArrowDown from '@/components/icons/ArrowDown'

export default function Blogs() {
  const [isAccountDropdown, setIsAccountDropdown] = useState(false)
  const [loginStatus] = useState(false)

  const toggleDropdown = () => setIsAccountDropdown((current) => !current)

  return (
    <>
      <section className="flex relative w-full h-auto md:px-12 xl:px-14">
        <HeroSection />
      </section>
      {loginStatus === true ? (
        <section data-aos="fade-up" className="flex flex-row relative w-full h-[70px] max-w-md mx-auto mt-10 lg:mt-10">
          <div className="relative w-full h-auto flex flex-row bg-green-500">
            <div className="w-[70%] h-auto flex flex-col justify-between px-3 bg-orange-400">
              <div className="w-full">
                <p className="text-[21px] text-[#195279] font-[400]"> Riski Yusuf Maulana </p>
              </div>
              <div className="w-full">
                <p className="text-[19px] text-[#B8B8B8] font-[400]">Account</p>
              </div>
            </div>
            <div className="relative w-[30%] h-auto pt-0.5 bg-purple-600">
              <button aria-label="Toggle Logout Button" onClick={toggleDropdown} className="w-7 h-7 p-1">
                <ArrowDown />
              </button>
              {isAccountDropdown ? (
                <div className="absolute w-full h-[50px] border-[1px] top-10 right-0 transition-all duration-500">
                  <div className="w-full h-full flex justify-center items-center">
                    <p className="text-[14px]">Logout</p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
      <section data-aos="fade-up" className="flex flex-col relative w-full h-auto xl:px-16 mt-10 lg:mt-8 mb-20">
        <BlogList />
      </section>
    </>
  )
}
