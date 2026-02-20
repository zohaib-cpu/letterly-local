import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useOrganization } from '@/hooks/useOrganization'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useRubricNames } from '@/services/query/useRubricNames'

// TODO: infinity tu?
export const RubricNameSelect = () => {
  const { organization } = useOrganization()
  const { data, isPending, isError, error } = useRubricNames([
    organization,
    {
      take: 50
    }
  ])

  if (isError) return <ViewError error={error} />
  if (isPending) return <ViewLoadingSelect label />

  return (
    <FormSelect
      isPopoverModal
      label={FORM_LABEL[FORM_FIELD.RUBRIC]}
      name={FORM_FIELD.RUBRIC}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.RUBRIC]}
      options={data.rubricNamesSelectOptions}
      className="w-full"
      wrapperClass="space-y-2"
    />
  )
}
