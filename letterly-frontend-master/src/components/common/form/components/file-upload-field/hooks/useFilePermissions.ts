import { useMemo } from 'react'
import { useUserProfile } from '@/services/query/useUserProfile'
import { AxiosError } from 'axios'
import { Accept } from 'react-dropzone'

interface FileExtension {
  id: string
  code: string
  fileExtension: string
}

interface AllowedFile {
  id: string
  code: string
  documentTypeName: string
  contentDisposition: string
  icon: string
  fileExtensions: FileExtension[]
}

interface UseFilePermissionsResult {
  isDisabled: boolean
  acceptedTypes: string[]
  isPending: boolean
  isError: boolean
  error: AxiosError<unknown, any> | null
}

const isAxiosError = (error: unknown): error is AxiosError<unknown, any> => {
  return error instanceof AxiosError
}

const getExtensionsFromAccept = (accept?: Accept): string[] => {
  if (!accept || typeof accept !== 'object') {
    return []
  }

  try {
    return Object.values(accept)
      .flat()
      .map((ext) => (ext.startsWith('.') ? ext.slice(1) : ext))
  } catch (error) {
    console.error('Error processing accept object:', error)
    return []
  }
}

export const useFilePermissions = (accept?: Accept): UseFilePermissionsResult => {
  const { data, isPending, isError, error } = useUserProfile([])

  const allowedExtensions = useMemo(() => {
    if (!data?.allowedFileExtensions) return []

    return (data.allowedFileExtensions as AllowedFile[]).reduce((acc: string[], file) => {
      return [...acc, ...file.fileExtensions.map((ext) => ext.fileExtension.toLowerCase())]
    }, [])
  }, [data?.allowedFileExtensions])

  const { isDisabled, acceptedTypes } = useMemo(() => {
    if (!accept || !allowedExtensions.length) {
      return { isDisabled: true, acceptedTypes: [] }
    }

    const requestedExtensions = getExtensionsFromAccept(accept).map((ext) => ext.toLowerCase())

    const validExtensions = requestedExtensions.filter((ext) => allowedExtensions.includes(ext))

    return {
      isDisabled: validExtensions.length === 0,
      acceptedTypes: validExtensions
    }
  }, [accept, allowedExtensions])

  return {
    isDisabled,
    acceptedTypes,
    isPending,
    isError,
    error: isAxiosError(error) ? error : null
  }
}
