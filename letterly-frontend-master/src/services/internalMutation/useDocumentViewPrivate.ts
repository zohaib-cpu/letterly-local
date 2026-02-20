import { HookMutationOptions, useMutation } from '@tanstack/react-query'
import { internalApi } from '@/services/internalApi'

type ViewParams = Parameters<typeof internalApi.organization.documentControllerView>
type ViewResponse = Awaited<ReturnType<typeof internalApi.organization.documentControllerView>>

export function useDocumentViewPrivate(
  options: HookMutationOptions<ViewParams, ViewResponse> = {}
) {
  return useMutation({
    mutationKey: ['document-view-private'],
    mutationFn: async (params: ViewParams) =>
      internalApi.organization.documentControllerView(...params),
    ...options
  })
}
