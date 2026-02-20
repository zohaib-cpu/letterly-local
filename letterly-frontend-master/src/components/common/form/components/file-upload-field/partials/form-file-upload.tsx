import React, { useEffect } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { Accept } from 'react-dropzone'
import { DocumentDto } from '@/services/LetterlyApi'
import ErrorMessage from '@/components/common/form/components/error-message'
import { DropZone } from './drop-zone'
import { FileList } from './file-list'
import { FormFileUploadProvider } from './form-file-upload-provider'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'
import { DOCUMENT_ACCESS_PERMISSION } from '@/data/document-permission-type'

interface FormFileUploadProps {
  name: string
  accept: Accept
  multiple?: boolean
  maxFiles?: number
  initialFiles?: DocumentDto[]
  label?: string
  labelClassName?: string
  className?: string
  permissionType?: DOCUMENT_ACCESS_PERMISSION
  isDownloadableSwitch?: boolean
}

export const FormFileUpload: React.FC<FormFileUploadProps> = ({
  name,
  accept,
  multiple = false,
  maxFiles = multiple ? undefined : 1,
  initialFiles = [],
  label,
  labelClassName,
  className,
  permissionType,
  isDownloadableSwitch = true
}) => {
  const { control, trigger, watch } = useFormContext()

  const {
    field: { onChange },
    fieldState: { error }
  } = useController({
    name,
    control,
    defaultValue: {
      filesToUpload: [],
      filesToRemove: [],
      initialFiles: initialFiles?.map((file) => file.id)
    }
  })

  useEffect(() => {
    trigger(name)
  }, [trigger, name])

  const currentValue = watch(name)

  const preservedFiles = currentValue?.filesToUpload || []

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label htmlFor={name} className={cn(labelClassName)}>
          {label}
        </Label>
      )}
      <FormFileUploadProvider
        onChange={onChange}
        accept={accept}
        multiple={multiple}
        maxFiles={maxFiles}
        initialFiles={initialFiles}
        preservedFiles={preservedFiles}
        permissionType={permissionType}
        preservedFilesToRemove={currentValue?.filesToRemove || []}
        formFieldName={name}
      >
        <div
          className={cn(
            'space-y-4',
            className?.includes('flex') ? 'flex-1 flex flex-col min-h-0' : ''
          )}
        >
          <div className={cn(className?.includes('flex') ? 'flex-1 flex flex-col min-h-0' : '')}>
            <DropZone multiple={multiple} maxFiles={maxFiles} isError={!!error} />
          </div>
          {error &&
            // @ts-expect-error Test
            error?.filesToUpload && <ErrorMessage>{error.filesToUpload?.message}</ErrorMessage>}
          <FileList
            multiple={multiple}
            maxFiles={maxFiles}
            isDownloadableSwitch={isDownloadableSwitch}
          />
        </div>
      </FormFileUploadProvider>
    </div>
  )
}
