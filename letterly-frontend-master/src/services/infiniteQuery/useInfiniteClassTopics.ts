import { useInfiniteQuery, HookInfiniteQueryOptions } from '@tanstack/react-query'
import { api } from 'services/api'
import { QUERY_INFINITE_KEY } from '../../data/tanstack-key'
import { ClassTopicsModel } from '../models/ClassTopicsModel'

type Params = Parameters<typeof api.getClassTopics>

type Options = HookInfiniteQueryOptions<
  typeof QUERY_INFINITE_KEY.CLASS_TOPICS,
  Params,
  Awaited<ReturnType<typeof api.getClassTopics>>,
  {
    pages: ClassTopicsModel[]
    pageParams: number[]
  },
  Awaited<ReturnType<typeof api.getClassTopics>>,
  number
>

export function useInfiniteClassTopics(
  queryParams: Params,
  options?: Omit<Options, 'select'> & { select?: Options['select'] }
) {
  const [organization, classId, query, params] = queryParams

  return useInfiniteQuery({
    queryKey: [QUERY_INFINITE_KEY.CLASS_TOPICS, ...queryParams],
    queryFn: async (context) => {
      const page = context.pageParam as number | undefined

      return api.getClassTopics(
        organization,
        classId,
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
        pages: data.pages.map((page) => new ClassTopicsModel(page)),
        pageParams: data.pageParams
      }
    }
  })
}
