import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { useOrganization } from '@/hooks/useOrganization'
import { useDocumentStaticKeywordTypes } from '@/services/query/useDocumentStaticKeywordTypes'

export const KeywordTypesSelect = () => {
  const { organization } = useOrganization()
  const { data, isError, error, isPending } = useDocumentStaticKeywordTypes([
    organization,
    {
      take: 50
    }
  ])

  if (isError) return <ViewError error={error} />
  if (isPending) return <ViewLoadingSelect label />

  return (
    <FormSelect
      label={FORM_LABEL[FORM_FIELD.VALUE_KEYWORD]}
      name={FORM_FIELD.VALUE_KEYWORD}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.VALUE_KEYWORD]}
      options={data.keywordTypesOptions}
      className="w-full"
      wrapperClass="space-y-2"
      isPopoverModal
    />
  )
}
