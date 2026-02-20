import { useOrganization } from '@/hooks/useOrganization'
import { CourseFormData } from '../types'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useCreateAdminCourse } from '@/services/mutation/useCreateAdminCourse'
import { getEnglishLanguageId } from '@/utils/get-english-language-id'
import { useInfiniteAdminPrograms } from '@/services/infiniteQuery/useInfiniteAdminPrograms'

export const useSubmitCreateCourse = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose } = useDialogContext()
  const createCourse = useCreateAdminCourse()

  // Fetch programs to get subscription status for selected program
  const { data: programsData } = useInfiniteAdminPrograms([organization, { take: 100 }, {}])

  const handleSubmit: SubmitHandler<CourseFormData> = async (formData) => {
    const { cost_usd, course_name, order, active, program, purchasable, class_ids } = formData

    const classIds = class_ids
      ? class_ids
          .filter((item) => item !== undefined && item !== null)
          .map((item) => Number(item.value))
      : null

    // Get English language ID (default language) - language field is hidden
    const englishLanguageId = await getEnglishLanguageId()

    // Find selected program to check subscription status
    let isSubscriptionProgram = false
    if (program?.value && programsData?.pages) {
      for (const page of programsData.pages) {
        const selectedProgram = page.rawData?.data?.find((p: any) => p.id === program.value)
        if (selectedProgram) {
          isSubscriptionProgram = selectedProgram.subscription ?? false
          break
        }
      }
    }

    // Set costUSD: 0 for subscription programs, use form value for bootcamp programs
    const finalCostUSD = isSubscriptionProgram ? 0 : (cost_usd ?? 0)

    // Subscription automatically inherits from program - subscription toggle is hidden
    const finalSubscription = isSubscriptionProgram

    await createCourse.mutateAsync(
      [
        organization,
        {
          active: active,
          courseName: course_name,
          programId: program.value,
          purchasable: purchasable,
          classIds: classIds,
          costUSD: finalCostUSD,
          subscription: finalSubscription,
          order: order,
          ...(englishLanguageId && { languageId: englishLanguageId }) // Hidden field - automatically set to English
          // Subscription date fields are hidden and not mandatory, so we don't include them
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_COURSES] })
          addSuccessToast(`New Course has been successfully created.`)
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
