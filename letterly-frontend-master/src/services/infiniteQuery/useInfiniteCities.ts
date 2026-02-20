import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { CitiesModel } from '../models/CitiesModel'

type Params = Parameters<typeof api.getCities>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.CITIES,
  Params,
  Awaited<ReturnType<typeof api.getCities>>,
  {
    pages: CitiesModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getCities>>,
  number
>

export function useInfiniteCities(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [countryId, stateProvinceId, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.CITIES, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getCities(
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
        pages: data.pages.map((page) => new CitiesModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
