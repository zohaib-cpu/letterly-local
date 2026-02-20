import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { CoursesModel } from '../models/CoursesModel'

type Params = Parameters<typeof api.getCourses>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.COURSES,
  Params,
  Awaited<ReturnType<typeof api.getCourses>>,
  {
    pages: CoursesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getCourses>>,
  number
>

export function useInfiniteCourses(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.COURSES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getCourses(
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
        pages: data.pages.map((page) => new CoursesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
