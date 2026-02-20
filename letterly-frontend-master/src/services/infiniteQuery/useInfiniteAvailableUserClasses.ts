import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { AvailableUserClassesModel } from '../models/AvailableUserClassesModel'

type Params = Parameters<typeof api.getAvailableUserClasses>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.AVAILABLE_USER_CLASSES,
  Params,
  Awaited<ReturnType<typeof api.getAvailableUserClasses>>,
  {
    pages: AvailableUserClassesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAvailableUserClasses>>,
  number
>

export function useInfiniteAvailableUserClasses(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [id, organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.AVAILABLE_USER_CLASSES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAvailableUserClasses(
        id,
        organization,
        { ...query, page: page ?? 1 },
        {
          ...params,
          signal: context.signal
        }
      )
    },
    getNextPageParam: (lastPage) => {
      // @ts-expect-error - api?
      if (!lastPage?.data.meta) return undefined
      // @ts-expect-error - api?
      const { page, hasNextPage } = lastPage.data.meta
      return hasNextPage ? page + 1 : undefined
    },
    initialPageParam: 1,
    ...options,
    select: (data) => {
      return {
        pages: data.pages.map((page) => new AvailableUserClassesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
