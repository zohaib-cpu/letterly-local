import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD } from '../consts'
import { useOrganization } from '@/hooks/useOrganization'
import { useFilters } from '@/services/query/useFilters'

export const RelationshipSelect = () => {
  const { organization } = useOrganization()
  const { data, isError, isPending, error } = useFilters([{ organization }])

  if (isError) return <ViewError error={error} />
  if (isPending) return <ViewLoadingSelect label />

  return (
    <FormSelect
      label="Relationship"
      name={FORM_FIELD.RELATIONSHIP}
      placeholder="Select Relationship"
      options={data.userLinkTypesParentsGuardianStudentSelectOptions}
      className="w-full"
      wrapperClass="space-y-2"
      required
    />
  )
}
