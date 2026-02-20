import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { KnowledgePointClassificationsModel } from '../models/KnowledgePointClassificationsModel'

type Params = Parameters<typeof api.getKnowledgePointClassifications>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS,
  Params,
  Awaited<ReturnType<typeof api.getKnowledgePointClassifications>>,
  {
    pages: KnowledgePointClassificationsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getKnowledgePointClassifications>>,
  number
>

export function useInfiniteKnowledgePointClassifications(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getKnowledgePointClassifications(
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
        pages: data.pages.map((page) => new KnowledgePointClassificationsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
