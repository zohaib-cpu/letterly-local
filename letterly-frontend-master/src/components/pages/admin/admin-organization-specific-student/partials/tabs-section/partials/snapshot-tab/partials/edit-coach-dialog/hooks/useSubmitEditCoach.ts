import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { EditCoachFormData } from '../types'
import { useUpdateClass } from '@/services/mutation/useUpdateClass'

export const useSubmitEditCoach = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<any>()
  const { class: classData } = dialogData
  const { id } = classData
  const editCoach = useUpdateClass()

  const handleSubmit: SubmitHandler<EditCoachFormData> = async (formData) => {
    await editCoach.mutateAsync(
      [
        id,
        organization,
        {
          coachId: Number(formData.coach.id)
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_STUDENT_ENROLLMENTS] })
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.CLASSES] })
          addSuccessToast(`Coach has been successfully edited.`)
          handleClose()
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
