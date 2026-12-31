import { useEffect, useRef, useState } from 'react'
import { useIsDark } from '@/utils/useIsDark'
import HeroText from '@/components/reusable/HeroText'
import { roadmapData } from '@/Data/RoadmapData'
import type { RoadmapMilestone } from '@/Data/RoadmapData'
import { useCarousel } from '@/utils/carousel'
import { classNames } from '@/utils/classNames'
import RoadmapArrows from './Roadmap/RoadmapArrows'
import waveVideo from '@/assets/videos/Wave.mp4'
import waveDarkVideo from '@/assets/videos/WaveDark.mp4'
import diamondImage from '@/assets/images/Diamond.svg'
import { useI18n } from '@/i18n'

const initialYearIndex = roadmapData.findIndex((item) => item.year === 2025)
const initialProduct = roadmapData[initialYearIndex].data[0]

interface ActiveProduct {
  yearIndex: number
  productIndex: number
}

export default function Roadmap() {
  const { t } = useI18n()
  const isDark = useIsDark()
  const berlian = useCarousel()
  const kartu = useCarousel()
  const { segarkan } = kartu
  const [selectedProduct, setSelectedProduct] = useState<RoadmapMilestone>(initialProduct)
  const [activeProduct, setActiveProduct] = useState<ActiveProduct>({ yearIndex: initialYearIndex, productIndex: 0 })
  const shownProductRef = useRef(selectedProduct)

  useEffect(() => {
    if (shownProductRef.current === selectedProduct) return
    shownProductRef.current = selectedProduct
    segarkan(true)
  }, [selectedProduct, segarkan])

  const setActive = (yearIndex: number, productIndex: number) => {
    setActiveProduct({ yearIndex, productIndex })
    setSelectedProduct(roadmapData[yearIndex].data[productIndex])
  }

  const selectProduct = (product: RoadmapMilestone) => {
    setSelectedProduct(product)
  }

  return (
    <>
      <section className="flex w-full h-auto pt-[120px] sm:pt-[120px] md:pt-[150px] lg:pt-[160px] xl:pt-[160px] mb-10">
        <HeroText title={t('roadmapPage.title')} subtitle={t('roadmapPage.subtitle')} />
      </section>
      <section data-aos="fade-up" className="relative w-full h-auto mb-20">
        {!isDark ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            onContextMenu={(event) => {
              event.preventDefault()
            }}
            className="w-full object-cover object-center"
          >
            <source src={waveVideo} type="video/mp4" />
          </video>
        ) : (
          <video
            autoPlay
            loop
            muted
            playsInline
            onContextMenu={(event) => {
              event.preventDefault()
            }}
            className="w-full object-cover object-center"
          >
            <source src={waveDarkVideo} type="video/mp4" />
          </video>
        )}
      </section>
      <section data-aos="fade-up" className="relative w-full h-auto top-0">
        <div className="relative w-full h-auto justify-center">
          <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-r from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-r dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% left-0 top-0 z-30 rounded-r-2xl pointer-events-none" />
          <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-l from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-l dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% right-0 top-0 z-30 rounded-l-2xl pointer-events-none" />
          <RoadmapArrows
            canScrollLeft={berlian.bisaKeKiri}
            canScrollRight={berlian.bisaKeKanan}
            onScroll={berlian.geser}
          />
          <div
            ref={berlian.pasangEl}
            onMouseDown={berlian.seretMulai}
            onMouseMove={berlian.seretGerak}
            onMouseUp={berlian.seretSelesai}
            onMouseLeave={berlian.seretSelesai}
            onDragStart={(event) => {
              event.preventDefault()
            }}
            onClickCapture={berlian.tahanKlik}
            className="flex flex-row w-full h-[450px] sm:h-[550px] md:h-[550px] lg:h-[700px] z-20 overflow-x-auto snap-x snap-mandatory scroll-pl-8 pl-8 pr-14 sm:scroll-pl-28 sm:pl-28 sm:pr-14 hide-scrollbar cursor-grab"
          >
            {roadmapData.map((yearItem, yearIndex) => (
              <div
                key={yearIndex}
                className="relative flex flex-row w-auto h-full snap-start flex-shrink-0 z-10 space-x-0 sm:space-x-6"
              >
                <div className="relative w-[20%] h-auto">
                  <div className="relative w-full h-full flex flex-col">
                    <div className="w-full h-full">
                      <figure className="w-full max-w-max h-auto flex left-1/2 -translate-x-1/2 absolute top-1/2 -translate-y-1/2">
                        <img
                          src={diamondImage}
                          alt=""
                          className="w-full h-[80px] sm:h-[120px] md:h-[130px] lg:h-[130px] object-cover drop-shadow-[-5px_8px_5px_rgba(0,0,0,0.15)] md:drop-shadow-[-10px_10px_10px_rgba(0,0,0,0.25)] dark:drop-shadow-[0_0_30px_rgba(44,255,255,1)]"
                        />
                      </figure>
                    </div>
                    <div className="w-auto h-auto relative bottom-[130px] sm:bottom-[150px] md:bottom-[150px] lg:bottom-[250px] xl:bottom-[220px] flex justify-center items-center">
                      <div className="w-[100px] sm:w-[100px] h-full py-1 sm:py-2 rounded-md bg-gradient-to-r from-[#2C43B7] to-[#50B6EE] flex justify-center items-center">
                        <span className="text-[#FAFAFA] font-[400] text-[16px] sm:text-[18px] text-center">
                          {yearItem.year}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {yearItem.data.map((product, productIndex) => (
                  <div key={productIndex} className="relative w-auto h-full">
                    <div className="relative w-full h-full">
                      <div
                        onClick={() => {
                          setActive(yearIndex, productIndex)
                          selectProduct(product)
                        }}
                        className="absolute w-6 h-6 sm:w-8 sm:h-8 p-1.5 rounded-full bg-gradient-to-r from-[#2C43B7] from-20% to-[#50B6EE] to-90% left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
                      >
                        <div
                          className={classNames('w-full h-full rounded-full', {
                            'bg-white dark:shadow-[0_0_30px_rgba(255,255,255,1)] transition-all duration-500 ease-in':
                              activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex,
                            'dark:bg-transparent transition-all duration-500 ease-in': !(
                              activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex
                            ),
                          })}
                        />
                      </div>
                      {product.quarters ? (
                        <div className="absolute bottom-[165px] sm:bottom-[210px] md:bottom-[210px] xl:bottom-[280px] z-20 px-8 sm:px-10 py-1 bg-gradient-to-r from-[#2C43B7] to-[#50B6EE] rounded-md left-1/2 -translate-x-1/2">
                          <span className="text-white text-[16px] sm:text-[18px]"> Q{product.quarters}</span>
                        </div>
                      ) : null}
                      <div
                        className={classNames('relative w-full h-1/2 z-10 flex flex-col', {
                          'pt-0 transition-all duration-500 ease-in':
                            activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex,
                          'pt-16 sm:pt-20 md:pt-20 xl:pt-36 transition-all duration-500 ease-in': !(
                            activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex
                          ),
                        })}
                      >
                        <div
                          className={classNames(
                            'flex justify-center relative left-1/2 -translate-x-1/2 w-[200px] sm:w-[270px] md:w-[250px] xl:w-[350px] p-[3px] rounded-xl',
                            {
                              'bg-gradient-to-r from-[#2C43B7] via-[#3ED2B2] to-[#50B6EE] dark:shadow-[0_0_30px_rgba(62,210,178,0.3)]':
                                activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex,
                              '': !(
                                activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex
                              ),
                            },
                          )}
                        >
                          <div
                            onClick={() => {
                              setActive(yearIndex, productIndex)
                              selectProduct(product)
                            }}
                            className={classNames('w-full rounded-lg flex flex-col items-center p-5 cursor-pointer', {
                              'bg-white dark:bg-[#323232]':
                                activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex,
                              '': !(
                                activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex
                              ),
                            })}
                          >
                            {product.logo ? (
                              <div className="flex flex-col justify-center items-center h-[100px]">
                                <img src={product.logo} alt="logo" className="w-full h-[40px] object-contain mb-4" />
                                <p className="text-[#195279] font-[500] text-[22px]">
                                  {t(`roadmap.${product.key}.title`)}
                                </p>
                                <p className="text-[#195279] font-[400] text-[16px] text-center">
                                  {t(`roadmap.${product.key}.subtitle`)}
                                </p>
                              </div>
                            ) : (
                              <div
                                className={classNames('flex flex-col items-center', {
                                  'justify-center transition-all duration-500 ease-in h-[40px] sm:h-[60px] md:h-[60px] xl:h-[100px]':
                                    activeProduct.yearIndex === yearIndex &&
                                    activeProduct.productIndex === productIndex,
                                  'justify-start transition-all duration-500 ease-in': !(
                                    activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex
                                  ),
                                })}
                              >
                                <p className="text-center font-[500] text-[12px] sm:text-[14px] md:text-[16px] xl:text-[22px] text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                                  {t(`roadmap.${product.key}.title`)}
                                </p>
                                <p className="font-[400] text-[10px] sm:text-[12px] md:text-[12px] xl:text-[16px] text-center text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                                  {t(`roadmap.${product.key}.subtitle`)}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                        <div
                          className={classNames(
                            'relative w-1 h-[80%] bg-gradient-to-t from-[#1091F3]/0 from-[15%] rounded-b-full to-[#1091F3] left-1/2 -translate-x-1/2',
                            {
                              'mt-2 transition-all duration-500 ease-in':
                                activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex,
                              'mt-0 transition-all duration-500 ease-in': !(
                                activeProduct.yearIndex === yearIndex && activeProduct.productIndex === productIndex
                              ),
                            },
                          )}
                        >
                          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#2B9DF4] absolute left-1/2 -translate-x-1/2" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="absolute top-1/2 w-full h-[4px] bg-gradient-to-r from-[#2C43B7] from-1% via-[#3ED2B2] via-40% to-[#50B6EE] to-100% z-0 dark:shadow-[0_0_20px_rgba(80,182,238,1)] rounded-full" />
        </div>
      </section>
      {selectedProduct ? (
        <section
          data-aos="fade-up"
          className="w-full h-auto -mt-[80px] sm:-mt-[70px] md:-mt-[100px] lg:-mt-[130px] xl:-mt-[130px] relative z-20"
        >
          <div className="w-full h-auto flex flex-col">
            <div className="w-full h-auto px-8 sm:px-8 md:px-10 xl:px-28">
              <div className="w-full h-auto relative p-[1.5px] bg-gradient-to-r from-[#2C43B7] via-[#3ED2B2] to-[#50B6EE] rounded-[20px] sm:rounded-[30px]">
                <div className="w-full h-full flex flex-col bg-[#FFFFFF] dark:bg-[#323232] p-6 sm:p-8 lg:p-10 rounded-[20px] sm:rounded-[30px] space-y-2 xl:space-y-5">
                  <p className="text-[14px] sm:text-[20px] md:text-[24px] xl:text-[24px] text-center text-[#195279] font-[500] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                    {t(`roadmap.${selectedProduct.key}.title`)}
                  </p>
                  <p className="text-center text-[#195279] dark:text-[#6F6F6F] text-[10px] sm:text-[12px] md:text-[14px] lg:text-[20px] lg:px-8">
                    {t(`roadmap.${selectedProduct.key}.description`)}
                  </p>
                </div>
              </div>
            </div>
            <div className="relative w-full h-auto mt-4 md:mt-5">
              <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-r from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-r dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% left-0 top-0 z-30 rounded-r-2xl pointer-events-none" />
              <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-l from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-l dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% right-0 top-0 z-30 rounded-l-2xl pointer-events-none" />
              <RoadmapArrows
                canScrollLeft={kartu.bisaKeKiri}
                canScrollRight={kartu.bisaKeKanan}
                onScroll={kartu.geser}
              />
              <div
                ref={kartu.pasangEl}
                onMouseDown={kartu.seretMulai}
                onMouseMove={kartu.seretGerak}
                onMouseUp={kartu.seretSelesai}
                onMouseLeave={kartu.seretSelesai}
                onDragStart={(event) => {
                  event.preventDefault()
                }}
                className="relative flex flex-row w-full max-h-screen gap-x-5 sm:gap-x-5 md:gap-x-10 py-5 overflow-x-auto snap-x snap-mandatory scroll-pl-8 pl-8 pr-8 sm:scroll-pl-10 sm:pl-10 sm:pr-10 md:scroll-pl-10 md:pl-10 md:pr-10 xl:scroll-pl-28 xl:pl-28 xl:pr-28 hide-scrollbar cursor-grab"
              >
                {Array.from({ length: selectedProduct.contentCount }, (_, position) => position + 1).map((index) => (
                  <div
                    key={index}
                    className="h-auto relative p-[1.5px] rounded-[20px] sm:rounded-[30px] bg-gradient-to-r from-[#2C43B7] via-[#3ED2B2] to-[#50B6EE]"
                  >
                    <div className="w-[300px] sm:w-[300px] md:w-[500px] h-full flex flex-col bg-[#FFFFFF] dark:bg-[#323232] p-5 md:p-8 rounded-[20px] sm:rounded-[30px]">
                      <p className="text-center h-[60px] px-10 sm:px-8 md:px-16 pb-4 text-[#195279] font-[500] text-[12px] sm:text-[14px] md:text-[16px] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                        {t(`roadmap.${selectedProduct.key}.content.${index - 1}.title`)}
                      </p>
                      <p className="text-center justify-start items-start text-[#195279] text-[10px] sm:text-[12px] md:text-[14px] dark:text-[#6F6F6F]">
                        {t(`roadmap.${selectedProduct.key}.content.${index - 1}.description`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
