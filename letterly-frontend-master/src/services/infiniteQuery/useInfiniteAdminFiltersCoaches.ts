import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { AdminFiltersCoachesModel } from '../models/AdminFiltersCoachesModel'

export type AdminFiltersCoachesParams = Parameters<typeof api.getAdminFiltersCoaches>
export type AdminFiltersCoachesQueryParams = NonNullable<AdminFiltersCoachesParams[1]>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.ADMIN_FILTERS_COACHES,
  AdminFiltersCoachesParams,
  Awaited<ReturnType<typeof api.getAdminFiltersCoaches>>,
  {
    pages: AdminFiltersCoachesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAdminFiltersLessons>>,
  number
>

export function useInfiniteAdminFiltersCoaches(
  queryParams: AdminFiltersCoachesParams,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.ADMIN_FILTERS_COACHES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAdminFiltersCoaches(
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
        pages: data.pages.map((page) => new AdminFiltersCoachesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
