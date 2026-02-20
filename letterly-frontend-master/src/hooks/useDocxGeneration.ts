import { useCallback } from 'react'
import { useDocxGeneration } from '@/services/internalMutation/useDocxGeneration'
import { downloadBlob } from '@/utils/downloadBlob'

interface UseDocxHandlerOptions {
  onGenerateStart?: () => void
  onGenerateComplete?: () => void
  onError?: (error: Error) => void
}

interface GenerateDocxResult {
  blob: Blob
  filename: string
}

const getFilenameFromHeaders = (headers: Headers, defaultFilename?: string): string => {
  return (
    headers.get('Content-Disposition')?.split('filename=')[1]?.replace(/"/g, '') ||
    defaultFilename ||
    'document.docx'
  )
}

export function useDocxHandler(options: UseDocxHandlerOptions = {}) {
  const { onGenerateStart, onGenerateComplete, onError } = options

  const downloadMutation = useDocxGeneration({
    onSuccess: (data, variables) => {
      onGenerateStart?.()
      const filename = getFilenameFromHeaders(data.headers, variables[1])
      downloadBlob(data.blob, filename)
      onGenerateComplete?.()
    },
    onError
  })

  const generateMutation = useDocxGeneration({
    onError
  })

  const handleDownload = useCallback(
    async (content: any, filename?: string) => {
      try {
        await downloadMutation.mutateAsync([content, filename])
      } catch (error) {
        console.error(error)
      }
    },
    [downloadMutation]
  )

  const handleGenerate = useCallback(
    async (content: any, filename?: string): Promise<GenerateDocxResult> => {
      try {
        onGenerateStart?.()
        const result = await generateMutation.mutateAsync([content, filename])
        const resultFilename = getFilenameFromHeaders(result.headers, filename)
        onGenerateComplete?.()

        return {
          blob: result.blob,
          filename: resultFilename
        }
      } catch (error) {
        onError?.(error instanceof Error ? error : new Error('Failed to generate document'))
        throw error
      }
    },
    [generateMutation, onGenerateStart, onGenerateComplete]
  )

  return {
    handleDownload,
    handleGenerate,
    isGenerating: downloadMutation.isPending || generateMutation.isPending,
    error: downloadMutation.error || generateMutation.error
  }
}
