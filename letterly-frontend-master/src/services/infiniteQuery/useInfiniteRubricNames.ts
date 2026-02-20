import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { RubricNamesModel } from '../models/RubricNamesModel'

type Params = Parameters<typeof api.getRubricNames>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.RUBRIC_NAMES,
  Params,
  Awaited<ReturnType<typeof api.getRubricNames>>,
  {
    pages: RubricNamesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getRubricNames>>,
  number
>

export function useInfiniteRubricNames(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.RUBRIC_NAMES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getRubricNames(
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
        pages: data.pages.map((page) => new RubricNamesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
