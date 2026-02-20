import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useOrganization } from '@/hooks/useOrganization'
import { useDocumentStaticAttributeDataTypes } from '@/services/query/useDocumentStaticAttributeDataTypes'

export const AttributeDataTypeSelect = () => {
  const { organization } = useOrganization()
  const { data, isError, error, isPending } = useDocumentStaticAttributeDataTypes([organization])

  if (isError) return <ViewError error={error} />
  if (isPending) return <ViewLoadingSelect label />

  return (
    <FormSelect
      label={FORM_LABEL[FORM_FIELD.ATTRIBUTE_DATA_TYPE_ID]}
      name={FORM_FIELD.ATTRIBUTE_DATA_TYPE_ID}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.ATTRIBUTE_DATA_TYPE_ID]}
      required
      options={data.attributeDataTypesOptions}
      className="w-full"
      wrapperClass="space-y-2"
      isPopoverModal
    />
  )
}
