import { useState, useCallback, useRef, useEffect } from 'react'
import { InternalState, UseFormFileUploadProps } from '../types'
import { cleanupFileUrl } from '../utils/cleanupFileUrl'
import { createFileWithPreview } from '../utils/createFileWithPreview'
import { useMultipartUpload } from './useMultipartUpload'

const LARGE_FILE_THRESHOLD = 20 * 1024 * 1024 // 20MB threshold

export const useFormFileUpload = ({
  multiple = false,
  maxFiles = multiple ? undefined : 1,
  initialFiles = [],
  onChange,
  initialNewFiles = [],
  initialFilesToRemove = [],
  permissionType
}: UseFormFileUploadProps) => {
  const [internalState, setInternalState] = useState<InternalState>(() => ({
    newFiles: initialNewFiles.map(createFileWithPreview),
    initialFiles,
    filesToRemove: initialFilesToRemove
  }))

  const {
    uploadFile,
    isPending: isMultipartUploadPending,
    uploadProgress,
    abortUpload,
    initiateError
  } = useMultipartUpload()

  const replaceIndexRef = useRef<number | null>(null)
  const replaceInitialFileIdRef = useRef<number | null>(null)

  const processLargeFile = async (file: File): Promise<File | null> => {
    try {
      const result = await uploadFile(file)
      const processedFile = new File([], result.fileName, { type: result.documentMimeType })
      // @ts-expect-error - Custom property - documentId necessary for `link-document`
      processedFile.documentId = Number(result.id)
      // @ts-expect-error - Custom property - isDownloadable switch
      processedFile.isDownloadable = true
      // @ts-expect-error - Custom property - permissionType responsible for separating for COACH || STUDENT, check `document-permission-type`
      processedFile.permissionType = permissionType
      return processedFile
    } catch (error) {
      console.error('Failed to upload large file:', error)
      return null
    }
  }

  const needsLargeFileProcessing = (file: File): boolean => {
    return file.size > LARGE_FILE_THRESHOLD
  }

  const updateState = useCallback(
    (newState: Partial<InternalState>) => {
      const updatedState = {
        ...internalState,
        ...newState
      }

      setInternalState(updatedState)

      onChange({
        filesToUpload: updatedState.newFiles.map((file) => file.file!),
        filesToRemove: updatedState.filesToRemove,
        initialFiles: updatedState.initialFiles?.map((file) => file.id)
      })
    },
    [internalState, onChange]
  )

  const handleSingleFileUpload = useCallback(
    async (acceptedFiles: File[], replaceInitialFileId: number | null) => {
      if (internalState.newFiles[0]?.url) {
        cleanupFileUrl(internalState.newFiles[0])
      }

      const file = acceptedFiles[0]
      let processedFile = file

      if (needsLargeFileProcessing(file)) {
        const result = await processLargeFile(file)
        if (!result) return
        processedFile = result
      }

      const newFiles = [createFileWithPreview(processedFile)]
      const filesToRemove = replaceInitialFileId
        ? [...internalState.filesToRemove, replaceInitialFileId]
        : internalState.filesToRemove

      updateState({ newFiles, filesToRemove })
    },
    [internalState, updateState, uploadFile]
  )

  const processFiles = async (files: File[]): Promise<File[]> => {
    const processedFiles = await Promise.all(
      files.map(async (file) => {
        if (needsLargeFileProcessing(file)) {
          return await processLargeFile(file)
        }
        // @ts-expect-error - Custom property
        file.isDownloadable = true
        // @ts-expect-error - Custom property
        file.permissionType = permissionType
        return file
      })
    )

    return processedFiles.filter((file): file is File => file !== null)
  }

  const enforceMaxFiles = (files: any[]) => {
    if (!maxFiles) return files

    const activeInitialFilesCount = (internalState.initialFiles || []).filter(
      (file) => !internalState.filesToRemove.includes(file.id)
    ).length

    const totalAllowed = maxFiles - activeInitialFilesCount
    if (totalAllowed <= 0) return []

    if (files.length > totalAllowed) {
      files.slice(totalAllowed).forEach(cleanupFileUrl)
      return files.slice(0, totalAllowed)
    }

    return files
  }

  const handleMultipleFileUpload = useCallback(
    async (
      acceptedFiles: File[],
      replaceIndex: number | null,
      replaceInitialFileId: number | null
    ) => {
      let updatedFiles = [...internalState.newFiles]

      if (typeof replaceIndex === 'number') {
        // Replace specific file
        if (updatedFiles[replaceIndex]) {
          cleanupFileUrl(updatedFiles[replaceIndex])
        }

        const file = acceptedFiles[0]
        let processedFile = file

        if (needsLargeFileProcessing(file)) {
          const result = await processLargeFile(file)
          if (!result) return
          processedFile = result
        }

        updatedFiles[replaceIndex] = createFileWithPreview(processedFile)
      } else {
        // Add new files
        const validFiles = await processFiles(acceptedFiles)
        const newFiles = validFiles.map(createFileWithPreview)
        updatedFiles = [...updatedFiles, ...newFiles]
      }

      // Apply max files limit
      updatedFiles = enforceMaxFiles(updatedFiles)

      const filesToRemove = replaceInitialFileId
        ? [...internalState.filesToRemove, replaceInitialFileId]
        : internalState.filesToRemove

      updateState({ newFiles: updatedFiles, filesToRemove })
    },
    [internalState, maxFiles, updateState, uploadFile]
  )

  const handleFileDrop = useCallback(
    (acceptedFiles: File[]) => {
      const replaceIndex = replaceIndexRef.current
      const replaceInitialFileId = replaceInitialFileIdRef.current

      if (!multiple) {
        handleSingleFileUpload(acceptedFiles, replaceInitialFileId)
      } else {
        handleMultipleFileUpload(acceptedFiles, replaceIndex, replaceInitialFileId)
      }

      // Reset replacement refs
      replaceIndexRef.current = null
      replaceInitialFileIdRef.current = null
    },
    [multiple, handleSingleFileUpload, handleMultipleFileUpload]
  )

  const setFileDownloadable = useCallback(
    (fileId: string | number, isDownloadable: boolean, isNewFile?: true) => {
      if (isNewFile) {
        const index = fileId as number
        const currentFiles = [...internalState.newFiles]

        if (currentFiles[index]?.file) {
          currentFiles[index].file.isDownloadable = isDownloadable
        }

        updateState({ newFiles: currentFiles })
      } else {
        const updatedInitialFiles = internalState.initialFiles?.map((file) => {
          if (file.id === fileId) {
            return { ...file, isDownloadable }
          }
          return file
        })

        updateState({ initialFiles: updatedInitialFiles })
      }
    },
    [internalState, updateState]
  )

  const removeFile = useCallback(
    (index: number) => {
      const currentFiles = [...internalState.newFiles]
      if (currentFiles[index]) {
        cleanupFileUrl(currentFiles[index])
      }
      currentFiles.splice(index, 1)
      updateState({ newFiles: currentFiles })
    },
    [internalState.newFiles, updateState]
  )

  const removeInitialFile = useCallback(
    (fileId: number) => {
      updateState({
        filesToRemove: [...internalState.filesToRemove, fileId]
      })
    },
    [internalState.filesToRemove, updateState]
  )

  const handleReplaceFile = useCallback((index: number) => {
    replaceIndexRef.current = index
  }, [])

  const handleReplaceInitialFile = useCallback((fileId: number) => {
    replaceInitialFileIdRef.current = fileId
  }, [])

  // Cleanup effect
  useEffect(() => {
    return () => {
      internalState.newFiles.forEach(cleanupFileUrl)
    }
  }, [])

  // Handle initialFiles changes
  useEffect(() => {
    const areInitialFilesEqual =
      (initialFiles || []).length === (internalState.initialFiles || []).length &&
      (initialFiles || []).every(
        (file, index) => file.id === internalState.initialFiles?.[index]?.id
      )

    if (areInitialFilesEqual) return

    setInternalState({
      newFiles: [],
      initialFiles: initialFiles || [],
      filesToRemove: []
    })

    onChange({
      filesToUpload: [],
      filesToRemove: [],
      initialFiles: initialFiles?.map((file) => file.id) || []
    })
  }, [initialFiles, onChange])

  const activeInitialFiles =
    internalState.initialFiles?.filter((file) => !internalState.filesToRemove.includes(file.id)) ??
    []

  return {
    internalState,
    activeInitialFiles,
    handleFileDrop,
    removeFile,
    removeInitialFile,
    handleReplaceFile,
    setFileDownloadable,
    handleReplaceInitialFile,
    isPending: isMultipartUploadPending,
    uploadProgress,
    abortUpload,
    initiateError
  }
}
