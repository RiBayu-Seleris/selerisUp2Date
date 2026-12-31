import ChevronDown from '@/components/icons/ChevronDown'
import SearchIcon from '@/components/icons/Search'
import { useI18n } from '@/i18n'
import { useUtilsStore } from '@/stores/utils'
import { classNames } from '@/utils/classNames'
import { ALL_ARTICLES } from './blogListFilters'
import type { BlogFilterControls } from './useBlogList'

interface BlogFiltersProps {
  controls: BlogFilterControls
}

export default function BlogFilters({ controls }: BlogFiltersProps) {
  const { t } = useI18n()
  const utils = useUtilsStore()
  const {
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
  } = controls

  return (
    <section id="blogTop" className="flex flex-col relative w-full h-auto lg:max-w-2xl mx-auto px-8 md:px-8 lg:px-0">
      <div className="w-full h-auto rounded-[5px] bg-[#D9D9D9] p-[1px] dark:bg-[#565656]">
        <div className="w-full h-14 flex flex-row items-center bg-[#FAFAFA] dark:bg-[#17181A] px-4 md:px-4 rounded-[5px] gap-x-2 md:gap-x-3 lg:gap-x-3 xl:gap-x-2.5">
          <div className="w-[10%] sm:w-[15%] md:w-[5%] h-full flex justify-center items-center text-[#6C6C6C] dark:text-[#ADADAD]">
            <div className="w-8 h-8 flex justify-center items-center">
              <SearchIcon />
            </div>
          </div>
          <div className="w-full h-full">
            <input
              value={filters.searchQuery}
              onChange={(event) => changeSearchQuery(event.target.value)}
              type="text"
              className="bg-transparent outline-none w-full h-full text-[#6C6C6C] dark:text-[#ADADAD]"
              placeholder={t('blog.search')}
            />
          </div>
        </div>
      </div>
      <div className="w-full h-auto grid grid-cols-12 gap-x-2 mt-5">
        <div className="col-span-6 sm:col-span-4 h-full rounded-[5px] bg-[#D9D9D9] p-[1px] dark:bg-[#565656]">
          <div className="category-box relative w-full h-full bg-[#FAFAFA] dark:bg-[#17181A] rounded-[5px]">
            <div
              onClick={toggleCategory}
              className="w-full h-full flex flex-row items-center px-5 py-2 rounded-[5px] justify-between cursor-pointer select-none"
            >
              <p className="text-[#6C6C6C] dark:text-[#ADADAD]">
                {filters.category === ALL_ARTICLES ? t('blog.allArticles') : filters.category}
              </p>
              <ChevronDown className={classNames(isCategoryOpen ? 'rotate-180 transition' : 'transition')} />
            </div>
            {isCategoryOpen ? (
              <div className="absolute left-0 top-12 mt-1 w-full rounded-[5px] shadow bg-white dark:bg-[#565656] z-10 p-[1px]">
                <div className="w-full h-auto rounded-[5px] bg-white dark:bg-[#17181A]">
                  {categories.map((category, index) => (
                    <div
                      key={index}
                      onClick={(event) => {
                        event.stopPropagation()
                        chooseCategory(category)
                      }}
                      className="px-5 py-2 hover:bg-white hover:text-[#17181A] text-[#6C6C6C] dark:text-[#ADADAD] cursor-pointer rounded-[5px]"
                    >
                      {category.name === ALL_ARTICLES ? t('blog.allArticles') : category.name}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <div className="col-span-6 sm:col-span-4 h-full rounded-[5px] bg-[#D9D9D9] p-[1px] dark:bg-[#565656]">
          <div className="posttime-box relative w-full h-full bg-[#FAFAFA] dark:bg-[#17181A] rounded-[5px]">
            <div
              onClick={togglePostTime}
              className="w-full h-full flex flex-row items-center px-5 py-2 rounded-[5px] justify-between cursor-pointer select-none"
            >
              <p className="capitalize text-[#6C6C6C] dark:text-[#ADADAD]">{filters.postTime.name}</p>
              <ChevronDown className={classNames(isPostTimeOpen ? 'rotate-180 transition' : 'transition')} />
            </div>
            {isPostTimeOpen ? (
              <div className="absolute left-0 top-12 mt-1 w-full rounded-[5px] shadow bg-white dark:bg-[#565656] z-10 p-[1px]">
                <div className="w-full h-auto rounded-[5px] bg-white dark:bg-[#17181A]">
                  {postTimeOptions.map((post, index) => (
                    <div
                      key={index}
                      onClick={(event) => {
                        event.stopPropagation()
                        chooseSort(post)
                      }}
                      className="px-5 py-2 hover:bg-white hover:text-[#17181A] text-[#6C6C6C] dark:text-[#ADADAD] cursor-pointer capitalize"
                    >
                      {post.name}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <div className="col-span-12 sm:col-span-4 h-full rounded-[5px] bg-[#D9D9D9] p-[1px] dark:bg-[#565656] mt-3 sm:mt-0">
          <div className="daterange-box relative w-full h-full bg-[#FAFAFA] dark:bg-[#17181A] rounded-[5px]">
            <div
              onClick={toggleDateRange}
              className="w-full h-full flex flex-row items-center px-6 sm:px-3 py-2 rounded-[5px] justify-between cursor-pointer select-none"
            >
              <div className="flex items-center">
                <span
                  className={classNames('flex items-center text-[14px]', [
                    filters.dateRange.start && filters.dateRange.end
                      ? 'text-[12px] text-[#6C6C6C] dark:text-[#ADADAD]'
                      : 'capitalize text-[#6C6C6C] dark:text-[#ADADAD]',
                  ])}
                >
                  {filters.dateRange.start && filters.dateRange.end
                    ? utils.fromISODate(filters.dateRange.start) + ' - ' + utils.fromISODate(filters.dateRange.end)
                    : t('blog.dateRangePlaceholder')}
                </span>
              </div>
              <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-5 h-5 text-gray-500"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
            {showDateRange ? (
              <div className="absolute right-0 top-12 mt-1 w-auto rounded-[5px] shadow bg-white dark:bg-[#565656] z-10 p-[1px]">
                <div className="w-full h-auto rounded-[5px] bg-white dark:bg-[#17181A] p-3">
                  <div className="flex w-auto flex-row items-center gap-x-1">
                    <input
                      type="date"
                      value={filters.dateRange.start}
                      onChange={(event) => changeDateRange({ start: event.target.value })}
                      className="w-full border rounded px-2 py-1 text-[14px] text-[#6C6C6C] dark:text-black"
                    />
                    <span>-</span>
                    <input
                      type="date"
                      value={filters.dateRange.end}
                      onChange={(event) => changeDateRange({ end: event.target.value })}
                      className="w-full border rounded px-2 py-1 text-[14px] text-[#6C6C6C] dark:text-black"
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
