import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { KnowledgePointsGlobalModel } from '../models/KnowledgePointsGlobalModel'

type Params = Parameters<typeof api.getKnowledgePointsGlobal>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.KNOWLEDGE_POINTS_GLOBAL,
  Params,
  Awaited<ReturnType<typeof api.getKnowledgePointsGlobal>>,
  {
    pages: KnowledgePointsGlobalModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getKnowledgePointsGlobal>>,
  number
>

export function useInfiniteKnowledgePointsGlobal(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.KNOWLEDGE_POINTS_GLOBAL, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getKnowledgePointsGlobal(
        organization,
        { ...query, page: page ?? 1 },
        {
          ...params,
          signal: context.signal
        }
      )
    },
    getNextPageParam: (lastPage) => {
      // @ts-expect-error - api type
      if (!lastPage?.data.meta) return undefined
      // @ts-expect-error - api type
      const { page, hasNextPage } = lastPage.data.meta
      return hasNextPage ? page + 1 : undefined
    },
    initialPageParam: 1,
    ...options,
    select: (data) => {
      return {
        pages: data.pages.map((page) => new KnowledgePointsGlobalModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
