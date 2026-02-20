import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { LessonDialogFormData } from '../types'
import { useCreateClassTopic } from '@/services/mutation/useCreateClassTopic'
import { urlParamsHelper } from '@/utils/url-param-helper'
import { useRouter } from 'next/navigation'
import { URL_PARAMS } from '@/data/url-params'

export const useSubmitCreateClassTopic = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const router = useRouter()
  const createClassTopic = useCreateClassTopic()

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
      const classTopicData = await createClassTopic.mutateAsync([
        organization,
        Number(classData.id),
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
          // File upload fields removed from UI - not included in payload
          ...(order ? { order: order } : {})
        }
      ])

      if (!classTopicData) {
        throw new Error('Class topic data is missing!')
      }

      addSuccessToast(`New Class Topic has been successfully created.`)
      handleClose()
      await queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.CLASS_TOPICS],
        refetchType: 'active'
      })
      await queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_CLASS_TOPICS]
      })

      // This param is being added both in /organization/lessons & /classes/class?classId={id}&classTopicId={id}. Probably bug
      if (classTopicData.data.id) {
        urlParamsHelper.updateUrl(
          [{ name: URL_PARAMS.CLASS_TOPIC_ID, value: String(classTopicData.data.id) }],
          router,
          true,
          {
            navigationType: 'replace',
            scroll: false
          }
        )
      }
    } catch (error) {
      addErrorToast(catchAxiosError(error))
    }
  }

  return handleSubmit
}
