import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { SupportedLanguagesModel } from '../models/SupportedLanguagesModel'

type Params = Parameters<typeof api.getSupportedLanguages>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.SUPPORTED_LANGUAGES,
  Params,
  Awaited<ReturnType<typeof api.getSupportedLanguages>>,
  {
    pages: SupportedLanguagesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getSupportedLanguages>>,
  number
>

export function useInfiniteSupportedLanguages(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.SUPPORTED_LANGUAGES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getSupportedLanguages(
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
        pages: data.pages.map((page) => new SupportedLanguagesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
