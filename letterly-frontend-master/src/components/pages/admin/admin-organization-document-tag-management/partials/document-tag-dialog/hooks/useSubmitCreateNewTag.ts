import { useOrganization } from '@/hooks/useOrganization'
import { DocumentTagFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateDocumentTagType } from '@/services/mutation/useCreateDocumentTagType'

export const useSubmitCreateNewTag = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createTag = useCreateDocumentTagType()

  const handleSubmit: SubmitHandler<DocumentTagFormData> = async (formData) => {
    await createTag.mutateAsync(
      [
        organization,
        {
          arrayValue: formData.arrayValue,
          attributeDataTypeId: formData.attributeDataTypeId?.id,
          documentTagName: formData.documentTagName,
          isRequired: formData.isRequired,
          documentTagTypeScopeId: formData.documentTagTypeScopeId?.id,
          fieldTypeId: formData.fieldTypeId.id,
          keywordValueId: formData.valueKeywordId?.id
          // values: formData.values
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.DOCUMENT_TAGS_TYPES] })
          addSuccessToast(`New Tag has been successfully created.`)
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
