import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { PostalCodesModel } from '@/services/models/PostalCodesModel'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.getPostalCodes>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.POSTAL_CODES,
  Params,
  Awaited<ReturnType<typeof api.getPostalCodes>>,
  {
    pages: PostalCodesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getPostalCodes>>,
  number
>

export function useInfinitePostalCodes(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [countryId, stateProvinceId, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.POSTAL_CODES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getPostalCodes(
        countryId,
        stateProvinceId,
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
        pages: data.pages.map((page) => new PostalCodesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
