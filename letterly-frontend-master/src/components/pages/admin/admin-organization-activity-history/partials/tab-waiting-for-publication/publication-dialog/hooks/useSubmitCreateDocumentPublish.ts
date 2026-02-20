import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { AssignmentDto } from '@/services/LetterlyApi'
import { PublicationDialogFormData } from '../types'
import { useCreateDocumentPublish } from '@/services/mutation/useCreateDocumentPublish'

export const useSubmitCreateDocumentPublish = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<AssignmentDto>()
  const { id } = dialogData
  const createPublication = useCreateDocumentPublish()

  const handleSubmit: SubmitHandler<PublicationDialogFormData> = async (formData) => {
    const tagFilesObject: Record<string, File> = {}

    formData?.publicationTags?.forEach((tag: any) => {
      if (tag.metaDataValue?.filesToUpload?.[0]) {
        const key = `documentTags[${tag.documentTagTypeId}]`
        tagFilesObject[key] = tag.metaDataValue.filesToUpload[0]
      }
    })

    const bodyFormData = new FormData()
    bodyFormData.append('documentLinkIdTypeId', '4')

    const allTags = [...(formData.publicationTags || []), ...(formData.assignmentTags || [])]

    bodyFormData.append('documentTags', JSON.stringify(allTags))

    Object.entries(tagFilesObject).forEach(([key, file]) => {
      bodyFormData.append(key, file)
    })

    await createPublication.mutateAsync(
      [
        id,
        organization,
        // @ts-expect-error - TODO - check this types?
        bodyFormData
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ALL_SUBMISSIONS] })
          addSuccessToast(`Publication has been successfully created.`)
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
