import { FormSelect } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { useOrganization } from '@/hooks/useOrganization'
import { useFilters } from '@/services/query/useFilters'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { ViewError } from '@/components/common/view-error/view-error'

export const SelectLessonPublicationType = () => {
  const { organization } = useOrganization()
  const {
    data: dataFilters,
    isPending: isPendingFilters,
    isError: isErrorFilters,
    error: errorFilters
  } = useFilters([{ organization }])

  if (isErrorFilters) return <ViewError error={errorFilters} />
  if (isPendingFilters) return <ViewLoadingSelect label />

  return (
    <FormSelect
      label={FORM_LABEL[FORM_FIELD.PUBLICATION_TYPE]}
      name={FORM_FIELD.PUBLICATION_TYPE}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.PUBLICATION_TYPE]}
      required
      options={dataFilters.publicationTypeSelectOptions}
      className="w-full"
      wrapperClass="space-y-2"
    />
  )
}
