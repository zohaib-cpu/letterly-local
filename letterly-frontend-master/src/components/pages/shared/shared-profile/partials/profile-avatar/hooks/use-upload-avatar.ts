import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { UploadAvatarFormData } from '../types'
import { useSetUserAvatar } from '@/services/mutation/useSetUserAvatar'
import { useState } from 'react'

export const useUploadAvatar = (formReturn: UseFormReturn<UploadAvatarFormData>) => {
  const uploadAvatar = useSetUserAvatar()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const [isUploading, setIsUploading] = useState(false)

  const handleSubmit = async (formData: UploadAvatarFormData) => {
    const { avatar } = formData
    setIsUploading(true)

    try {
      await uploadAvatar.mutateAsync(
        [
          organization,
          {
            file: avatar.filesToUpload[0]
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-profile'] })
            addSuccessToast(`The avatar has been successfully updated.`)
            setIsUploading(false)
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
            setIsUploading(false)
          }
        }
      )
    } catch (error) {
      formReturn.setError('root.serverError', {
        message: catchAxiosError(error)
      })
      setIsUploading(false)
    }
  }

  return {
    handleSubmit,
    isUploading
  }
}
