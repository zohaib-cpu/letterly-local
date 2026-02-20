import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { AdminCoachesModel } from '../models/AdminCoachesModel'

type Params = Parameters<typeof api.getAdminCoaches>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.GET_COACHES,
  Params,
  Awaited<ReturnType<typeof api.getAdminCoaches>>,
  {
    pages: AdminCoachesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAdminCoaches>>,
  number
>

export function useInfiniteAdminCoaches(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.GET_COACHES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAdminCoaches(
        organization,
        { ...query, page: page ?? 1 },
        {
          ...params,
          signal: context.signal
        }
      )
    },
    getNextPageParam: (lastPage) => {
      // @ts-expect-error - type api?
      if (!lastPage?.data.meta) return undefined
      // @ts-expect-error - type api?
      const { page, hasNextPage } = lastPage.data.meta
      return hasNextPage ? page + 1 : undefined
    },
    initialPageParam: 1,
    ...options,
    select: (data) => {
      return {
        pages: data.pages.map((page) => new AdminCoachesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
