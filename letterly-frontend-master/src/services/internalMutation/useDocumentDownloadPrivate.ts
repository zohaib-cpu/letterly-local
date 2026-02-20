import { HookMutationOptions, useMutation } from '@tanstack/react-query'
import { internalApi } from 'services/internalApi'

type DownloadParams = Parameters<typeof internalApi.organization.documentControllerDownload>
type DownloadResponse = Awaited<
  ReturnType<typeof internalApi.organization.documentControllerDownload>
>

export function useDocumentDownloadPrivate(
  options: HookMutationOptions<DownloadParams, DownloadResponse> = {}
) {
  return useMutation({
    mutationKey: ['document-download-private'],
    mutationFn: async (params: DownloadParams) =>
      internalApi.organization.documentControllerDownload(...params),
    ...options
  })
}
