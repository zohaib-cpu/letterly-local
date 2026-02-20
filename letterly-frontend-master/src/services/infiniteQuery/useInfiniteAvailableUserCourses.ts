import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { AvailableUserCoursesModel } from '../models/AvailableUserCoursesModel'

type Params = Parameters<typeof api.getAvailableUserCourses>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.AVAILABLE_USER_COURSES,
  Params,
  Awaited<ReturnType<typeof api.getAvailableUserCourses>>,
  {
    pages: AvailableUserCoursesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAvailableUserCourses>>,
  number
>

export function useInfiniteAvailableUserCourses(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [id, organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.AVAILABLE_USER_COURSES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAvailableUserCourses(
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
      if (!lastPage?.data.meta) return undefined
      const { page, hasNextPage } = lastPage.data.meta
      return hasNextPage ? page + 1 : undefined
    },
    initialPageParam: 1,
    ...options,
    select: (data) => {
      return {
        pages: data.pages.map((page) => new AvailableUserCoursesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
