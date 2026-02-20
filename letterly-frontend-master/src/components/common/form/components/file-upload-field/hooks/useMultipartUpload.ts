import { useCreateMultiPartInitiate } from '@/services/mutation/useCreateMultiPartInitiate'
import { useCreateMultiPartComplete } from '@/services/mutation/useCreateMultiPartComplete'
import { useCreateMultiPartAbort } from '@/services/mutation/useCreateMultiPartAbort'
import { useOrganization } from '@/hooks/useOrganization'
import { useState, useRef } from 'react'
import { catchAxiosError } from '@/utils/catch-axios-error'

const CHUNK_SIZE = 5 * 1024 * 1024 // 5MB chunks
const LARGE_FILE_THRESHOLD = 20 * 1024 * 1024 // 20MB threshold

interface UploadProgress {
  [key: string]: number
}

export const useMultipartUpload = () => {
  const { organization } = useOrganization()
  const initiateUpload = useCreateMultiPartInitiate()
  const completeUpload = useCreateMultiPartComplete()
  const abortUpload = useCreateMultiPartAbort()
  const [uploadProgress, setUploadProgress] = useState<UploadProgress>({})
  const [initiateError, setInitiateError] = useState<string | null>(null)
  const [activeUploads, setActiveUploads] = useState<{
    [key: string]: { uploadId: string; fileKey: string }
  }>({})
  const abortControllerRef = useRef<{ [key: string]: AbortController }>({})

  const uploadFile = async (file: File, isPublic = true) => {
    if (file.size <= LARGE_FILE_THRESHOLD) {
      throw new Error('File is too small for multipart upload')
    }

    let uploadId: string | undefined
    let fileKey: string | undefined

    setInitiateError(null)

    abortControllerRef.current[file.name] = new AbortController()
    const signal = abortControllerRef.current[file.name].signal

    try {
      setUploadProgress((prev) => ({
        ...prev,
        [file.name]: 0
      }))

      const partCount = Math.ceil(file.size / CHUNK_SIZE)

      try {
        const initiateResponse = await initiateUpload.mutateAsync([
          organization,
          {
            fileName: file.name,
            mimeType: file.type,
            fileSize: file.size,
            partCount,
            isPublic
          }
        ])

        const { uploadId: id, fileKey: key, presignedUrls } = initiateResponse.data
        uploadId = id
        fileKey = key

        setActiveUploads((prev) => ({
          ...prev,
          [file.name]: { uploadId: id, fileKey: key }
        }))

        const parts: Array<{ PartNumber: number; ETag: string }> = []

        for (let i = 0; i < presignedUrls.length; i++) {
          if (signal.aborted) {
            throw new Error('Upload aborted')
          }

          const start = i * CHUNK_SIZE
          const end = Math.min(start + CHUNK_SIZE, file.size)
          const chunk = file.slice(start, end)
          const { signedUrl, partNumber } = presignedUrls[i]

          const response = await fetch(signedUrl, {
            method: 'PUT',
            body: chunk,
            headers: {
              'Content-Type': file.type
            },
            signal
          })

          if (!response.ok) {
            throw new Error(`Failed to upload part ${partNumber}`)
          }

          const etag = response.headers.get('ETag')
          if (!etag) {
            throw new Error(`No ETag received for part ${partNumber}`)
          }

          parts.push({
            PartNumber: partNumber,
            ETag: etag.replace(/"/g, '')
          })

          const progress = ((i + 1) / presignedUrls.length) * 100
          setUploadProgress((prev) => ({
            ...prev,
            [file.name]: progress
          }))
        }

        const completeResponse = await completeUpload.mutateAsync([
          organization,
          {
            fileKey: key,
            fileName: file.name,
            mimeType: file.type,
            uploadId: id,
            parts
          }
        ])

        setUploadProgress((prev) => {
          const newProgress = { ...prev }
          delete newProgress[file.name]
          return newProgress
        })
        setActiveUploads((prev) => {
          const newUploads = { ...prev }
          delete newUploads[file.name]
          return newUploads
        })
        delete abortControllerRef.current[file.name]

        return completeResponse.data
      } catch (initiateErr) {
        if (initiateErr instanceof Error) {
          setInitiateError(catchAxiosError(initiateErr))
        }
        throw initiateErr
      }
    } catch (error) {
      if (uploadId && fileKey && !(error instanceof Error && error.message === 'Upload aborted')) {
        await abortUpload.mutateAsync([
          organization,
          {
            fileKey,
            uploadId
          }
        ])
      }
      setUploadProgress((prev) => {
        const newProgress = { ...prev }
        delete newProgress[file.name]
        return newProgress
      })
      setActiveUploads((prev) => {
        const newUploads = { ...prev }
        delete newUploads[file.name]
        return newUploads
      })
      delete abortControllerRef.current[file.name]
      throw error
    }
  }

  const handleAbort = async (fileName: string) => {
    const uploadInfo = activeUploads[fileName]
    const controller = abortControllerRef.current[fileName]

    if (controller) {
      controller.abort()
    }

    if (uploadInfo) {
      await abortUpload.mutateAsync([
        organization,
        {
          fileKey: uploadInfo.fileKey,
          uploadId: uploadInfo.uploadId
        }
      ])
      setUploadProgress((prev) => {
        const newProgress = { ...prev }
        delete newProgress[fileName]
        return newProgress
      })
      setActiveUploads((prev) => {
        const newUploads = { ...prev }
        delete newUploads[fileName]
        return newUploads
      })
      delete abortControllerRef.current[fileName]
    }
  }

  return {
    uploadFile,
    uploadProgress,
    abortUpload: handleAbort,
    isPending: initiateUpload.isPending || completeUpload.isPending || abortUpload.isPending,
    isError: initiateUpload.isError || completeUpload.isError || abortUpload.isError,
    error: initiateUpload.error || completeUpload.error || abortUpload.error,
    initiateError
  }
}
