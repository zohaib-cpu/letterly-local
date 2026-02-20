import React from 'react'
import { ImageListItem } from './image-list-item'
import { DropZone } from './drop-zone'
import { useFileUploadContext } from './form-file-upload-provider'
import { cn } from '@/utils/cn'
import ErrorMessage from '@/components/common/form/components/error-message'
import { FieldError } from 'react-hook-form'

interface ImageListProps {
  multiple?: boolean
  maxFiles?: number
  className?: string
  classNameImage?: string
  error?: FieldError
}

export const ImageList: React.FC<ImageListProps> = ({
  multiple,
  maxFiles,
  className,
  error,
  classNameImage
}) => {
  const {
    internalState,
    activeInitialFiles,
    removeFile,
    removeInitialFile,
    replaceFile,
    replaceInitialFile
  } = useFileUploadContext()

  const hasFiles = activeInitialFiles.length > 0 || internalState.newFiles.length > 0

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className={cn(hasFiles && 'hidden', 'flex-1 flex flex-col min-h-0')}>
        <DropZone multiple={multiple} maxFiles={maxFiles} />
        {error && <ErrorMessage>{error.message}</ErrorMessage>}
      </div>

      {hasFiles && (
        <ul
          className={cn(
            'grid gap-4 mt-4',
            className,
            multiple ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1'
          )}
        >
          {activeInitialFiles.map((file) => (
            <ImageListItem
              classNameImage={classNameImage}
              key={`initial-${file.id}`}
              file={file}
              onReplace={() => replaceInitialFile(file.id)}
              onRemove={() => removeInitialFile(file.id)}
            />
          ))}

          {internalState.newFiles.map((file, index) => (
            <ImageListItem
              classNameImage={classNameImage}
              key={`new-${file.name}-${index}`}
              // @ts-expect-error types to be fixed for images
              file={file}
              onReplace={() => replaceFile(index)}
              onRemove={() => removeFile(index)}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
