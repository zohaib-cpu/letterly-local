import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useOrganization } from '@/hooks/useOrganization'
import { useDocumentStaticTypeScopes } from '@/services/query/useDocumentStaticTypeScopes'

export const TypeScopesSelect = () => {
  const { organization } = useOrganization()
  const { data, isError, error, isPending } = useDocumentStaticTypeScopes([organization])

  if (isError) return <ViewError error={error} />
  if (isPending) return <ViewLoadingSelect label />

  return (
    <FormSelect
      label={FORM_LABEL[FORM_FIELD.TYPE_SCOPE]}
      name={FORM_FIELD.TYPE_SCOPE}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.TYPE_SCOPE]}
      required
      options={data.typeScopesOptions}
      className="w-full"
      wrapperClass="space-y-2"
      isPopoverModal
    />
  )
}
