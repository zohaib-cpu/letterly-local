import { useWatch, useFormContext } from 'react-hook-form'
import { useInfiniteAdminPrograms } from '@/services/infiniteQuery/useInfiniteAdminPrograms'
import { useOrganization } from '@/hooks/useOrganization'
import { useMemo } from 'react'
import { FORM_FIELD } from '../consts'
import { Option } from '@/components/common/form/components/form-select'

/**
 * Hook to get the selected program's details including subscription status
 * Must be used within a FormProvider context to access form state
 * @returns Object with selectedProgram, isSubscriptionProgram, and isBootcampProgram
 */
export const useSelectedProgramDetails = () => {
  const { organization } = useOrganization()
  const form = useFormContext()
  const selectedProgram = useWatch({ control: form.control, name: FORM_FIELD.PROGRAM }) as
    | Option
    | undefined

  // Fetch all programs to find the selected one
  const { data: programsData } = useInfiniteAdminPrograms([
    organization,
    {
      take: 100 // Get enough programs to find the selected one
    },
    {}
  ])

  const selectedProgramDetails = useMemo(() => {
    if (!selectedProgram?.value || !programsData?.pages) {
      return null
    }

    // Find the program in the cached data by matching the selected program ID
    for (const page of programsData.pages) {
      const program = page.rawData?.data?.find((p: any) => p.id === selectedProgram.value)
      if (program) {
        return program
      }
    }

    return null
  }, [selectedProgram, programsData])

  const isSubscriptionProgram = selectedProgramDetails?.subscription ?? false
  const isBootcampProgram = !isSubscriptionProgram

  return {
    selectedProgram: selectedProgramDetails,
    isSubscriptionProgram,
    isBootcampProgram
  }
}
