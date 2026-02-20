import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { LetterlyAdministratorOrganizationsRubricNamesModel } from '../models/LetterlyAdministratorOrganizationsRubricNamesModel'

type Params = Parameters<typeof api.getLetterlyAdministratorOrganizationsRubricNames>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS_RUBRIC_NAMES,
  Params,
  Awaited<ReturnType<typeof api.getLetterlyAdministratorOrganizationsRubricNames>>,
  {
    pages: LetterlyAdministratorOrganizationsRubricNamesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getLetterlyAdministratorOrganizationsRubricNames>>,
  number
>

export function useInfiniteLetterlyAdministratorOrganizationsRubricNames(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [
      QUERY_INFINITE_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS_RUBRIC_NAMES,
      ...queryParams
    ],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getLetterlyAdministratorOrganizationsRubricNames(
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
        pages: data.pages.map(
          (page) => new LetterlyAdministratorOrganizationsRubricNamesModel(page)
        ),
        pageParams: data.pageParams
      }
    }
  })
}
