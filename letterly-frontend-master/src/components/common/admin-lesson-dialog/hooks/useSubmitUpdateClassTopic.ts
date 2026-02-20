import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { LessonDialogFormData } from '../types'
import { useUpdateClassTopic } from '@/services/mutation/useUpdateClassTopic'
import { ClassTopicDto } from '@/services/LetterlyApi'

export const useSubmitUpdateClassTopic = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<ClassTopicDto>()
  const { id, class: oldClassData } = dialogData
  const updateClassTopic = useUpdateClassTopic()

  const handleSubmit: SubmitHandler<LessonDialogFormData> = async (formData) => {
    const {
      class: classData,
      lessonDescription,
      lessonName,
      publicationType,
      active,
      order
    } = formData

    try {
      const classTopicData = await updateClassTopic.mutateAsync([
        String(id),
        organization,
        Number(oldClassData.id),
        {
          classId: Number(classData?.id),
          description: lessonDescription && lessonDescription.trim() ? lessonDescription : null,
          title: lessonName,
          publicationTypeId: Number(publicationType?.id),
          active: active ?? true,
          closed: false, // Default: false (removed from UI)
          archive: false, // Default: false (removed from UI)
          coachId: null, // Default: null (removed from UI)
          rubricNameId: null, // Default: null (removed from UI)
          order: order,
          // File upload fields removed from UI - not included in payload
          filesToRemove: [] // No files to remove since file uploads are removed
        }
      ])

      if (!classTopicData) {
        throw new Error('Class topic data is missing!')
      }

      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_CLASS_TOPICS] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.CLASS_TOPICS] })
      addSuccessToast(`Class Topic has been successfully updated.`)
      handleClose()
    } catch (error) {
      addErrorToast(catchAxiosError(error))
    }
  }

  return handleSubmit
}
