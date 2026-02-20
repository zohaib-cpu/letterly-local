import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { CoachFiltersStudentsModel } from '@/services/models/CoachFiltersStudentsModel'

type Params = Parameters<typeof api.getCoachFiltersStudents>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.COACH_FILTERS_STUDENTS,
  Params,
  Awaited<ReturnType<typeof api.getCoachFiltersStudents>>,
  {
    pages: CoachFiltersStudentsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getCoachFiltersStudents>>,
  number
>

export function useInfiniteCoachFiltersStudents(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.COACH_FILTERS_STUDENTS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getCoachFiltersStudents(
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
        pages: data.pages.map((page) => new CoachFiltersStudentsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
