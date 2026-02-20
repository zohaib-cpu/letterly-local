import { useClass } from '@/services/query/useClass'
import { useClassId } from '@/hooks/useClassId'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'

/**
 * Shared hook to fetch class data with common hooks
 * @returns Class data, loading state, error state, and raw data
 */
export const useClassData = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { classId } = useClassId()

  const { data, isPending, isError, error } = useClass([
    classId,
    organization,
    {
      headers: parentHeaders
    }
  ])

  return {
    data,
    isPending,
    isError,
    error,
    rawData: data?.rawData,
    organization,
    classId,
    parentHeaders
  }
}
