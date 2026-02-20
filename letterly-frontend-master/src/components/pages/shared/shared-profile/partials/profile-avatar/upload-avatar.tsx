import React, { useEffect } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Form as FormProvider } from '@/components/ui/form'
import { Pencil, Check, X } from 'lucide-react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { Controller } from 'react-hook-form'
import { UPLOAD_AVATAR_FORM_SCHEMA } from './schemas'
import { useUploadAvatar } from './hooks/use-upload-avatar'
import { DocumentDto } from '@/services/LetterlyApi'
import { useOrganization } from '@/hooks/useOrganization'
import { cn } from '@/utils/cn'
import { useFilePermissions } from '@/components/common/form/components/file-upload-field/hooks/useFilePermissions'
import { useAvatarPreview } from './hooks/use-avatar-preview'
import { createDocumentUrl } from '@/utils/create-document-url'
import { FORM_FIELD } from './consts'

interface UploadAvatarProps {
  initials: string
  name: string
  subtitle?: string
  className?: string
  initialAvatar: DocumentDto | null
}

export const UploadAvatar: React.FC<UploadAvatarProps> = ({
  initials,
  name,
  className = '',
  initialAvatar
}) => {
  const { organization } = useOrganization()
  const accept = {
    'image/*': ['.jpg', '.jpeg', '.png']
  }
  const { isDisabled, acceptedTypes, isPending: isCheckingPermissions } = useFilePermissions(accept)

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.AVATAR]: { filesToUpload: [] }
      }
    },
    UPLOAD_AVATAR_FORM_SCHEMA
  )

  const { handleSubmit, isUploading } = useUploadAvatar(form)
  const {
    displayMode,
    fileInputRef,
    previewUrl,
    file,
    handleFileChange,
    handleClear,
    setDisplayMode
  } = useAvatarPreview(initialAvatar)

  const formValues = form.watch(FORM_FIELD.AVATAR)
  const showActionButtons = formValues.filesToUpload.length > 0 && !isUploading

  useEffect(() => {
    form.setValue(FORM_FIELD.AVATAR, {
      filesToUpload: file ? [file] : []
    })
  }, [file, form])

  useEffect(() => {
    if (!isUploading) {
      form.setValue(FORM_FIELD.AVATAR, { filesToUpload: [] })
    }
  }, [isUploading, form])

  const renderAvatar = () => (
    <>
      <Avatar
        className={cn(
          'h-28 w-28 text-4xl bg-avatar border-solid border-4 border-white text-avatar-50 font-black',
          { 'bg-white': displayMode !== 'initials' }
        )}
      >
        {displayMode === 'preview' && previewUrl ? (
          <AvatarImage src={previewUrl} alt={name} />
        ) : displayMode === 'current' && initialAvatar?.id ? (
          <AvatarImage
            src={createDocumentUrl(organization, initialAvatar.id)}
            alt={name}
            onError={() => setDisplayMode('initials')}
          />
        ) : (
          <AvatarFallback>{initials}</AvatarFallback>
        )}
      </Avatar>

      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes.map((ext) => `.${ext}`).join(',')}
        className="hidden"
        onChange={handleFileChange}
        disabled={isDisabled || isCheckingPermissions}
      />

      <Button
        variant="ghost"
        size="icon"
        type="button"
        className={cn(
          'absolute bottom-0 right-0 h-7 w-7 rounded-full bg-white shadow hover:bg-gray-100',
          { 'opacity-50 cursor-not-allowed': isDisabled || isCheckingPermissions }
        )}
        onClick={() => fileInputRef.current?.click()}
        disabled={isDisabled || isCheckingPermissions || isUploading}
      >
        <Pencil className="h-4 w-4" />
      </Button>

      {showActionButtons && (
        <div className="absolute -left-5 flex space-x-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className="h-7 w-7 rounded-full shadow hover:bg-destructive/90"
          >
            <X className="h-4 w-4" />
          </Button>
          <Button
            type="submit"
            variant="default"
            size="icon"
            className="h-7 w-7 rounded-full bg-primary text-white shadow hover:bg-primary/90"
          >
            <Check className="h-4 w-4" />
          </Button>
        </div>
      )}
    </>
  )

  return (
    <div className={`flex items-center ${className}`}>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="flex items-center">
          <div className="relative">
            <Controller name={FORM_FIELD.AVATAR} control={form.control} render={renderAvatar} />
          </div>
        </form>
      </FormProvider>
    </div>
  )
}
