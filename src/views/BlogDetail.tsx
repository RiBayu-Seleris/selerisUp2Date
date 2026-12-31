import { useParams } from 'react-router'
import loadingAnimation from '@/assets/images/loading.webm'
import CommentIcon from '@/components/icons/Comment'
import EyeIcon from '@/components/icons/Eye'
import LikeIcon from '@/components/icons/Like'
import ToC from '@/components/Blog/ToC'
import RouterLink from '@/components/RouterLink'
import { useI18n } from '@/i18n'
import { useUtilsStore } from '@/stores/utils'
import { classNames } from '@/utils/classNames'
import BlogAccountMenu from './BlogDetail/BlogAccountMenu'
import BlogComments from './BlogDetail/BlogComments'
import BlogShareMenu from './BlogDetail/BlogShareMenu'
import LoginModal from './BlogDetail/LoginModal'
import PopularBlogList from './BlogDetail/PopularBlogList'
import RegisterModal from './BlogDetail/RegisterModal'
import { useAuthModals } from './BlogDetail/useAuthModals'
import { useBlogDetail } from './BlogDetail/useBlogDetail'

export default function BlogDetail() {
  const { t } = useI18n()
  const { slug } = useParams()
  const utils = useUtilsStore()
  const {
    showLoginForm,
    showRegisterForm,
    openLoginForm,
    openRegisterForm,
    closeLoginForm,
    closeRegisterForm,
    showSessionExpired,
  } = useAuthModals()
  const {
    blogDetail,
    popularBlog,
    error,
    loading,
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
    closeComment,
    handleSubmitComment,
    copyLink,
    toggleShare,
  } = useBlogDetail(slug, { openLoginForm, showSessionExpired })

  return (
    <>
      {loading ? (
        <div className="flex w-full justify-center items-center py-40">
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            onContextMenu={(event) => {
              event.preventDefault()
            }}
            className="w-[250px] md:w-[300px] h-auto object-contain"
          >
            <source src={loadingAnimation} type="video/webm" />
          </video>
        </div>
      ) : null}
      {!loading && error ? <div>{error}</div> : null}
      {!loading && !error && blogDetail ? (
        <div className="w-full h-auto px-8 md:px-12 xl:px-16 pt-32 dark:bg-[#17181A]">
          <section className="w-full h-auto flex flex-col-reverse lg:flex-row justify-between">
            <div className="w-full h-auto flex items-center">
              <p className="text-[14px] lg:text-[18px] text-[#535862] font-[400]">
                <RouterLink to="/" className="hover:underline">
                  <span>{t('blog.home')}</span>
                </RouterLink>
                <span className="px-2">{'>'}</span>
                <RouterLink to="/blogs" className="hover:underline">
                  <span>{t('blog.heroTitle')}</span>
                </RouterLink>
                <span className="px-2">{'>'}</span>
                <span className="text-[#195279] dark:text-[#FAFAFA]">{blogDetail.title}</span>
              </p>
            </div>
            {loginStatus === true ? <BlogAccountMenu /> : null}
          </section>
          <section data-aos="fade-up" className="w-full h-auto flex flex-col mt-10">
            <div className="w-full h-auto dark:bg-[17181A]">
              <img src={blogDetail.cover} alt="" className="w-full h-full object-fill rounded-lg sm:rounded-3xl" />
            </div>
            <div className="w-full h-auto flex flex-col-reverse lg:flex-row mt-10 gap-x-5">
              <div className="w-full lg:w-[70%] h-auto flex flex-col -space-y-0 lg:pr-10">
                <div className="w-full h-auto flex flex-col gap-y-5">
                  <div className="w-full h-auto flex flex-col gap-y-4">
                    <div className="w-full h-auto">
                      <p className="text-[#18AB53] font-[500]">
                        {t('blog.published', {
                          date: utils.fromISODate(blogDetail.created_at),
                        })}
                      </p>
                    </div>
                    <div className="w-full h-auto">
                      <h1 className="text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] text-[#195279] font-[500] leading-snug dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                        {blogDetail.title}
                      </h1>
                    </div>
                    <div className="w-full h-auto">
                      <p className="text-[14px] text-[#535862] font-[400] leading-normal">
                        {' '}
                        Author:{' '}
                        <span className="text-[#535862] font-[600] dark:text-[#B3B3B3]">{blogDetail.author_name}</span>
                      </p>
                    </div>
                  </div>
                  <div className="w-full h-auto flex justify-start items-center">
                    <p className="text-[14px] lg:text-[14px] text-[#6941C6] bg-[#7B61FF]/10 dark:bg-[#340777] px-4 py-1 rounded-full">
                      {blogDetail.category_name}
                    </p>
                  </div>
                  <article
                    id="content"
                    className="w-full h-auto flex flex-col leading-loose text-[#535862] dark:text-[#DADADA] font-[500] space-y-6 lg:space-y-8 mt-5 text-[12px] sm:text-[14px] md:text-[16px]"
                  >
                    <p className="break-words">{blogDetail.synopsis}</p>
                    <div
                      className="prose max-w-none text-[#535862] dark:prose-invert prose-p:mt-2 prose-p:mb-0 prose-ul:my-0 prose-ol:my-0 prose-headings:mt-10 prose-headings:mb-3 break-words text-[12px] sm:text-[14px] md:text-[16px] font-[400] dark:[&_*]:!text-[#DADADA] prose-p:leading-loose"
                      dangerouslySetInnerHTML={{ __html: safeContent }}
                    />
                  </article>
                </div>
                <div className="relative w-full h-auto flex flex-row justify-between px-8 lg:px-0 pt-10">
                  <div className="w-auto flex flex-row gap-x-4 justify-start">
                    <div className="flex flex-row justify-between space-x-0.5">
                      <button
                        aria-label="Like Button"
                        type="submit"
                        onClick={handleLike}
                        className={classNames('w-full h-auto flex items-center transition-transform duration-150', [
                          isLiked ? 'text-blue-800 scale-110' : 'text-[#6E6E6E] dark:text-[#637381]',
                        ])}
                      >
                        <LikeIcon className="w-auto h-6 sm:h-8 md:h-7 lg:h-full p-0.5" />
                      </button>
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-[14px] sm:text-[18px] lg:text-[18px] text-[#6E6E6E] dark:text-[#637381]">
                          {utils.shortNumber(blogDetail.likes)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-row justify-between space-x-0.5">
                      <div className="w-full h-auto text-[#6E6E6E] dark:text-[#637381] flex items-center">
                        <EyeIcon className="w-auto h-6 sm:w-auto sm:h-8 md:w-auto md:h-7 lg:w-8 lg:h-full p-0.5" />
                      </div>
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-[14px] sm:text-[18px] lg:text-[18px] text-[#6E6E6E] dark:text-[#637381]">
                          {utils.shortNumber(blogDetail.views)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-row justify-between space-x-0.5">
                      <div className="w-full h-auto text-[#6E6E6E] dark:text-[#637381] flex items-center">
                        <CommentIcon className="w-auto h-6 sm:w-auto sm:h-8 md:w-auto md:h-7 lg:w-8 lg:h-full p-0.5" />
                      </div>
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-[14px] sm:text-[18px] lg:text-[18px] text-[#6E6E6E] dark:text-[#637381]">
                          {blogDetail.comments_data?.length || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                  <BlogShareMenu
                    isOpen={activeShareId === blogDetail.id}
                    onToggle={() => toggleShare(blogDetail.id)}
                    onCopyLink={() => copyLink(blogDetail.slug)}
                  />
                </div>
              </div>
              <div className="w-full lg:w-[30%] mb-10 lg:mb-0">
                <div className="relative w-full h-full">
                  <div className="sticky top-[17%] flex flex-col gap-y-5">
                    <ToC />
                    <PopularBlogList popularBlog={popularBlog ?? []} />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <BlogComments
            comments={blogDetail.comments_data}
            commentText={commentText}
            isFocused={isFocusedComment}
            textareaRef={commentTextAreaRef}
            onCommentTextChange={setCommentText}
            onFocus={handleCommentFocus}
            onCancel={closeComment}
            onSubmit={handleSubmitComment}
          />
        </div>
      ) : null}
      {!loading && !error && !blogDetail ? <div className="py-40 text-center">{t('blog.notFound')}</div> : null}
      <LoginModal open={showLoginForm} onClose={closeLoginForm} onOpenRegister={openRegisterForm} />
      <RegisterModal open={showRegisterForm} onClose={closeRegisterForm} onOpenLogin={openLoginForm} />
    </>
  )
}
