import { MUTATION_KEY, QUERY_KEY } from '@/data/tanstack-key'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from 'services/api'

// TODO: zmieniły się
interface NotificationResponse {
  data: {
    data: any[]
  }
}

export function useAcknowledgeNotification() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: [MUTATION_KEY.ACKNOWLEDGE_NOTIFICATION],
    mutationFn: async ([id]: [number]) => {
      return api.acknowledgeNotification(id)
    },
    onMutate: async (params) => {
      const [notificationId] = params

      const queries = queryClient.getQueriesData<NotificationResponse>({
        predicate: (query) => query.queryKey[0] === QUERY_KEY.NOTIFICATIONS
      })

      await queryClient.cancelQueries({
        predicate: (query) => query.queryKey[0] === QUERY_KEY.NOTIFICATIONS
      })

      const previousQueries = new Map(queries)

      queries.forEach(([queryKey, oldData]) => {
        if (!oldData?.data?.data) return

        queryClient.setQueryData<NotificationResponse>(queryKey, (old) => {
          if (!old?.data?.data) return old

          return {
            ...old,
            data: {
              ...old.data,
              data: old.data.data.map((notification) =>
                notification.id === notificationId
                  ? { ...notification, acknowledged: true }
                  : notification
              )
            }
          }
        })
      })

      return { previousQueries }
    },
    onError: (_, __, context) => {
      if (context?.previousQueries) {
        context.previousQueries.forEach((data, queryKey) => {
          queryClient.setQueryData(queryKey, data)
        })
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        predicate: (query) => query.queryKey[0] === QUERY_KEY.NOTIFICATIONS
      })
    }
  })
}
