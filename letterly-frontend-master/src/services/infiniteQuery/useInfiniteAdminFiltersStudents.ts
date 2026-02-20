import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { AdminFiltersStudentsModel } from '@/services/models/AdminFiltersStudentsModel'

type Params = Parameters<typeof api.getAdminFiltersStudents>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.ADMIN_FILTERS_STUDENTS,
  Params,
  Awaited<ReturnType<typeof api.getAdminFiltersStudents>>,
  {
    pages: AdminFiltersStudentsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAdminFiltersStudents>>,
  number
>

export function useInfiniteAdminFiltersStudents(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.ADMIN_FILTERS_STUDENTS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAdminFiltersStudents(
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
        pages: data.pages.map((page) => new AdminFiltersStudentsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
