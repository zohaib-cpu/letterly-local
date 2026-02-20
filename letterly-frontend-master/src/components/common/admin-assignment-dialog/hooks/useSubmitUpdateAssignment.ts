import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { combineDateTime } from '@/utils/combine-date-time'
import { QUERY_KEY } from '@/data/tanstack-key'
import { AssignmentDialogFormData } from '../types'
import { useUpdateAssignment } from '@/services/mutation/useUpdateAssignment'
import { AssignmentDto } from '@/services/LetterlyApi'
import { FORM_FIELD } from '../consts'
import { useCreateAssignmentLinkDocument } from '@/services/mutation/useCreateAssignmentLinkDocument'
import { richTextToString, isRichTextEmpty } from '../utils/rich-text-converter'

export const useSubmitUpdateAssignment = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<AssignmentDto>()
  const { id } = dialogData
  const updateAssignment = useUpdateAssignment()
  const linkDocumentToAssignment = useCreateAssignmentLinkDocument()

  const handleSubmit: SubmitHandler<AssignmentDialogFormData> = async (formData) => {
    try {
      const { class: classData, class_topic } = formData

      // Validate required fields to prevent NaN errors
      if (!classData?.id) {
        addErrorToast('Please select a class')
        return
      }

      if (!class_topic?.id) {
        addErrorToast('Please select a class topic')
        return
      }

      const tagFilesObject: Record<string, File> = {}

      const filteredDocumentTags = formData?.documentTags?.filter((tag: any) => {
        const isFileTag =
          tag.metaDataValue &&
          Object.prototype.hasOwnProperty.call(tag.metaDataValue, 'filesToUpload')

        if (isFileTag) {
          if (tag.metaDataValue.filesToUpload && tag.metaDataValue.filesToUpload.length) {
            const key = `${FORM_FIELD.DOCUMENT_TAGS}[${tag.documentTagTypeId}]`
            tagFilesObject[key] = tag.metaDataValue.filesToUpload[0]
            return true
          }
          return false
        }
        return true
      })

      formData?.documentTags?.forEach((tag: any) => {
        if (tag.metaDataValue?.filesToUpload?.[0]) {
          const key = `${FORM_FIELD.DOCUMENT_TAGS}[${tag.documentTagTypeId}]`
          tagFilesObject[key] = tag.metaDataValue.filesToUpload[0]
        }
      })

      const tagFilesToRemove =
        formData?.documentTags?.reduce<number[]>((acc, tag: any) => {
          const filesToRemove = tag.metaDataValue?.filesToRemove ?? []
          return [...acc, ...filesToRemove]
        }, []) ?? []

      const coachFilesSinglePartUpload = formData.coach_files?.filesToUpload.filter(
        (el) => !el.documentId
      )
      const studentFilesSinglePartUpload = formData.student_files?.filesToUpload.filter(
        (el) => !el.documentId
      )

      const assignmentData = await updateAssignment.mutateAsync(
        [
          id,
          organization,
          Number(classData.id),
          Number(class_topic.id),
          {
            assignmentName: formData.title,
            assignmentTypeId: Number(formData.assignment_type.id),
            classTopicId: Number(class_topic.id),
            coachFiles: coachFilesSinglePartUpload,
            studentFiles: studentFilesSinglePartUpload,
            coachFilesFlags: coachFilesSinglePartUpload?.reduce(
              (acc, el, index) => {
                acc[index.toString()] = {
                  isDownloadable: el.isDownloadable
                }
                return acc
              },
              {} as Record<string, { isDownloadable?: boolean }>
            ),
            studentFilesFlags: studentFilesSinglePartUpload?.reduce(
              (acc, el, index) => {
                acc[index.toString()] = {
                  isDownloadable: el.isDownloadable
                }
                return acc
              },
              {} as Record<string, { isDownloadable?: boolean }>
            ),
            dueDate: combineDateTime(formData.due_date, formData.due_date_time),
            assignmentClassificationId: Number(formData.assignment_classification.id),
            readingDifficultyLevelId: Number(formData.difficulty_level.id),
            assignmentDescription: isRichTextEmpty(formData.description as any)
              ? undefined
              : richTextToString(formData.description as any),
            assignmentInstructions: isRichTextEmpty(formData.instructions as any)
              ? undefined
              : richTextToString(formData.instructions as any),
            essayWordLimitMin: Number(formData.essay_word_limit_min) ?? undefined,
            essayWordLimitMax: Number(formData.essay_word_limit_max) ?? undefined,
            turnAroundTime: formData.turn_around_time ?? 1,
            maxRounds: Number(formData.total_rounds?.value ?? '1'),
            order: formData.order,
            publishingAllowed: formData.publishing_allowed,
            // @ts-expect-error - without [] the data is sent in the wrong format (the same situation happened with sub)
            documentTags: [filteredDocumentTags],
            active: formData.assignment_active,
            isFree: formData.is_free ?? false,
            ...(formData.rubric?.value
              ? { rubricNameId: formData.rubric.value }
              : { rubricNameId: null }),
            ...tagFilesObject,
            filesToRemove: [
              ...(formData.student_files?.filesToRemove || []),
              ...(formData.coach_files?.filesToRemove || []),
              ...tagFilesToRemove
            ]
          }
        ],
        {
          onSuccess: () => {}
        }
      )

      if (!assignmentData) {
        throw new Error('Assignment data is missing!')
      }

      const coachFilesMultiPartUpload =
        formData.coach_files?.filesToUpload.filter((el) => el.documentId) || []
      const studentFilesMultiPartUpload =
        formData.student_files?.filesToUpload.filter((el) => el.documentId) || []

      if (coachFilesMultiPartUpload.length > 0 || studentFilesMultiPartUpload.length > 0) {
        const linkRequests = [
          ...coachFilesMultiPartUpload.map((file) => ({
            classId: classData.id,
            documentId: file.documentId as number,
            documentAccessPermissionId: file?.permissionType,
            isDownloadable: file?.isDownloadable
          })),
          ...studentFilesMultiPartUpload.map((file) => ({
            classId: classData.id,
            documentId: file.documentId as number,
            documentAccessPermissionId: file?.permissionType,
            isDownloadable: file.isDownloadable
          }))
        ]

        await Promise.all(
          linkRequests.map((request) =>
            linkDocumentToAssignment.mutateAsync([
              id,
              organization,
              classData.id,
              class_topic.id,
              request
            ])
          )
        )
      }

      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS] })
      // Invalidate specific assignment-by-id so the next Edit fetches fresh data
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ASSIGNMENT_BY_ID, String(id)] })

      // Specifically invalidate queries for the specific class and classTopic
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS, organization, classData.id, class_topic.id]
      })

      addSuccessToast(`Assignment has been successfully updated.`)
      handleClose()
    } catch (error) {
      addErrorToast(catchAxiosError(error))
    }
  }

  return handleSubmit
}
