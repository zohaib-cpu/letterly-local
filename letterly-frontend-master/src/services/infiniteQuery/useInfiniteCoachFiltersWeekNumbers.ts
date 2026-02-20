import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { CoachFiltersWeekNumbersModel } from '@/services/models/CoachFiltersWeekNumbersModel'

type Params = Parameters<typeof api.getCoachFiltersWeekNumbers>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.COACH_FILTERS_WEEK_NUMBERS,
  Params,
  Awaited<ReturnType<typeof api.getCoachFiltersWeekNumbers>>,
  {
    pages: CoachFiltersWeekNumbersModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getCoachFiltersWeekNumbers>>,
  number
>

export function useInfiniteCoachFiltersWeekNumbers(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.COACH_FILTERS_WEEK_NUMBERS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getCoachFiltersWeekNumbers(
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
        pages: data.pages.map((page) => new CoachFiltersWeekNumbersModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
