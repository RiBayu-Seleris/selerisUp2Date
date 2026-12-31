import BlogEmptyMessage from './BlogList/BlogEmptyMessage'
import BlogFilters from './BlogList/BlogFilters'
import BlogLoadError from './BlogList/BlogLoadError'
import BlogLoadingVideo from './BlogList/BlogLoadingVideo'
import BlogResults from './BlogList/BlogResults'
import LatestBlogs from './BlogList/LatestBlogs'
import { useBlogList } from './BlogList/useBlogList'

export default function BlogList() {
  const { api, view, finalBlogs, filters, populer, share, filterControls, changePage, reload } = useBlogList()

  const renderView = () => {
    switch (view) {
      case 'typing':
        return (
          <div className="w-full h-auto lg:px-0 pt-4 flex justify-center">
            <BlogLoadingVideo />
          </div>
        )
      case 'error':
        return <BlogLoadError onRetry={reload} />
      case 'searchResults':
      case 'categoryResults':
        return (
          <BlogResults
            variant={view === 'searchResults' ? 'search' : 'category'}
            blogs={finalBlogs}
            pagination={api.pagination}
            share={share}
            onChangePage={changePage}
          />
        )
      case 'noResults':
      case 'noArticles':
        return <BlogEmptyMessage variant={view} filters={filters} />
      case 'latest':
        return <LatestBlogs api={api} blogs={finalBlogs} populer={populer} share={share} onChangePage={changePage} />
    }
  }

  return (
    <>
      <BlogFilters controls={filterControls} />
      {renderView()}
    </>
  )
}
