import { QueryClient } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { handleAuthError } from '@/utils/handle-auth-error'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      // @ts-expect-error Query client is based on AxiosError, secure
      retry: (failureCount: number, error: AxiosError): boolean => {
        if (error) {
          if (
            error.status === 401 &&
            // @ts-expect-error Error isn't unknown
            error.response.data.error === 'Access Token has been revoked'
          ) {
            const pathSegments = window.location.pathname.split('/')
            const organization = pathSegments[1] || undefined

            handleAuthError(organization)
          }

          const responseStatus = error.status
          const maxQueryRetries = 3

          if (
            responseStatus !== undefined &&
            Number(responseStatus) >= 500 &&
            Number(responseStatus) < 600 &&
            failureCount < maxQueryRetries
          ) {
            return true
          }
        }
        return false
      }
    }
  }
})
