import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { StudentFiltersLessonsModel } from '@/services/models/StudentFiltersLessons'

type Params = Parameters<typeof api.getStudentFiltersLessons>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.STUDENT_FILTERS_LESSONS,
  Params,
  Awaited<ReturnType<typeof api.getStudentFiltersLessons>>,
  {
    pages: StudentFiltersLessonsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getStudentFiltersLessons>>,
  number
>

export function useInfiniteStudentFiltersLessons(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.STUDENT_FILTERS_LESSONS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getStudentFiltersLessons(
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
        pages: data.pages.map((page) => new StudentFiltersLessonsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
