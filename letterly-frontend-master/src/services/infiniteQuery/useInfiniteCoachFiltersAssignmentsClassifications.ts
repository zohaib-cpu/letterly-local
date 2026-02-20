import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { CoachFiltersAssignmentsClassificationsModel } from '@/services/models/CoachFiltersAssignmentsClassificationsModel'

type Params = Parameters<typeof api.getCoachFiltersAssignmentClassifications>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.COACH_FILTERS_ASSIGNMENTS_CLASSIFICATIONS,
  Params,
  Awaited<ReturnType<typeof api.getCoachFiltersAssignmentClassifications>>,
  {
    pages: CoachFiltersAssignmentsClassificationsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getCoachFiltersAssignmentClassifications>>,
  number
>

export function useInfiniteCoachFiltersAssignmentClassifications(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.COACH_FILTERS_ASSIGNMENTS_CLASSIFICATIONS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getCoachFiltersAssignmentClassifications(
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
        pages: data.pages.map((page) => new CoachFiltersAssignmentsClassificationsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
