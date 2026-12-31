import { useEffect, useEffectEvent, useRef, useState } from 'react'
import EyeIcon from '@/components/icons/Eye'
import CommentIcon from '@/components/icons/Comment'
import ShareIcon from '@/components/icons/Share'
import axios from 'axios'
import Swal from 'sweetalert2'
import { useUtilsStore } from '@/stores/utils'
import { finishPageLoading, startPageLoading } from '@/stores/pageLoading'
import { useI18n } from '@/i18n'
import RouterLink from '@/components/RouterLink'
import shareFrame2Image from '@/assets/images/blog/share-frame2.svg'
import copyLinkImage from '@/assets/images/blog/copy-link.svg'
import linkedinImage from '@/assets/images/blog/linkedin.png'
import facebookImage from '@/assets/images/blog/facebook.png'
import twitterImage from '@/assets/images/blog/twitter.png'

interface HomeBlog {
  id: number
  slug: string
  cover: string
  category_name: string
  created_at: string
  title: string
  synopsis: string
  views: number
  comments: number
}

const BASE_URL = import.meta.env.VITE_API_URL
const TABLET_MIN_WIDTH = 768
const DESKTOP_MIN_WIDTH = 1024

const headerApi = {
  headers: {
    Accept: 'application/json',
  },
}

