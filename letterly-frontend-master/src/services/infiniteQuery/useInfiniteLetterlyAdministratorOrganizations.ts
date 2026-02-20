import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { LetterlyAdministratorOrganizationsModel } from '../models/LetterlyAdministratorOrganizationsModel'

type Params = Parameters<typeof api.getLetterlyAdministratorOrganizations>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS,
  Params,
  Awaited<ReturnType<typeof api.getLetterlyAdministratorOrganizations>>,
  {
    pages: LetterlyAdministratorOrganizationsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getLetterlyAdministratorOrganizations>>,
  number
>

export function useInfiniteLetterlyAdministratorOrganizations(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getLetterlyAdministratorOrganizations(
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
        pages: data.pages.map((page) => new LetterlyAdministratorOrganizationsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
