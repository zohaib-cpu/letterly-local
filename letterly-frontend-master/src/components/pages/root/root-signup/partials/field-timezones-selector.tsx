import { useTimezones } from '@/services/query/useTimezones'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FormSelect } from '@/components/common/form/components/form-select'
import {
  FORM_FIELD,
  FORM_LABEL,
  FORM_PLACEHOLDER
} from '@/components/pages/root/root-signup/consts'

export const FieldTimezonesSelector = () => {
  const { data, isPending, isError, error } = useTimezones([])

  if (isPending) {
    return <ViewLoadingSelect />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <FormSelect
      name={FORM_FIELD.TIMEZONES}
      options={data.selectOptions}
      label={FORM_LABEL[FORM_FIELD.TIMEZONES]}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.TIMEZONES]}
      className="w-full"
      required
    />
  )
}
