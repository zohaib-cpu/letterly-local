import React, { useEffect } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { FormFileUploadProvider } from './form-file-upload-provider'
import { ImageList } from './image-list'
import { DocumentDto } from '@/services/LetterlyApi'
import { cn } from '@/utils/cn'
import { Accept } from 'react-dropzone/.'
import { Label } from '@/components/ui/label'

interface FormImageUploadProps {
  name: string
  accept: Accept
  multiple?: boolean
  maxFiles?: number
  initialFiles?: DocumentDto[]
  className?: string
  classNameList?: string
  classNameImage?: string
  label?: string
  labelClassName?: string
  disabled?: boolean
}

export const FormImageUpload: React.FC<FormImageUploadProps> = ({
  name,
  accept,
  multiple = false,
  maxFiles = multiple ? undefined : 1,
  initialFiles = [],
  className,
  classNameList,
  classNameImage,
  label,
  labelClassName,
  disabled = false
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
        preservedFilesToRemove={currentValue?.filesToRemove || []}
        disabled={disabled}
      >
        <div
          className={cn(
            'space-y-4',
            className?.includes('flex') ? 'flex-1 flex flex-col min-h-0' : ''
          )}
        >
          <ImageList
            multiple={multiple}
            maxFiles={maxFiles}
            className={classNameList}
            classNameImage={classNameImage}
            error={error}
          />
        </div>
      </FormFileUploadProvider>
    </div>
  )
}
