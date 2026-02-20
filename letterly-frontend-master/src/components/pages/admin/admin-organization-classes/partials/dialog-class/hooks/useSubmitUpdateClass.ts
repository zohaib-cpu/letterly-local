import { useOrganization } from '@/hooks/useOrganization'
import { ClassAddNewFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { combineDateTime } from '@/utils/combine-date-time'
import { useUpdateClass } from '@/services/mutation/useUpdateClass'
import { ClassDto } from '@/services/LetterlyApi'
import { useCreateClassLinkDocument } from '@/services/mutation/useCreateClassLinkDocument'
import { queryClient } from '@/lib/query-client'
import { QUERY_INFINITE_KEY, QUERY_KEY } from '@/data/tanstack-key'
import { FORM_FIELD } from '../consts'
import { useInfiniteAdminCourses } from '@/services/infiniteQuery/useInfiniteAdminCourses'

export const useSubmitUpdateClass = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<ClassDto>()
  const { id } = dialogData
  const updateClass = useUpdateClass()
  const linkDocumentToClass = useCreateClassLinkDocument()

  // Fetch courses to determine class type
  const { data: coursesData } = useInfiniteAdminCourses([
    organization,
    {
      take: 100
    },
    {}
  ])

  const handleSubmit: SubmitHandler<ClassAddNewFormData> = async (formData) => {
    try {
      // Changed to single course select - previous multi-select code commented out below
      const courseId = formData.courses?.value ? Number(formData.courses.value) : null

      let isSubscriptionClass = false
      if (courseId && coursesData?.pages) {
        // Find selected course and check its program subscription status
        for (const page of coursesData.pages) {
          const courses = page.rawData?.data || []
          const selectedCourse = courses.find((course) => course.id === courseId)
          if (selectedCourse) {
            isSubscriptionClass = selectedCourse.program?.subscription === true
            break
          }
        }
      }

      // If no course selected, check existing class type
      if (courseId === null && dialogData?.isSubscriptionProgram !== undefined) {
        isSubscriptionClass = dialogData.isSubscriptionProgram
      }

      const isBootcampClass =
        !isSubscriptionClass && (courseId !== null || dialogData?.isSubscriptionProgram === false)

      // Previous multi-select code (commented out):
      // const courseIds = formData.courses
      //   ? formData.courses
      //       .filter((item) => item !== undefined && item !== null)
      //       .map((item) => Number(item.value))
      //   : []
      //
      // let isSubscriptionClass = false
      // if (courseIds.length > 0 && coursesData?.pages) {
      //   // Find selected courses and check their program subscription status
      //   for (const page of coursesData.pages) {
      //     const courses = page.rawData?.data || []
      //     for (const course of courses) {
      //       if (courseIds.includes(course.id)) {
      //         if (course.program?.subscription === true) {
      //           isSubscriptionClass = true
      //           break
      //         }
      //       }
      //     }
      //     if (isSubscriptionClass) break
      //   }
      // }
      //
      // // If no courses selected, check existing class type
      // if (courseIds.length === 0 && dialogData?.isSubscriptionProgram !== undefined) {
      //   isSubscriptionClass = dialogData.isSubscriptionProgram
      // }
      //
      // const isBootcampClass = !isSubscriptionClass && (courseIds.length > 0 || dialogData?.isSubscriptionProgram === false)

      // For bootcamp classes, dates are REQUIRED
      if (isBootcampClass) {
        const errors: string[] = []
        if (!formData.classStartDate) {
          errors.push('Class Start date is a required field')
        }
        if (!formData.classStartTime) {
          errors.push('Class Start time is a required field')
        }
        if (!formData.classEndDate) {
          errors.push('Class End date is a required field')
        }
        if (!formData.classEndTime) {
          errors.push('Class End time is a required field')
        }
        if (errors.length > 0) {
          addErrorToast(`Please fix the following errors:\n\n${errors.join('\n')}`)
          throw new Error('Missing required date fields for bootcamp class')
        }
      }

      const coachFilesSinglePartUpload = formData.classCoachFiles?.filesToUpload.filter(
        (el) => !el.documentId
      )
      const studentFilesSinglePartUpload = formData.classStudentFiles?.filesToUpload.filter(
        (el) => !el.documentId
      )

      // For subscription classes, dates are optional (database allows NULL)
      // For bootcamp classes, dates are required and should be provided
      const startAt =
        formData.classStartDate && formData.classStartTime
          ? combineDateTime(formData.classStartDate, formData.classStartTime)
          : isBootcampClass
            ? combineDateTime(new Date(), '00:00') // Fallback for bootcamp (should not happen due to validation above)
            : combineDateTime(
                formData.classStartDate || new Date(),
                formData.classStartTime || '00:00'
              )

      // endAt is optional in database - only include if provided
      // For bootcamp classes, this should always be provided (validated above)
      const endAt =
        formData.classEndDate && formData.classEndTime
          ? combineDateTime(formData.classEndDate, formData.classEndTime)
          : undefined

      const classData = await updateClass.mutateAsync([
        id,
        organization,
        {
          className: formData.className,
          startAt,
          ...(endAt && { endAt }),
          closed: formData.closed,
          active: formData.active,
          archived: formData.archived,
          isTemplate: formData.template,
          order: formData.order,
          // DocumentId is part of multipart, if sent here then there would be duplicates
          classCoachFiles: coachFilesSinglePartUpload,
          classStudentFiles: studentFilesSinglePartUpload,
          classCoachFilesFlags: coachFilesSinglePartUpload?.reduce(
            (acc, el, index) => {
              acc[index.toString()] = {
                isDownloadable: el.isDownloadable
              }
              return acc
            },
            {} as Record<string, { isDownloadable?: boolean }>
          ),
          classStudentFilesFlags: studentFilesSinglePartUpload?.reduce(
            (acc, el, index) => {
              acc[index.toString()] = {
                isDownloadable: el.isDownloadable
              }
              return acc
            },
            {} as Record<string, { isDownloadable?: boolean }>
          ),
          largePicture: formData.classLargePicture?.filesToUpload[0],
          smallPicture: formData.classSmallPicture?.filesToUpload[0],
          description: formData.description,
          // Handle coachId: only set if showInstructorOnByline is true (for subscription classes)
          ...(formData.showInstructorOnByline && formData.classCoach?.value
            ? { coachId: formData.classCoach.value }
            : { coachId: null }),
          ...(formData.rubric?.value
            ? { rubricNameId: formData.rubric.value }
            : { rubricNameId: null }),
          // Changed to single course - previous multi-select code commented out below
          // @ts-expect-error - TODO: workaround - issue with sending this as a array when this is multipart-form/data
          courseIds: courseId ? String(courseId) : null,
          // Previous multi-select code (commented out):
          // courseIds: courseIds.length > 0 ? courseIds.join(',') : null,
          // New fields from Phase 5.3
          ...(formData.classOverview !== undefined && { classOverview: formData.classOverview }),
          ...(formData.whatYoullLearn && formData.whatYoullLearn.length > 0
            ? { whatYoullLearn: formData.whatYoullLearn.filter((item) => item && item.trim()) }
            : formData.whatYoullLearn === null || formData.whatYoullLearn === undefined
              ? {}
              : { whatYoullLearn: [] }),
          ...(formData.showUpgradeToBootcamp && formData.relatedBootcampCourseId?.value
            ? { relatedBootcampCourseId: Number(formData.relatedBootcampCourseId.value) }
            : formData.showUpgradeToBootcamp === false
              ? { relatedBootcampCourseId: null }
              : {}),
          // bylineText: only set if showTextOnByline is true (for bootcamp classes)
          ...(formData.showTextOnByline && formData.bylineText
            ? { bylineText: formData.bylineText }
            : formData.showTextOnByline === false
              ? { bylineText: null }
              : {}),
          filesToRemove: [
            ...(formData.classCoachFiles?.filesToRemove || []),
            ...(formData.classStudentFiles?.filesToRemove || []),
            ...(formData.classLargePicture?.filesToRemove || []),
            ...(formData.classSmallPicture?.filesToRemove || [])
          ]
        }
      ])

      if (!classData) {
        throw new Error('Class data is missing!')
      }

      const coachFilesMultiPartUpload =
        formData.classCoachFiles?.filesToUpload.filter((el) => el.documentId) || []
      const studentFilesMultiPartUpload =
        formData.classStudentFiles?.filesToUpload.filter((el) => el.documentId) || []

      if (coachFilesMultiPartUpload.length > 0 || studentFilesMultiPartUpload.length > 0) {
        const linkRequests = [
          ...coachFilesMultiPartUpload.map((file) => ({
            classId: id,
            documentId: file.documentId as number,
            documentAccessPermissionId: file?.permissionType,
            isDownloadable: file?.isDownloadable
          })),
          ...studentFilesMultiPartUpload.map((file) => ({
            classId: id,
            documentId: file.documentId as number,
            documentAccessPermissionId: file?.permissionType,
            isDownloadable: file.isDownloadable
          }))
        ]

        await Promise.all(
          linkRequests.map((request) =>
            linkDocumentToClass.mutateAsync([id, organization, request])
          )
        )
      }

      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.CLASSES] })
      queryClient.resetQueries({
        queryKey: [QUERY_INFINITE_KEY.ADMIN_FILTERS_CLASSES]
      })
      addSuccessToast(`Class has been successfully updated.`)
      handleClose()
    } catch (error) {
      addErrorToast(catchAxiosError(error))
    }
  }

  return handleSubmit
}
