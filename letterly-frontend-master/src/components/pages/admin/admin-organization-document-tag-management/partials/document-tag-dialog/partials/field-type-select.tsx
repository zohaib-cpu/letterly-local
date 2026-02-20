import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useOrganization } from '@/hooks/useOrganization'
import { useDocumentStaticFieldTypes } from '@/services/query/useDocumentStaticFieldTypes'

export const FieldTypeSelect = () => {
  const { organization } = useOrganization()
  const { data, isError, error, isPending } = useDocumentStaticFieldTypes([organization])

  if (isError) return <ViewError error={error} />
  if (isPending) return <ViewLoadingSelect label />

  return (
    <FormSelect
      label={FORM_LABEL[FORM_FIELD.FIELD_TYPE]}
      name={FORM_FIELD.FIELD_TYPE}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.FIELD_TYPE]}
      required
      options={data.fieldTypesOptions}
      className="w-full"
      wrapperClass="space-y-2"
      isPopoverModal
    />
  )
}
