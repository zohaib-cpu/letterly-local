import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.getAdminFiltersClassesWithProgramCourse>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.ADMIN_FILTERS_CLASSES_WITH_PROGRAM_COURSE,
  Params,
  Awaited<ReturnType<typeof api.getAdminFiltersClassesWithProgramCourse>>,
  {
    pages: any[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAdminFiltersClassesWithProgramCourse>>,
  number
>

export function useInfiniteAdminFiltersClassesWithProgramCourse(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.ADMIN_FILTERS_CLASSES_WITH_PROGRAM_COURSE, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAdminFiltersClassesWithProgramCourse(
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
        pages: data.pages,
        pageParams: data.pageParams
      }
    }
  })
}
