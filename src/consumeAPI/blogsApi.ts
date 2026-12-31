import { useEffect, useState } from 'react'
import type { SetStateAction } from 'react'
import axios from 'axios'
import type { AxiosError, AxiosResponse } from 'axios'
import { clearSession } from '@/consumeAPI/authApi'
import { createStore, useStoreValue } from '@/stores/createStore'
import { finishPageLoading, startPageLoading } from '@/stores/pageLoading'

const BASE_URL = import.meta.env.VITE_API_URL
const MINIMUM_LOADING_TIME = 350

type BlogId = number | string

export interface BlogCategory {
  id: BlogId
  name: string
}

export interface BlogPost {
  id: BlogId
  slug: string
  title: string
  cover: string
  category_name: string
  author_name: string
  created_at: string
  synopsis: string
  likes: number
  views: number
  comments: number
}

export interface BlogComment {
  user: string
  content: string
  created_at: string
}

export interface BlogDetail extends BlogPost {
  content?: string | null
  comments_data?: BlogComment[] | null
}

export interface BlogPagination {
  current_page?: number
  last_page?: number
  total?: number
  per_page?: number
}

export interface BlogQuery {
  limit?: number
  page?: number
  category_id?: BlogId
  search?: string
  sort_by?: string
  start_date?: string
  end_date?: string
}

interface BlogResponse<Data> {
  status?: number
  message?: string
  data?: Data | null
}

interface BlogListResponse {
  data?: BlogPost[] | (BlogPagination & { data?: BlogPost[] }) | null
  pagination?: BlogPagination | null
}

interface SessionExpired {
  sessionExpired: true
  status?: undefined
}

interface LikeCheckResponse {
  liked?: boolean
  sessionExpired?: boolean
}

type LikeResponse = (AxiosResponse<unknown, unknown> & { sessionExpired?: undefined }) | SessionExpired
type CommentResponse = BlogResponse<unknown> & { sessionExpired?: boolean }
type BlogRequestError = AxiosError<{ message?: string }>
type EmptyNewestBlog = [] & Partial<Record<keyof BlogPost, never>>

interface BlogState {
  categories: BlogCategory[]
  blogs: BlogPost[]
  newestBlog: BlogPost | EmptyNewestBlog | null
  popularBlog: BlogPost[] | null
  blogDetail: BlogDetail | null
  blogDetailError: string | null
  newestError: string | null | undefined
  popularError: string | null
  blogsError: string | null
  error: string | null
  pagination: BlogPagination
  loading: boolean
}

interface LoadingTimer {
  id: number
  resolve: () => void
}

const endSessionIfUnauthorized = (error: unknown): boolean => {
  if ((error as BlogRequestError | null | undefined)?.response?.status !== 401) return false
  clearSession()
  return true
}

const headerApi = {
  headers: {
    Accept: 'application/json',
  },
}

const getHeaderApiToken = () => {
  const token = localStorage.getItem('token')
  return {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  }
}

