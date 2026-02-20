import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { combineDateTime } from '@/utils/combine-date-time'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateAssignment } from '@/services/mutation/useCreateAssignment'
import { AssignmentDialogFormData } from '../types'
import { FORM_FIELD } from '../consts'
import { useCreateAssignmentLinkDocument } from '@/services/mutation/useCreateAssignmentLinkDocument'
import { richTextToString, isRichTextEmpty } from '../utils/rich-text-converter'
import { useHighlightedAssignments } from '@/context/highlighted-assignments-provider'

export const useSubmitCreateAssignment = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createAssignment = useCreateAssignment()
  const linkDocumentToAssignment = useCreateAssignmentLinkDocument()
  const { highlightAssignment } = useHighlightedAssignments()

  const handleSubmit: SubmitHandler<AssignmentDialogFormData> = async (formData) => {
    const { class: classData, class_topic } = formData

    try {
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
          if (tag.metaDataValue.filesToUpload.length) {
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

      const coachFilesSinglePartUpload = formData.coach_files?.filesToUpload.filter(
        (el) => !el.documentId
      )
      const studentFilesSinglePartUpload = formData.student_files?.filesToUpload.filter(
        (el) => !el.documentId
      )

      // Validate assignment_type before accessing its properties
      if (!formData.assignment_type?.id) {
        addErrorToast('Please select an assignment type')
        return
      }

      if (!formData.assignment_classification?.id) {
        addErrorToast('Please select an assignment classification')
        return
      }

      if (!formData.difficulty_level?.id) {
        addErrorToast('Please select a difficulty level')
        return
      }

      // Check if it's a lesson type
      const isLessonType =
        formData.assignment_type?.label?.toLowerCase().includes('lesson') || false

      // For lesson type, use default values if not provided
      const turnAroundTime = formData.turn_around_time ?? (isLessonType ? 1 : undefined)
      const totalRounds = formData.total_rounds?.value ?? (isLessonType ? '1' : undefined)

      if (!isLessonType && !totalRounds) {
        addErrorToast('Please select total rounds')
        return
      }

      const assignmentData = await createAssignment.mutateAsync([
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
            ? ''
            : richTextToString(formData.instructions as any),
          turnAroundTime: turnAroundTime ?? 1,
          maxRounds: Number(totalRounds ?? '1'),
          essayWordLimitMin: Number(formData.essay_word_limit_min) ?? undefined,
          essayWordLimitMax: Number(formData.essay_word_limit_max) ?? undefined,
          order: formData.order,
          publishingAllowed: formData.publishing_allowed,
          // @ts-expect-error - without [] the data is sent in the wrong format (the same situation happened with sub)
          documentTags: [filteredDocumentTags],
          active: formData.assignment_active,
          isFree: formData.is_free ?? false,
          ...(formData.rubric?.value ? { rubricNameId: formData.rubric.value } : {}),
          ...tagFilesObject
        }
      ])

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
              assignmentData.data.id,
              organization,
              classData.id,
              class_topic.id,
              request
            ])
          )
        )
      }

      // Invalidate all assignment-related queries to ensure CLASS page updates
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS] })

      // Specifically invalidate queries for the specific class and classTopic
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS, organization, classData.id, class_topic.id]
      })

      // Highlight the newly created assignment
      if (assignmentData.data.id) {
        highlightAssignment(assignmentData.data.id)
      }

      addSuccessToast(`Assignment has been successfully created.`)
      handleClose()
    } catch (error) {
      addErrorToast(catchAxiosError(error))
    }
  }

  return handleSubmit
}
