import classNames from 'classnames'
import { useSearchParams } from 'react-router-dom'
import { Pagination as IPagination } from '../../gql/types'
import { Icon, IconType } from '../Icon'

interface IDefaultProps {
  className: string
  isHideNumberOfResults: boolean
}

interface IProps extends Partial<IDefaultProps> {
pagination: IPagination
}

const defaultProps: IDefaultProps = {
  className: '',
  isHideNumberOfResults: false,
}

const ParamsPagination = ({
  pagination,
  className,
  isHideNumberOfResults,
}: IProps) => {
  const [searchParams, setSearchParams] = useSearchParams()

  if (!pagination || pagination?.numberOfHits === 0) {
    return null
  }

  const setPage = (page: number) => {
    searchParams.set('page', page.toString())
    setSearchParams(searchParams)
  }

  return (
    <div
      className={classNames(
        'flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6',
        className,
      )}
    >
      <div className='flex flex-1 items-center justify-between'>
        <div>
          <p className='text-sm text-gray-700'>
            {!isHideNumberOfResults && (
              <>
                Showing{' '}
                <span className='font-medium'>
                  {pagination.pageNumber * pagination.hitsPerPage + 1}
                </span>{' '}
                to{' '}
                <span className='font-medium'>
                  {Math.min(
                    (pagination.pageNumber + 1) * pagination.hitsPerPage,
                    pagination.numberOfHits,
                  )}
                </span>{' '}
                of{' '}
                <span className='font-medium'>{pagination.numberOfHits}</span>{' '}
                results
              </>
            )}

            {isHideNumberOfResults && (
              <>
                Showing{' '}
                <span className='font-medium'>
                  {pagination.pageNumber * pagination.hitsPerPage + 1}
                </span>{' '}
                to{' '}
                <span className='font-medium'>
                  {Math.min(
                    (pagination.pageNumber + 1) * pagination.hitsPerPage,
                    pagination.numberOfHits,
                  )}
                </span>{' '}
                results out of{' '}
                <span className='font-medium'>
                  {pagination.numberOfHits >= 50
                    ? 'more than 50'
                    : pagination.numberOfHits}
                </span>
              </>
            )}
          </p>
        </div>
        <div>
          <nav
            className='isolate inline-flex rounded-md shadow-sm space-x-2'
            aria-label='ParamsPagination'
          >
            {pagination.pageNumber - 1 >= 0 && (
              <button
                onClick={() => setPage(pagination.pageNumber - 1)}
                className='relative inline-flex items-center rounded-md border border-gray-300 bg-white px-2 pr-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 focus:z-20'
              >
                <Icon
                  type={IconType.chevronLeft}
                  className='h-5 w-5 hover:text-slate-700'
                  aria-hidden='true'
                />
                <span>Previous</span>
              </button>
            )}
            {pagination.pageNumber + 1 < pagination.numberOfPages && (
              <button
                onClick={() => setPage(pagination.pageNumber + 1)}
                className='relative inline-flex items-center rounded-md border border-gray-300 bg-white px-2 pl-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 focus:z-20'
              >
                <span>Next</span>
                <Icon
                  type={IconType.chevronRight}
                  className='h-5 w-5 hover:text-slate-700'
                  aria-hidden='true'
                />
              </button>
            )}
          </nav>
        </div>
      </div>
    </div>
  )
}

ParamsPagination.defaultProps = defaultProps

export { ParamsPagination }
