import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useOrganization } from '@/hooks/useOrganization'
import { useFilters } from '@/services/query/useFilters'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'

export const AssignmentTypeSelect = () => {
  const { organization } = useOrganization()
  const { data, isPending, isError, error } = useFilters([{ organization }])

  if (isError) return <ViewError error={error} />
  if (isPending) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.ASSIGNMENT_TYPE]}
      name={FORM_FIELD.ASSIGNMENT_TYPE}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.ASSIGNMENT_TYPE]}
      required
      options={data?.assignmentTypeSelectOptions || []}
      className="w-full"
      wrapperClass="space-y-2"
    />
  )
}
