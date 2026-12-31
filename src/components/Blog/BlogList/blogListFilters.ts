import type { BlogCategory, BlogPost, BlogQuery } from '@/consumeAPI/blogsApi'
import type { TranslateFunction } from '@/i18n'

export const ALL_ARTICLES = 'All Articles'

export interface PostTimeOption {
  id: number
  name: string
  value: string
}

export interface DateRange {
  start: string
  end: string
}

export interface BlogFilterValues {
  category: string
  postTime: PostTimeOption
  searchQuery: string
  dateRange: DateRange
}

export type BlogListView =
  'typing' | 'error' | 'searchResults' | 'noResults' | 'noArticles' | 'categoryResults' | 'latest'

interface ViewInputs {
  loadingTyping: boolean
  hasError: boolean
  resultCount: number
  filters: BlogFilterValues
}

export function createPostTimeOptions(t: TranslateFunction): PostTimeOption[] {
  return [
    { id: 1, name: t('misc.latest'), value: 'latest' },
    { id: 2, name: t('misc.oldest'), value: 'oldest' },
    { id: 3, name: t('misc.views'), value: 'views' },
  ]
}

export function hasDateRange(range: DateRange) {
  return Boolean(range.start && range.end)
}

export function buildBlogQuery(filters: BlogFilterValues, categories: BlogCategory[]): BlogQuery {
  const params: BlogQuery = {}
  if (filters.category && filters.category !== ALL_ARTICLES) {
    const category = categories.find((item) => item.name === filters.category)
    if (category) params.category_id = category.id
  }
  if (filters.searchQuery) params.search = filters.searchQuery.trim()
  if (filters.postTime.value) params.sort_by = filters.postTime.value
  if (hasDateRange(filters.dateRange)) {
    params.start_date = filters.dateRange.start
    params.end_date = filters.dateRange.end
  }
  return params
}

const createdTime = (blog: BlogPost) => new Date(blog.created_at).getTime()

function sortBlogs(blogs: BlogPost[], sortBy: string) {
  if (sortBy === 'latest') blogs.sort((a, b) => createdTime(b) - createdTime(a))
  if (sortBy === 'oldest') blogs.sort((a, b) => createdTime(a) - createdTime(b))
  if (sortBy === 'views') blogs.sort((a, b) => (b.views || 0) - (a.views || 0))
}

export function filterBlogs(blogs: BlogPost[], filters: BlogFilterValues): BlogPost[] {
  if (!blogs?.length) return []
  let result = [...blogs]
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase()
    result = result.filter(
      (blog) => blog.title?.toLowerCase().includes(query) || blog.synopsis?.toLowerCase().includes(query),
    )
  }
  if (filters.category !== ALL_ARTICLES) {
    result = result.filter((blog) => blog.category_name === filters.category)
  }
  if (hasDateRange(filters.dateRange)) {
    const start = new Date(filters.dateRange.start)
    const end = new Date(filters.dateRange.end)
    result = result.filter((blog) => {
      const date = new Date(blog.created_at)
      return date >= start && date <= end
    })
  }
  sortBlogs(result, filters.postTime.value)
  return result
}

export function resolveBlogListView({ loadingTyping, hasError, resultCount, filters }: ViewInputs): BlogListView {
  if (loadingTyping) return 'typing'
  if (hasError) return 'error'
  if (filters.searchQuery) return resultCount ? 'searchResults' : 'noResults'
  const isCategoryFiltered = filters.category !== ALL_ARTICLES
  const isFiltered = isCategoryFiltered || Boolean(filters.dateRange.start) || Boolean(filters.dateRange.end)
  if (isFiltered && !resultCount) return 'noArticles'
  if (isCategoryFiltered && resultCount) return 'categoryResults'
  return 'latest'
}

export function isClickOutside(selector: string, target: EventTarget | null) {
  const elements = document.querySelectorAll(selector)
  return ![...elements].some((element) => element.contains(target as Node | null))
}
