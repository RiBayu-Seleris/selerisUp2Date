import type { BlogPagination as BlogPaginationData } from '@/consumeAPI/blogsApi'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

interface BlogPaginationProps {
  pagination: BlogPaginationData
  onChangePage: (page: number) => void
}

export default function BlogPagination({ pagination, onChangePage }: BlogPaginationProps) {
  const { t } = useI18n()
  const lastPage = pagination?.last_page ?? 0
  if (lastPage < 1) return null
  const currentPage = Number(pagination.current_page)
  const pages = Array.from({ length: lastPage }, (_, index) => index + 1)

  return (
    <div className="pagination flex gap-2 justify-end px-8 xl:px-0 mb-20 mt-10">
      <button
        aria-label="Pagination Previous"
        className="px-3 py-1 rounded bg-gray-300 text-gray-700 hover:bg-gray-400 transition disabled:opacity-50"
        disabled={pagination.current_page === 1}
        onClick={() => onChangePage(currentPage - 1)}
      >
        {t('misc.prev')}
      </button>
      {pages.map((page) => (
        <button
          key={page}
          aria-label="Pagination Number"
          className={classNames('px-3 py-1 rounded transition', {
            'bg-blue-600 text-white': page === pagination.current_page,
            'bg-gray-200 hover:bg-gray-300': page !== pagination.current_page,
          })}
          onClick={() => onChangePage(page)}
        >
          {page}
        </button>
      ))}
      <button
        aria-label="Pagination Next"
        className="px-3 py-1 rounded bg-gray-300 text-gray-700 hover:bg-gray-400 transition disabled:opacity-50"
        disabled={pagination.current_page === pagination.last_page}
        onClick={() => onChangePage(currentPage + 1)}
      >
        {t('misc.next')}
      </button>
    </div>
  )
}
