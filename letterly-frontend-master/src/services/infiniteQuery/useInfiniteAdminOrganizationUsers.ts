import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { API_USER_TYPE } from '../../data/user-type'
import { AdminOrganizationUsersModel } from '@/services/models/AdminOrganizationUsersModel'

type Params = Parameters<typeof api.getAdminOrganizationUsers>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.ADMIN_ORGANIZATION_USERS,
  Params,
  Awaited<ReturnType<typeof api.getAdminOrganizationUsers>>,
  {
    pages: AdminOrganizationUsersModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getAdminOrganizationUsers>>,
  number
>

export function useInfiniteAdminOrganizationUsers(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.ADMIN_ORGANIZATION_USERS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getAdminOrganizationUsers(
        organization,
        { ...query, page: page ?? 1, userTypeId: API_USER_TYPE.PARENT },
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
        pages: data.pages.map((page) => new AdminOrganizationUsersModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
