import { useMutation, UseMutationOptions } from '@tanstack/react-query'
import { internalApi } from 'services/internalApi'

type GenerateDocxParams = Parameters<typeof internalApi.organization.generateDocx>
type GenerateDocxResponse = Awaited<ReturnType<typeof internalApi.organization.generateDocx>>

export function useDocxGeneration(
  options?: UseMutationOptions<GenerateDocxResponse, Error, GenerateDocxParams>
) {
  return useMutation({
    mutationKey: ['generate-docx'],
    mutationFn: (params: GenerateDocxParams) => internalApi.organization.generateDocx(...params),
    ...options
  })
}
