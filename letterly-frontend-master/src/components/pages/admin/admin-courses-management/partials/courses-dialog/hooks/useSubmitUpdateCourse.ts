import { useOrganization } from '@/hooks/useOrganization'
import { CourseFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { CourseDto } from '@/services/LetterlyApi'
import { useUpdateAdminCourse } from '@/services/mutation/useUpdateAdminCourse'
import { getEnglishLanguageId } from '@/utils/get-english-language-id'
import { useInfiniteAdminPrograms } from '@/services/infiniteQuery/useInfiniteAdminPrograms'

export const useSubmitUpdateCourse = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast, addInfoToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<CourseDto>()
  const {
    id,
    courseName,
    subscription,
    costUSD,
    language,
    active,
    program,
    purchasable,
    classCourses,
    order
  } = dialogData
  const updateCourse = useUpdateAdminCourse()

  // Fetch programs to get subscription status for selected program
  const { data: programsData } = useInfiniteAdminPrograms([organization, { take: 100 }, {}])

  const handleSubmit: SubmitHandler<CourseFormData> = async (formData) => {
    const newClassIds = formData.class_ids
      ? formData.class_ids
          .filter((item) => item !== undefined && item !== null)
          .map((item) => Number(item.value))
      : []

    const currentClassIds = classCourses
      ? classCourses.map((classCourse) => classCourse.class.id)
      : []

    const haveSameValues = (arr1: number[], arr2: number[]) => {
      if (arr1.length !== arr2.length) return false
      const sortedArr1 = [...arr1].sort((a, b) => a - b)
      const sortedArr2 = [...arr2].sort((a, b) => a - b)
      return sortedArr1.every((val, idx) => val === sortedArr2[idx])
    }

    const classIdsChanged = !haveSameValues(currentClassIds, newClassIds)

    // Get English language ID (default language) - language field is hidden
    const englishLanguageId = await getEnglishLanguageId()

    // Find selected program to check subscription status
    let isSubscriptionProgram = false
    if (formData.program?.value && programsData?.pages) {
      for (const page of programsData.pages) {
        const selectedProgram = page.rawData?.data?.find(
          (p: any) => p.id === formData.program.value
        )
        if (selectedProgram) {
          isSubscriptionProgram = selectedProgram.subscription ?? false
          break
        }
      }
    } else if (program?.id && programsData?.pages) {
      // Fallback to existing program if form program not set
      for (const page of programsData.pages) {
        const existingProgram = page.rawData?.data?.find((p: any) => p.id === program.id)
        if (existingProgram) {
          isSubscriptionProgram = existingProgram.subscription ?? false
          break
        }
      }
    }

    // Determine costUSD: 0 for subscription programs, use form value for bootcamp programs
    const finalCostUSD = isSubscriptionProgram ? 0 : (formData.cost_usd ?? costUSD ?? 0)

    // Subscription automatically inherits from program - subscription toggle is hidden
    const finalSubscription = isSubscriptionProgram

    const updatePayload: any = {
      ...(formData.order !== order ? { order: formData.order } : {}),
      ...(formData.active !== active ? { active: formData.active } : {}),
      ...(formData.course_name !== courseName ? { courseName: formData.course_name } : {}),
      ...(formData.purchasable !== purchasable ? { purchasable: formData.purchasable } : {}),
      ...((formData.program?.value || null) !== (program?.id || null)
        ? { programId: formData.program?.value || undefined }
        : {}),
      ...(classIdsChanged ? { classIds: newClassIds } : {})
    }

    // Update subscription if it changed (inherits from program)
    if (finalSubscription !== subscription) {
      updatePayload.subscription = finalSubscription
    }

    // Update costUSD if it changed
    if (finalCostUSD !== costUSD) {
      updatePayload.costUSD = finalCostUSD
    }

    // Ensure language is set to English if not already set (hidden field)
    if (englishLanguageId && (!language?.id || language.id !== englishLanguageId)) {
      updatePayload.language = englishLanguageId
    }

    const hasChanges = Object.keys(updatePayload).length > 0

    if (hasChanges) {
      try {
        await updateCourse.mutateAsync([id, organization, updatePayload], {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_COURSES] })
            addSuccessToast(`Course has been successfully updated.`)
            handleClose()
          }
        })
      } catch (error) {
        addErrorToast(catchAxiosError(error))
      }
    } else {
      addInfoToast(`No changes detected. Course data remains the same.`)
      handleClose()
    }
  }

  return handleSubmit
}
