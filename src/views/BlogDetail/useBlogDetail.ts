import { useEffect, useMemo, useRef, useState } from 'react'
import Swal from 'sweetalert2'
import { useToken } from '@/consumeAPI/authApi'
import { useBlogsApi } from '@/consumeAPI/blogsApi'
import type { BlogDetail } from '@/consumeAPI/blogsApi'
import { useI18n } from '@/i18n'
import { sanitizeBlogContent } from './sanitizeBlogContent'

type BlogId = BlogDetail['id']

const LIKE_SUCCESS_STATUSES = [200, 201, 409]
const UNLIKE_SUCCESS_STATUS = 200
const TOAST_TIMER_MS = 2000

interface BlogDetailActions {
  openLoginForm: () => void
  showSessionExpired: () => void
}

export function useBlogDetail(slug: string | undefined, { openLoginForm, showSessionExpired }: BlogDetailActions) {
  const { t } = useI18n()
  const loginStatus = !!useToken()
  const blogs = useBlogsApi()
  const { blogDetail, getBlogBySlug, getPopularBlog, likeBlogCheck, likeBlog, unlikeBlog, postComment, setBlogDetail } =
    blogs
  const [isLiked, setIsLiked] = useState(false)
  const [isFocusedComment, setIsFocusedComment] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [activeShareId, setActiveShareId] = useState<BlogId | null>(null)
  const [shownSlug, setShownSlug] = useState(slug)
  const commentTextAreaRef = useRef<HTMLTextAreaElement>(null)
  const hasLoadedRef = useRef(false)
  const loadedSlugRef = useRef(slug)
  const blogId = blogDetail?.id

  if (shownSlug !== slug) {
    setShownSlug(slug)
    if (slug) {
      setCommentText('')
      setIsFocusedComment(false)
      setActiveShareId(null)
      setIsLiked(false)
    }
  }

  const safeContent = useMemo(() => sanitizeBlogContent(blogDetail?.content), [blogDetail?.content])

  useEffect(() => {
    if (!hasLoadedRef.current) {
      hasLoadedRef.current = true
      loadedSlugRef.current = slug
      getBlogBySlug(slug).then(() => getPopularBlog())
      return
    }
    if (!slug || loadedSlugRef.current === slug) return
    loadedSlugRef.current = slug
    getBlogBySlug(slug)
  }, [slug, getBlogBySlug, getPopularBlog])

  useEffect(() => {
    let isCurrent = true
    const likedRequest = blogId && loginStatus ? likeBlogCheck(blogId).then((check) => !!check?.liked) : null
    Promise.resolve(likedRequest ?? false).then((liked) => {
      if (isCurrent) setIsLiked(liked)
    })
    return () => {
      isCurrent = false
    }
  }, [blogId, loginStatus, likeBlogCheck])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const wrappers = document.querySelectorAll('.share-wrapper')
      const clickedInside = Array.from(wrappers).some((wrapper) => wrapper.contains(event.target as Node))
      if (!clickedInside) setActiveShareId(null)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const changeLikes = (delta: number) => {
    setBlogDetail((current) => (current ? { ...current, likes: current.likes + delta } : current))
  }

  const likeCurrentBlog = async (id: BlogId) => {
    setIsLiked(true)
    const res = await likeBlog(id)
    if (res?.status !== undefined && LIKE_SUCCESS_STATUSES.includes(res.status)) {
      changeLikes(1)
    } else if (res?.sessionExpired) {
      setIsLiked(false)
      showSessionExpired()
    } else {
      setIsLiked(false)
      console.warn('Gagal like:', res?.status)
    }
  }

  const unlikeCurrentBlog = async (id: BlogId) => {
    setIsLiked(false)
    const res = await unlikeBlog(id)
    if (res?.status === UNLIKE_SUCCESS_STATUS) {
      changeLikes(-1)
    } else if (res?.sessionExpired) {
      showSessionExpired()
    } else {
      setIsLiked(true)
      console.warn('Gagal unlike:', res?.status)
    }
  }

  const handleLike = async () => {
    if (!blogId) return console.warn('Blog ID tidak ditemukan')
    if (!loginStatus) {
      openLoginForm()
      return
    }
    try {
      const check = await likeBlogCheck(blogId)
      if (check?.sessionExpired) {
        showSessionExpired()
        return
      }
      if (check?.liked) await unlikeCurrentBlog(blogId)
      else await likeCurrentBlog(blogId)
    } catch (error) {
      console.error('Terjadi kesalahan saat like/unlike:', error)
    }
  }

  const handleCommentFocus = () => {
    if (!loginStatus) {
      queueMicrotask(() => commentTextAreaRef.current?.blur())
      openLoginForm()
      return
    }
    setIsFocusedComment(true)
  }

  const handleSubmitComment = async () => {
    if (!loginStatus) {
      openLoginForm()
      return
    }
    const content = commentText.trim()
    if (!content) return

    const data = await postComment({ content }, blogId)
    if (data?.sessionExpired) {
      showSessionExpired()
      return
    }
    if (!data) return
    setCommentText('')
    await getBlogBySlug(slug)
  }

  const copyLink = async (blogSlug: string) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/blog/${blogSlug}`)
      Swal.fire({
        icon: 'success',
        title: t('blog.linkCopied'),
        text: t('blog.linkCopiedText'),
        toast: true,
        position: 'top',
        showConfirmButton: false,
        timer: TOAST_TIMER_MS,
      })
    } catch {
      return
    }
  }

  const toggleShare = (id: BlogId) => {
    setActiveShareId((current) => (current === id ? null : id))
  }

  return {
    ...blogs,
    loginStatus,
    safeContent,
    isLiked,
    isFocusedComment,
    commentText,
    activeShareId,
    commentTextAreaRef,
    setCommentText,
    handleLike,
    handleCommentFocus,
    closeComment: () => setIsFocusedComment(false),
    handleSubmitComment,
    copyLink,
    toggleShare,
  }
}
