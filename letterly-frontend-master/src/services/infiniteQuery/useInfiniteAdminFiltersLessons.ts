import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { AdminFiltersLessonsModel } from '../models/AdminFiltersLessonsModel'

type Params = Parameters<typeof api.getAdminFiltersLessons>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.ADMIN_FILTERS_LESSONS,
  Params,
  Awaited<ReturnType<typeof api.getAdminFiltersLessons>>,
  {
    pages: AdminFiltersLessonsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAdminFiltersLessons>>,
  number
>

export function useInfiniteAdminFiltersLessons(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.ADMIN_FILTERS_LESSONS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAdminFiltersLessons(
        organization,
        { ...query, page: page ?? 1 },
        {
          ...params,
          signal: context.signal
        }
      )
    },
    getNextPageParam: (lastPage) => {
      if (!lastPage?.data.meta) return undefined
      const { page, hasNextPage } = lastPage.data.meta
      return hasNextPage ? page + 1 : undefined
    },
    initialPageParam: 1,
    ...options,
    select: (data) => {
      return {
        pages: data.pages.map((page) => new AdminFiltersLessonsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
