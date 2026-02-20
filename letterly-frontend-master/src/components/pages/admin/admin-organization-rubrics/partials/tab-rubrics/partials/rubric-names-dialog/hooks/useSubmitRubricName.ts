import { useOrganization } from '@/hooks/useOrganization'
import { RubricNameFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { useCreateRubricName } from '@/services/mutation/useCreateRubricName'
import { useUpdateRubricName } from '@/services/mutation/useUpdateRubricName'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useSubmitRubricName = (isEdit: boolean) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()

  const createRubricName = useCreateRubricName()
  const updateRubricName = useUpdateRubricName()

  const handleSubmit: SubmitHandler<RubricNameFormData> = async (formData) => {
    try {
      if (isEdit) {
        await updateRubricName.mutateAsync(
          [
            String(formData.id),
            organization,
            {
              order: formData.order,
              rubricName: formData.rubric_name,
              languageId: 0
            }
          ],
          {
            onSuccess: async () => {
              await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_NAMES] })
              addSuccessToast(`Rubric ${formData.rubric_name} has been successfully updated.`)
              handleClose()
            },
            onError: (error) => {
              addErrorToast(catchAxiosError(error))
            }
          }
        )
      } else {
        await createRubricName.mutateAsync(
          [
            organization,
            {
              order: formData.order ?? 0,
              rubricName: formData.rubric_name,
              languageId: 0
            }
          ],
          {
            onSuccess: async () => {
              await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_NAMES] })
              await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_TYPES] })
              addSuccessToast(`Rubric ${formData.rubric_name} has been successfully created.`)
              handleClose()
            },
            onError: (error) => {
              addErrorToast(catchAxiosError(error))
            }
          }
        )
      }
    } catch (e) {
      console.log('Error: ', e)
    }
  }

  return handleSubmit
}
