import React from 'react'
import { Upload, Loader2, X } from 'lucide-react'
import { cn } from '@/utils/cn'
import { useFileUploadContext } from './form-file-upload-provider'
import { Accept } from 'react-dropzone'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'

interface DropZoneProps {
  multiple?: boolean
  maxFiles?: number
  isError?: boolean
}

export const DropZone: React.FC<DropZoneProps> = (props) => {
  const { isError = false, maxFiles, multiple } = props
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDisabled,
    isPending,
    dropzoneAccept,
    uploadProgress,
    abortUpload
  } = useFileUploadContext()

  const getAllowedExtensions = (accept: Accept) => {
    return Object.values(accept).flat().join(', ')
  }

  const hasActiveUpload = Object.keys(uploadProgress).length > 0
  const isDropzoneDisabled = isDisabled || hasActiveUpload

  const handleAbort = (e: React.MouseEvent, fileName: string) => {
    e.preventDefault()
    e.stopPropagation()
    abortUpload(fileName)
  }

  return (
    <div className="space-y-2 h-full flex flex-col">
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-md p-4 text-center flex flex-col items-center justify-center flex-1',
          {
            'border-primary': isError,
            'border-primary bg-gray-100': isDragActive && !isDropzoneDisabled,
            'border-gray-300 cursor-not-allowed opacity-50': isDropzoneDisabled,
            'cursor-pointer': !isDropzoneDisabled
          }
        )}
      >
        <input {...getInputProps()} disabled={isDropzoneDisabled} />
        {isPending || hasActiveUpload ? (
          <Loader2 className="w-6 h-6 mb-2 text-gray-400 animate-spin" />
        ) : (
          <Upload className={cn('w-6 h-6 mb-2 text-gray-400')} />
        )}

        {isDisabled && !hasActiveUpload ? (
          <p className="text-sm font-semibold text-gray-500">
            You don&lsquo;t have permission to upload these file types
          </p>
        ) : isPending || hasActiveUpload ? (
          <p className="text-sm font-semibold text-gray-500">Uploading files...</p>
        ) : (
          <>
            <p className="text-sm font-semibold">
              Drag and drop {multiple ? 'files' : 'a file'} here
            </p>
            <p className="text-xs text-gray-500">or</p>
            <p className="text-xs text-primary underline cursor-pointer">Click to upload</p>
            {maxFiles && (
              <p className="text-sm text-gray-500 mt-2">
                Maximum {maxFiles} file{maxFiles > 1 ? 's' : ''}
              </p>
            )}
            {dropzoneAccept && Object.keys(dropzoneAccept).length > 0 && (
              <p className="text-sm text-gray-500 mt-2">
                Allowed files: {getAllowedExtensions(dropzoneAccept)}
              </p>
            )}
          </>
        )}
      </div>
      {hasActiveUpload && (
        <div className="space-y-2">
          {Object.entries(uploadProgress).map(([fileName, progress]) => (
            <div key={fileName} className="space-y-1">
              <div className="flex justify-between text-sm items-center">
                <span className="truncate max-w-[200px]">{fileName}</span>
                <div className="flex items-center gap-2">
                  <span>{Math.round(progress)}%</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={(e) => handleAbort(e, fileName)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Progress value={progress} className="w-full" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