function createBlogsApi() {
  const store = createStore<BlogState>({
    blogs: [],
    newestBlog: [],
    popularBlog: [],
    blogDetail: null,
    categories: [],
    blogDetailError: null,
    newestError: null,
    popularError: null,
    blogsError: null,
    error: null,
    pagination: {
      current_page: 1,
      last_page: 1,
      total: 0,
      per_page: 10,
    },
    loading: true,
  })

  let loadingStartedAt = Date.now()
  let loadingTimer: LoadingTimer | null = null
  let canScheduleTimer = true

  const clearLoadingTimer = () => {
    if (loadingTimer) window.clearTimeout(loadingTimer.id)
    loadingTimer = null
  }

  const manageLoadingTimer = () => {
    canScheduleTimer = true

    return () => {
      canScheduleTimer = false
      const timer = loadingTimer
      clearLoadingTimer()
      timer?.resolve()
    }
  }

  const startLoading = () => {
    clearLoadingTimer()
    loadingStartedAt = Date.now()
    store.setState({ loading: true })
    startPageLoading()
  }

  const stopLoading = (): Promise<void> => {
    finishPageLoading()
    clearLoadingTimer()
    const remaining = MINIMUM_LOADING_TIME - (Date.now() - loadingStartedAt)
    if (remaining <= 0 || !canScheduleTimer) {
      store.setState({ loading: false })
      return Promise.resolve()
    }
    return new Promise((resolve) => {
      const id = window.setTimeout(() => {
        loadingTimer = null
        store.setState({ loading: false })
        resolve()
      }, remaining)
      loadingTimer = { id, resolve }
    })
  }

  const handleError = (error: BlogRequestError) => {
    if (error.response) {
      store.setState({ error: `Error ${error.response.status}: ${error.response.statusText}` })
    } else if (error.request) {
      store.setState({ error: 'Server tidak merespon. Coba lagi nanti.' })
    } else {
      store.setState({ error: 'Terjadi kesalahan: ' + error.message })
    }
  }

  const fetchCategory = async (): Promise<void> => {
    try {
      const response = await axios.get<BlogResponse<BlogCategory[]>>(
        `${BASE_URL}/api/v1/app/blogs/categories`,
        headerApi,
      )
      if (response.data?.data) {
        store.setState({
          categories: [{ id: 0, name: 'All Articles' }, ...response.data.data],
        })
      }
    } catch (error) {
      console.error('Gagal fetch category:', error)
    }
  }

  const getAllBlogs = async (params: BlogQuery = {}): Promise<void> => {
    startLoading()
    store.setState({ error: null })
    try {
      const response = await axios.get<BlogListResponse>(`${BASE_URL}/api/v1/app/blogs`, {
        headers: headerApi.headers,
        params: {
          limit: 12,
          ...params,
        },
      })

      const data = response.data
      let result: BlogPost[] = []
      let meta: BlogPagination = {}

      if (Array.isArray(data?.data)) {
        result = data.data
        meta = data.pagination || {}
      } else if (Array.isArray(data?.data?.data)) {
        result = data.data.data
        meta = {
          current_page: data.data.current_page,
          last_page: data.data.last_page,
          total: data.data.total,
          per_page: data.data.per_page,
        }
      }

      store.setState({ blogs: result, pagination: meta })
    } catch (error) {
      handleError(error as BlogRequestError)
      store.setState({ blogs: [], pagination: {} })
    } finally {
      await stopLoading()
    }
  }

  const likeBlogCheck = async (blogId: BlogId): Promise<LikeCheckResponse | null> => {
    try {
      const response = await axios.get<LikeCheckResponse>(
        `${BASE_URL}/api/v1/app/blogs/${blogId}/like`,
        getHeaderApiToken(),
      )
      return response?.data
    } catch (error) {
      if (endSessionIfUnauthorized(error)) return { sessionExpired: true }
      return null
    }
  }

  const likeBlog = async (blogId: BlogId): Promise<LikeResponse | null> => {
    try {
      const response = await axios.post<unknown>(`${BASE_URL}/api/v1/app/blogs/${blogId}/like`, {}, getHeaderApiToken())
      return response
    } catch (error) {
      if (endSessionIfUnauthorized(error)) return { sessionExpired: true }
      return null
    }
  }

  const unlikeBlog = async (blogId: BlogId): Promise<LikeResponse | null> => {
    try {
      const response = await axios.delete<unknown>(`${BASE_URL}/api/v1/app/blogs/${blogId}/like`, getHeaderApiToken())
      return response
    } catch (error) {
      if (endSessionIfUnauthorized(error)) return { sessionExpired: true }
      console.error('Error saat unlike:', error)
      return null
    }
  }

  const getBlogBySlug = async (slug: string | undefined): Promise<void> => {
    startLoading()
    store.setState({ blogDetailError: null, error: null })

    try {
      const response = await axios.get<BlogResponse<BlogDetail>>(`${BASE_URL}/api/v1/app/blogs/${slug}`, headerApi)
      store.setState({ blogDetail: response.data?.data || null })
    } catch (error) {
      const requestError = error as BlogRequestError
      if (requestError.response) {
        handleError(requestError)
        store.setState({
          blogDetailError: requestError.response.data?.message || 'Terjadi kesalahan saat memuat blog detail',
        })
      } else {
        console.error('Runtime Error:', error)
        store.setState({ blogDetailError: 'Kesalahan internal aplikasi. Cek console.' })
      }
      store.setState({ blogDetail: null })
    } finally {
      await stopLoading()
    }
  }

  const getNewestBlog = async (): Promise<void> => {
    startLoading()
    store.setState({ newestError: null, error: null })

    try {
      const response = await axios.get<BlogResponse<BlogPost>>(`${BASE_URL}/api/v1/app/blogs/newest`, headerApi)
      const { status, data, message } = response.data || {}

      if (status !== 200 || !data) {
        store.setState({ newestError: message, newestBlog: null })
        return
      }

      store.setState({ newestBlog: data })
    } catch (error) {
      const requestError = error as BlogRequestError
      if (requestError.response) {
        handleError(requestError)
        store.setState({
          newestError: requestError.response.data?.message || 'Terjadi kesalahan saat memuat blog terbaru',
        })
      } else {
        console.error('Runtime Error:', error)
        store.setState({ newestError: 'Kesalahan internal aplikasi. Cek console.' })
      }
      store.setState({ newestBlog: null })
    } finally {
      await stopLoading()
    }
  }

  const getPopularBlog = async (): Promise<void> => {
    startLoading()
    store.setState({ popularError: null, error: null })
    try {
      const response = await axios.get<BlogResponse<BlogPost[]>>(`${BASE_URL}/api/v1/app/blogs/popular`, headerApi)
      const { status, data, message } = response.data || {}

      if (status !== 200) {
        store.setState({ popularError: message || 'Terjadi kesalahan pada popular blog', popularBlog: null })
        return
      }

      if (!data || data.length === 0) {
        store.setState({ popularError: 'Blog popular belum ada', popularBlog: [] })
        return
      }

      store.setState({ popularError: null, popularBlog: data })
    } catch (error) {
      const requestError = error as BlogRequestError
      if (requestError.response) {
        handleError(requestError)
        store.setState({
          popularError: requestError.response.data?.message || 'Terjadi kesalahan saat memuat popular blog',
        })
      } else {
        console.error('Runtime Error:', error)
        store.setState({ popularError: 'Kesalahan internal aplikasi. Cek console.' })
      }
      store.setState({ popularBlog: null })
    } finally {
      await stopLoading()
    }
  }

  const postComment = async (
    payload: { content: string },
    blogId: BlogId | undefined,
  ): Promise<CommentResponse | null> => {
    store.setState({ loading: true, error: null })

    try {
      const response = await axios.post<CommentResponse>(
        `${BASE_URL}/api/v1/app/blogs/${blogId}/comments`,
        payload,
        getHeaderApiToken(),
      )
      return response.data
    } catch (error) {
      if (endSessionIfUnauthorized(error)) return { sessionExpired: true }
      console.error('Gagal posting komentar:', error)
      return null
    } finally {
      await stopLoading()
    }
  }

  const setBlogDetail = (update: SetStateAction<BlogDetail | null>): void => {
    store.setState({ blogDetail: typeof update === 'function' ? update(store.getState().blogDetail) : update })
  }

  return {
    store,
    manageLoadingTimer,
    actions: {
      fetchCategory,
      likeBlogCheck,
      likeBlog,
      unlikeBlog,
      getAllBlogs,
      getBlogBySlug,
      getNewestBlog,
      getPopularBlog,
      postComment,
      setBlogDetail,
    },
  }
}

export function useBlogsApi() {
  const [{ store, manageLoadingTimer, actions }] = useState(createBlogsApi)
  const state = useStoreValue(store, (currentState) => currentState)

  useEffect(manageLoadingTimer, [manageLoadingTimer])

  return { ...state, ...actions }
}

export { useBlogsApi as blogsApi }
