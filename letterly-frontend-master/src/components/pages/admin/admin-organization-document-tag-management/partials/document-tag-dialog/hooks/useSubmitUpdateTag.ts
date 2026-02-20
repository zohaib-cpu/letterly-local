import { useOrganization } from '@/hooks/useOrganization'
import { DocumentTagFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { ClassDto } from '@/services/LetterlyApi'
import { useUpdateDocumentTagType } from '@/services/mutation/useUpdateDocumentTagType'

export const useSubmitUpdateTag = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<ClassDto>()
  const { id } = dialogData
  const updateTag = useUpdateDocumentTagType()

  const handleSubmit: SubmitHandler<DocumentTagFormData> = async (formData) => {
    await updateTag.mutateAsync(
      [
        id,
        organization,
        {
          arrayValue: formData.arrayValue,
          attributeDataTypeId: formData.attributeDataTypeId?.id,
          documentTagName: formData.documentTagName,
          isRequired: formData.isRequired,
          documentTagTypeScopeId: formData.documentTagTypeScopeId?.id,
          fieldTypeId: formData.fieldTypeId.id,
          keywordValueId: formData.valueKeywordId?.id,
          arrayValues: formData.values?.map((value) => ({
            ...(value.id && { id: value.id }),
            label: value.label
          }))
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.DOCUMENT_TAGS_TYPES] })
          addSuccessToast(`Tag has been successfully updated.`)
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