function useWindowWidth() {
  const [windowWidth, setWindowWidth] = useState(() => window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowWidth
}

async function fetchLatestBlogs(): Promise<HomeBlog[]> {
  const res = await axios.get(`${BASE_URL}/api/v1/app/blogs?sort_by=latest`, headerApi)
  return res.data?.data ?? []
}

export default function Blogs() {
  const { t } = useI18n()
  const utils = useUtilsStore()
  const [blogs, setBlogs] = useState<HomeBlog[]>([])
  const [activeShareId, setActiveShareId] = useState<number | null>(null)
  const shareRefs = useRef<Record<number, HTMLDivElement | null>>({})
  const windowWidth = useWindowWidth()

  const limit = windowWidth >= TABLET_MIN_WIDTH && windowWidth < DESKTOP_MIN_WIDTH ? 4 : 3
  const latestBlogs = Array.isArray(blogs) ? blogs.slice(0, limit) : []

  const closeShareOnOutsideClick = useEffectEvent((event: MouseEvent) => {
    if (!activeShareId) return
    const clickedInside = Object.values(shareRefs.current).some((element) => element?.contains(event.target as Node))
    if (!clickedInside) setActiveShareId(null)
  })

  useEffect(() => {
    startPageLoading()
    fetchLatestBlogs()
      .then(setBlogs)
      .catch((err) => console.error('Get blogs error:', err))
      .finally(finishPageLoading)
    const handleClickOutside = (event: MouseEvent) => closeShareOnOutsideClick(event)
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const toggleShare = (id: number) => {
    setActiveShareId((current) => (current === id ? null : id))
  }

  const copyLink = async (slug: string) => {
    const blogUrl = `${window.location.origin}/blog/${slug}`
    await navigator.clipboard.writeText(blogUrl)
    setActiveShareId(null)
    Swal.fire({
      toast: true,
      position: 'top',
      icon: 'success',
      title: t('home.blogs.linkCopied'),
      showConfirmButton: false,
      timer: 1500,
    })
  }

  return (
    <div className="flex flex-col dark:bg-[#17181A] gap-y-5">
      <div className="relative flex flex-col w-full h-auto px-8 lg:px-16 xls:px-8 gap-y-3 justify-center items-center">
        <div className="flex w-full h-auto justify-center items-center text-center">
          <p className="text-[#2AB857] font-[500] text-[18px] lg:text-[28px]">{t('home.blogs.eyebrow')}</p>
        </div>
        <div className="flex w-full h-auto justify-center items-center text-center">
          <p className="text-[#195279] font-[500] text-[20px] lg:text-[42px] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
            {t('home.blogs.title')}
          </p>
        </div>
      </div>
      <div className="flex flex-col relative w-full h-auto xl:px-16 mt-10 lg:mt-8">
        <div className="relative z-40 w-full h-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-8 md:px-8 xl:px-0">
          {latestBlogs.map((data, i) => (
            <div
              key={data.id}
              data-aos="zoom-in"
              data-aos-duration="600"
              data-aos-delay={i * 250}
              className="relative w-full h-auto grid rounded-[10px] p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A] dark:to-[#565656]"
            >
              <div className="flex flex-col w-full h-auto p-4 rounded-[9px] bg-[#FAFAFA] dark:bg-[#1D1F23]">
                <RouterLink to={`/blog/${data.slug}`}>
                  <div className="w-full h-auto xl:h-[170px]">
                    <img src={data.cover} alt="BlogImage" className="w-full h-full object-fill rounded-[10px]" />
                  </div>
                  <div className="flex flex-row w-full h-auto justify-between text-sm text-[#7A7A7A] my-5">
                    <div className="flex items-center bg-[#7B61FF]/10 dark:bg-transparent px-4 dark:px-0 rounded-[16px]">
                      <p className="text-[12px] md:text-[14px] lg:text-[14px] text-[#7B61FF] dark:text-[#FFFFFF] font-semibold">
                        {data.category_name}
                      </p>
                    </div>
                    <div className="flex items-center bg-[#3758F9] px-5 py-1 rounded-[5px]">
                      <p className="text-[#FFFFFF] text-[12px] md:text-[12px] lg:text-[14px]">
                        {utils.fromISODate(data.created_at)}
                      </p>
                    </div>
                  </div>
                  <div className="flex w-full h-auto sm:h-[45px] md:h-[50px] lg:h-[55px] text-left overflow-hidden">
                    <p className="text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-[500] text-[#111928] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] line-clamp-2">
                      {data.title}
                    </p>
                  </div>
                  <div className="flex w-full h-auto justify-start items-start my-3">
                    <p className="text-[12px] lg:text-[14px] text-[#637381] line-clamp-2 lg:line-clamp-2">
                      {data.synopsis}
                    </p>
                  </div>
                </RouterLink>
                <div className="relative w-full h-auto flex flex-row mt-4 mb-0 xl:mb-0">
                  <div className="w-auto flex flex-row gap-x-3 justify-start">
                    <RouterLink to={`/blog/${data.slug}`} className="flex flex-row justify-between gap-x-1">
                      <div className="w-full h-auto text-[#6E6E6E] dark:text-[#637381] flex items-center">
                        <EyeIcon className="w-5 h-5 sm:w-auto sm:h-auto" />
                      </div>
                      <div className="w-full h-full flex items-center">
                        <span className="text-[14px] text-[#6E6E6E] dark:text-[#637381]">
                          {utils.shortNumber(data.views)}
                        </span>
                      </div>
                    </RouterLink>
                    <RouterLink to={`/blog/${data.slug}`} className="flex flex-row justify-between gap-x-1">
                      <div className="w-full h-auto text-[#6E6E6E] dark:text-[#637381] flex items-center">
                        <CommentIcon className="w-5 h-5 sm:w-auto sm:h-auto" />
                      </div>
                      <div className="w-full h-auto">
                        <span className="text-[14px] text-[#6E6E6E] dark:text-[#637381]">
                          {utils.shortNumber(data.comments)}
                        </span>
                      </div>
                    </RouterLink>
                    <div
                      className="relative flex w-full h-auto share-wrapper"
                      ref={(element) => {
                        shareRefs.current[data.id] = element
                      }}
                    >
                      <div className="w-auto h-auto text-[#6E6E6E] dark:text-[#637381] cursor-pointer flex items-center">
                        <ShareIcon
                          onClick={(event) => {
                            event.stopPropagation()
                            toggleShare(data.id)
                          }}
                          className="w-5 h-5 sm:w-auto sm:h-auto"
                        />
                      </div>
                      <div
                        style={{ display: activeShareId === data.id ? undefined : 'none' }}
                        className="absolute z-50 -left-[65px] md:-left-[63px] lg:-left-[80px] -bottom-[190px] md:-bottom-[190px] lg:-bottom-[220px] xl:-bottom-[230px] w-[150px] lg:w-[180px] h-auto"
                      >
                        <div className="relative">
                          <img
                            src={shareFrame2Image}
                            alt=""
                            srcSet=""
                            className="w-full h-auto object-cover relative"
                          />
                          <div className="absolute w-full h-full top-2 lg:top-3 px-5 flex flex-col gap-y-2 sm:gap-y-3 justify-center">
                            <div
                              onClick={() => {
                                copyLink(data.slug)
                              }}
                              className="w-full h-auto cursor-pointer flex flex-row items-center gap-x-2 lg:gap-x-3"
                            >
                              <div className="w-5 h-auto lg:w-auto lg:h-auto">
                                <img src={copyLinkImage} alt="" srcSet="" />
                              </div>
                              <div className="w-[70%] h-auto flex items-center">
                                <span className="text-[14px]">{t('blog.copyLink')}</span>
                              </div>
                            </div>
                            <div className="w-full h-[1px] bg-[#EBEBEB]" />
                            <div className="w-full h-auto flex flex-col gap-y-4 lg:gap-y-5 cursor-pointer">
                              <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                                <div className="w-5 h-auto lg:w-auto lg:h-auto">
                                  <img src={linkedinImage} alt="" srcSet="" />
                                </div>
                                <div className="w-[70%] h-auto flex items-center">
                                  <span className="text-[14px]">LinkedIn</span>
                                </div>
                              </div>
                              <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                                <div className="w-5 h-auto lg:w-auto lg:h-auto">
                                  <img src={facebookImage} alt="" srcSet="" />
                                </div>
                                <div className="w-[70%] h-auto flex items-center">
                                  <span className="text-[14px]">Facebook</span>
                                </div>
                              </div>
                              <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                                <div className="w-5 h-auto lg:w-auto lg:h-auto">
                                  <img src={twitterImage} alt="" srcSet="" />
                                </div>
                                <div className="w-[70%] h-auto flex items-center">
                                  <span className="text-[14px]">Twitter(X)</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-auto h-auto mx-auto">
        <RouterLink
          to="/blogs"
          className="cursor-pointer flex flex-row items-center justify-center mb-5 sm:mb-5 lg:mb-5 mt-4 lg:mt-6 bg-[#195279] dark:bg-[#2B2E32] border-[1px] dark:border-[1px] dark:border-[#2AB857] px-6 py-2 rounded-full dark:shadow-[0px_4px_18.8px_0px_rgba(0,255,59,0.25)] z-30 transition-all duration-300 hover:translate-y-[-2px]"
        >
          <div>
            <p className="text-[12px] xl:text-[14px] font-[400] text-[#FAFAFA]">{t('home.blogs.more')}</p>
          </div>
          <div className="ml-3 text-[#FAFAFA] dark:text-[#FAFAFA]">
            <svg
              className="w-5 h-5 sm:w-3 sm:h-3 xl:w-5 xl:h-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14.43 18.07L20.5 12L14.43 5.92999"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3.50002 12L20.33 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </RouterLink>
      </div>
    </div>
  )
}
