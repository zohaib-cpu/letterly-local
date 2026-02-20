import React, { createContext, useContext, useEffect } from 'react'
import { useDropzone, Accept } from 'react-dropzone'
import { DocumentDto } from '@/services/LetterlyApi'
import { useFormFileUpload } from '../hooks/useFormFileUpload'
import { useFilePermissions } from '../hooks/useFilePermissions'
import { FileWithPreview } from '../types'
import { convertToDropzoneAccept } from '../utils/convertToDropzoneAccept'
import { DOCUMENT_ACCESS_PERMISSION } from '@/data/document-permission-type'
import { useFormContext } from 'react-hook-form'

interface FormFileUploadContextType {
  internalState: {
    newFiles: FileWithPreview[]
    initialFiles: DocumentDto[]
    filesToRemove: number[]
  }
  activeInitialFiles: DocumentDto[]
  isDragActive: boolean
  isDisabled: boolean
  isPending: boolean
  uploadProgress: { [key: string]: number }
  getRootProps: ReturnType<typeof useDropzone>['getRootProps']
  getInputProps: ReturnType<typeof useDropzone>['getInputProps']
  removeFile: (index: number) => void
  removeInitialFile: (fileId: number) => void
  replaceFile: (index: number) => void
  replaceInitialFile: (fileId: number) => void
  abortUpload: (fileName: string) => void
  dropzoneAccept: Accept
  setFileDownloadable: (fileId: string | number, isDownloadable: boolean, isNewFile?: true) => void
}

const FormFileUploadContext = createContext<FormFileUploadContextType | undefined>(undefined)

interface FormFileUploadProviderProps {
  children: React.ReactNode
  onChange: (value: any) => void
  accept: Accept
  multiple?: boolean
  maxFiles?: number
  initialFiles?: DocumentDto[]
  preservedFiles?: File[]
  preservedFilesToRemove?: number[]
  disabled?: boolean
  permissionType?: DOCUMENT_ACCESS_PERMISSION
  formFieldName?: string
}

export const FormFileUploadProvider: React.FC<FormFileUploadProviderProps> = ({
  children,
  onChange,
  accept,
  multiple = false,
  maxFiles = multiple ? undefined : 1,
  initialFiles = [],
  preservedFiles = [],
  preservedFilesToRemove = [],
  disabled = false,
  permissionType,
  formFieldName
}) => {
  const {
    isDisabled: isPermissionsDisabled,
    acceptedTypes,
    isPending: isPermissionsPending,
    isError
  } = useFilePermissions(accept)

  const dropzoneAccept = convertToDropzoneAccept(acceptedTypes)

  const {
    internalState,
    activeInitialFiles,
    handleFileDrop,
    removeFile,
    removeInitialFile,
    handleReplaceFile,
    handleReplaceInitialFile,
    isPending: isUploadPending,
    uploadProgress,
    abortUpload,
    setFileDownloadable,
    initiateError
  } = useFormFileUpload({
    multiple,
    maxFiles,
    initialFiles,
    onChange,
    permissionType,
    initialNewFiles: preservedFiles,
    initialFilesToRemove: preservedFilesToRemove
  })

  const { setError } = useFormContext()

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop: handleFileDrop,
    accept: dropzoneAccept,
    multiple,
    maxFiles: maxFiles ? Math.max(0, maxFiles - (internalState.newFiles?.length || 0)) : undefined,
    noClick: false,
    disabled:
      disabled || isPermissionsDisabled || isPermissionsPending || isError || isUploadPending,
    onDropRejected: (fileRejections) => {
      console.log('Files rejected', fileRejections)
    }
  })

  useEffect(() => {
    if (initiateError && formFieldName) {
      setError(`${formFieldName}.filesToUpload`, {
        type: 'manual',
        message: initiateError
      })
    }
  }, [initiateError, formFieldName, setError])

  const replaceFile = (index: number) => {
    handleReplaceFile(index)
    open()
  }

  const replaceInitialFile = (fileId: number) => {
    handleReplaceInitialFile(fileId)
    open()
  }

  const contextValue: FormFileUploadContextType = {
    internalState: {
      ...internalState,
      initialFiles: internalState.initialFiles || []
    },
    activeInitialFiles,
    isDragActive,
    isDisabled: isPermissionsDisabled || isPermissionsPending || isError || isUploadPending,
    isPending: isUploadPending,
    uploadProgress,
    getRootProps,
    setFileDownloadable,
    getInputProps,
    removeFile,
    removeInitialFile,
    replaceFile,
    replaceInitialFile,
    abortUpload,
    dropzoneAccept
  }

  return (
    <FormFileUploadContext.Provider value={contextValue}>{children}</FormFileUploadContext.Provider>
  )
}

export const useFileUploadContext = () => {
  const context = useContext(FormFileUploadContext)
  if (!context) {
    throw new Error('useFileUploadContext must be used within FormFileUploadProvider')
  }
  return context
}
