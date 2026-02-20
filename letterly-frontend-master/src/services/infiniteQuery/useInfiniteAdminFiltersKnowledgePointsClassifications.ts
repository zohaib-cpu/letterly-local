import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { AdminFiltersKnowledgePointsClassificationsModel } from '@/services/models/AdminFiltersKnowledgePointsClassificationsModel'

type Params = Parameters<typeof api.getAdminFiltersKnowledgePointClassifications>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.ADMIN_FILTERS_KNOWLEDGE_POINTS_CLASSIFICATIONS,
  Params,
  Awaited<ReturnType<typeof api.getAdminFiltersKnowledgePointClassifications>>,
  {
    pages: AdminFiltersKnowledgePointsClassificationsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAdminFiltersKnowledgePointClassifications>>,
  number
>

export function useInfiniteAdminFiltersKnowledgePointsClassifications(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.ADMIN_FILTERS_KNOWLEDGE_POINTS_CLASSIFICATIONS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAdminFiltersKnowledgePointClassifications(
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
        pages: data.pages.map((page) => new AdminFiltersKnowledgePointsClassificationsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
