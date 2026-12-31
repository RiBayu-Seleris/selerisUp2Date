import type { RefObject } from 'react'
import type { BlogComment } from '@/consumeAPI/blogsApi'
import { useI18n } from '@/i18n'
import { useUtilsStore } from '@/stores/utils'

interface BlogCommentsProps {
  comments: BlogComment[] | null | undefined
  commentText: string
  isFocused: boolean
  textareaRef: RefObject<HTMLTextAreaElement | null>
  onCommentTextChange: (value: string) => void
  onFocus: () => void
  onCancel: () => void
  onSubmit: () => void
}

export default function BlogComments({
  comments,
  commentText,
  isFocused,
  textareaRef,
  onCommentTextChange,
  onFocus,
  onCancel,
  onSubmit,
}: BlogCommentsProps) {
  const { t } = useI18n()
  const utils = useUtilsStore()

  return (
    <section data-aos="fade-up" className="w-full lg:w-[70%] h-auto pt-10 flex flex-col lg:pr-10">
      <div className="w-full h-auto flex flex-col">
        <div className="w-full">
          <p className="text-[#374151] font-[500]">
            {t('blog.comments', {
              count: comments?.length || 0,
            })}
          </p>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit()
          }}
        >
          <div className="w-full mt-4 rounded-[8px]">
            <textarea
              ref={textareaRef}
              value={commentText}
              onChange={(event) => onCommentTextChange(event.target.value)}
              rows={2}
              className="w-full pl-4 py-2 bg-[#EBEBEB] rounded-[8px] focus:outline-none cursor-pointer"
              placeholder={t('blog.commentPlaceholder')}
              aria-label="Write a comment"
              onFocus={onFocus}
              required
            />
          </div>
          {isFocused ? (
            <div className="w-full h-auto flex flex-row justify-end space-x-3 mt-2 transition-all duration-500">
              <button
                aria-label="Close Comment"
                onClick={onCancel}
                className="w-auto h-auto bg-slate-300 text-[#FAFAFA] px-8 py-2 rounded-md"
              >
                <p>{t('blog.cancel')}</p>
              </button>
              <button
                aria-label="Send Comment"
                type="submit"
                className="w-auto h-auto bg-green-500 text-[#FAFAFA] px-8 py-2 rounded-md"
              >
                <p>{t('blog.send')}</p>
              </button>
            </div>
          ) : null}
        </form>
      </div>
      <div className="w-full h-auto flex flex-col mt-14 space-y-6">
        {comments?.map((comment, index) => (
          <div key={index} className="w-full h-auto flex flex-col gap-y-0 mb-6">
            <div className="w-full h-auto flex flex-col">
              <div className="w-full h-auto">
                <p className="text-[16px] md:text-[18px] lg:text-[20px] font-[500] text-[#323232] dark:text-[#FAFAFA]">
                  {comment.user}
                </p>
              </div>
              <div className="w-full h-auto mt-4 mb-2">
                <p className="text-[14px] md:text-[16px] lg:text-[18px] font-[400] text-[#7A808D]">{comment.content}</p>
              </div>
            </div>
            <div className="w-full h-auto">
              <p className="text-[14px] md:text-[16px] lg:text-[18px] font-[400] text-[#2AB857]">
                {utils.fromISODate(comment.created_at)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
