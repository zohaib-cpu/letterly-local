import { useOrganization } from '@/hooks/useOrganization'
import { RubricTypeFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useCreateRubricType } from '@/services/mutation/useCreateRubricType'
import { useUpdateRubricType } from '@/services/mutation/useUpdateRubricType'

export const useSubmitRubricType = (isEdit: boolean) => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()

  const createRubricType = useCreateRubricType()
  const updateRubricType = useUpdateRubricType()

  const handleSubmit: SubmitHandler<RubricTypeFormData> = async (formData) => {
    try {
      if (isEdit) {
        await updateRubricType.mutateAsync(
          [
            String(formData.id),
            organization,
            {
              order: formData.order,
              rubricType: formData.rubric_type,
              languageId: 0,
              rubricNameId: formData.rubric_name_id.value,
              code: formData.code,
              maxGrade: formData.max_grade,
              totalGrade: formData.total_grade ?? false
            }
          ],
          {
            onSuccess: async () => {
              await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_TYPES] })
              addSuccessToast(`Rubric ${formData.rubric_type} has been successfully updated.`)
              handleClose()
            },
            onError: (error) => {
              addErrorToast(catchAxiosError(error))
            }
          }
        )
      } else {
        await createRubricType.mutateAsync(
          [
            organization,
            {
              order: formData.order,
              rubricType: formData.rubric_type,
              languageId: 0,
              rubricNameId: formData.rubric_name_id.value,
              code: formData.code,
              maxGrade: formData.max_grade,
              totalGrade: formData.total_grade ?? false
            }
          ],
          {
            onSuccess: async () => {
              await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_TYPES] })
              await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.RUBRIC_NAMES] })
              addSuccessToast(`Rubric ${formData.rubric_type} has been successfully created.`)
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
