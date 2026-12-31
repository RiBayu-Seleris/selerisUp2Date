import { useEffect, useMemo, useRef, useState } from 'react'
import Swal from 'sweetalert2'
import { useBlogsApi } from '@/consumeAPI/blogsApi'
import type { BlogCategory } from '@/consumeAPI/blogsApi'
import { useI18n } from '@/i18n'
import { useCarousel } from '@/utils/carousel'
import { gulirCepatKe } from '@/utils/smoothScroll'
import {
  ALL_ARTICLES,
  buildBlogQuery,
  createPostTimeOptions,
  filterBlogs,
  isClickOutside,
  resolveBlogListView,
} from './blogListFilters'
import type { BlogFilterValues, DateRange, PostTimeOption } from './blogListFilters'

const SEARCH_DEBOUNCE_MS = 500
const PAGE_SCROLL_OFFSET = 130
const COPY_TOAST_MS = 2000

export type ShareId = string | number

export interface ShareControls {
  activeShareId: ShareId | null
  toggleShare: (id: ShareId) => void
  copyLink: (slug?: string) => Promise<void>
}

export function useBlogList() {
  const { t } = useI18n()
  const api = useBlogsApi()
  const { categories, blogs, popularBlog, loading, error, pagination } = api
  const { getAllBlogs, getNewestBlog, getPopularBlog, fetchCategory } = api
  const [postTimeOptions] = useState(() => createPostTimeOptions(t))
  const [filters, setFilters] = useState<BlogFilterValues>(() => ({
    category: ALL_ARTICLES,
    postTime: postTimeOptions[0],
    searchQuery: '',
    dateRange: { start: '', end: '' },
  }))
  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  const [isPostTimeOpen, setIsPostTimeOpen] = useState(false)
  const [showDateRange, setShowDateRange] = useState(false)
  const [activeShareId, setActiveShareId] = useState<ShareId | null>(null)
  const [loadingTyping, setLoadingTyping] = useState(false)
  const filtersRef = useRef(filters)
  const categoriesRef = useRef(categories)
  const searchTimeoutRef = useRef<number | undefined>(undefined)
  const lastSearchIdRef = useRef(0)
  const populer = useCarousel()
  const { segarkan } = populer
  const popularCount = popularBlog?.length
  const carouselInputsRef = useRef({ popularCount, loading })

  const finalBlogs = useMemo(() => filterBlogs(blogs, filters), [blogs, filters])
  const view = resolveBlogListView({ loadingTyping, hasError: Boolean(error), resultCount: finalBlogs.length, filters })

  useEffect(() => {
    categoriesRef.current = categories
  }, [categories])

  useEffect(() => {
    getAllBlogs()
    getNewestBlog()
    getPopularBlog()
    fetchCategory()
  }, [getAllBlogs, getNewestBlog, getPopularBlog, fetchCategory])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isClickOutside('.category-box', event.target)) setIsCategoryOpen(false)
      if (isClickOutside('.posttime-box', event.target)) setIsPostTimeOpen(false)
      if (isClickOutside('.share-wrapper', event.target)) setActiveShareId(null)
      if (isClickOutside('.daterange-box', event.target)) setShowDateRange(false)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  useEffect(() => {
    const previous = carouselInputsRef.current
    if (previous.popularCount === popularCount && previous.loading === loading) return
    carouselInputsRef.current = { popularCount, loading }
    void segarkan()
  }, [popularCount, loading, segarkan])

  const updateFilters = (patch: Partial<BlogFilterValues>) => {
    const next = { ...filtersRef.current, ...patch }
    filtersRef.current = next
    setFilters(next)
  }

  const currentQuery = () => buildBlogQuery(filtersRef.current, categoriesRef.current)

  const fetchFirstPage = () => getAllBlogs({ ...currentQuery(), page: 1 })

  const changeSearchQuery = (query: string) => {
    updateFilters({ searchQuery: query })
    window.clearTimeout(searchTimeoutRef.current)
    const currentSearchId = ++lastSearchIdRef.current
    if (!query) {
      setLoadingTyping(false)
      void fetchFirstPage()
      return
    }
    setLoadingTyping(true)
    searchTimeoutRef.current = window.setTimeout(async () => {
      try {
        await fetchFirstPage()
      } finally {
        if (currentSearchId === lastSearchIdRef.current) setLoadingTyping(false)
      }
    }, SEARCH_DEBOUNCE_MS)
  }

  const changeDateRange = (patch: Partial<DateRange>) => {
    updateFilters({ dateRange: { ...filtersRef.current.dateRange, ...patch } })
    void fetchFirstPage()
  }

  const chooseCategory = (category: BlogCategory) => {
    updateFilters({ category: category.name })
    setIsCategoryOpen(false)
    void fetchFirstPage()
  }

  const chooseSort = (option: PostTimeOption) => {
    updateFilters({ postTime: option })
    setIsPostTimeOpen(false)
    void fetchFirstPage()
  }

  const toggleCategory = () => {
    setIsCategoryOpen((open) => !open)
    setIsPostTimeOpen(false)
    setActiveShareId(null)
  }

  const togglePostTime = () => {
    setIsPostTimeOpen((open) => !open)
    setIsCategoryOpen(false)
    setActiveShareId(null)
  }

  const toggleShare = (id: ShareId) => {
    setActiveShareId((current) => (current === id ? null : id))
    setIsCategoryOpen(false)
    setIsPostTimeOpen(false)
  }

  const toggleDateRange = () => setShowDateRange((open) => !open)

  const changePage = async (page: number) => {
    if (page < 1 || page > Number(pagination.last_page)) return
    const section = document.getElementById('blogSection') || document.getElementById('blogTop')
    if (section) {
      gulirCepatKe(section.getBoundingClientRect().top + window.pageYOffset - PAGE_SCROLL_OFFSET)
    }
    await getAllBlogs({ ...currentQuery(), page })
  }

  const copyLink = async (slug?: string) => {
    const blogUrl = `${window.location.origin}/blog/${slug}`
    try {
      await navigator.clipboard.writeText(blogUrl)
      Swal.fire({
        icon: 'success',
        title: t('blog.linkCopied'),
        text: t('blog.linkCopiedText'),
        toast: true,
        position: 'top',
        showConfirmButton: false,
        timer: COPY_TOAST_MS,
        timerProgressBar: true,
      })
    } catch (err) {
      console.error('Clipboard error (kemungkinan false error):', err)
    }
  }

  const reload = () => {
    void fetchFirstPage()
    getNewestBlog()
    getPopularBlog()
    if (!categories.length) fetchCategory()
  }

  return {
    api,
    view,
    finalBlogs,
    filters,
    populer,
    share: { activeShareId, toggleShare, copyLink } satisfies ShareControls,
    filterControls: {
      filters,
      categories,
      postTimeOptions,
      isCategoryOpen,
      isPostTimeOpen,
      showDateRange,
      toggleCategory,
      togglePostTime,
      toggleDateRange,
      chooseCategory,
      chooseSort,
      changeSearchQuery,
      changeDateRange,
    },
    changePage,
    reload,
  }
}

export type BlogFilterControls = ReturnType<typeof useBlogList>['filterControls']
