import { FormSelect } from '../../../../../../../common/form/components/form-select'
import { ViewLoadingSelect } from '../../../../../../../common/view-loading/view-loading-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../../consts'
import { ViewError } from '../../../../../../../common/view-error/view-error'
import { useCountries } from '../../../../../../../../services/query/useCountries'
import { useFormContext } from 'react-hook-form'

export const SelectorCountry: React.FC<{ editMode: boolean }> = (props) => {
  const { editMode } = props
  const { data, isPending, isError, error } = useCountries([])
  const { setValue } = useFormContext()

  const handleCountryChange = () => {
    setValue(FORM_FIELD.CITY, null)
    setValue(FORM_FIELD.POSTAL_CODE, null)
    setValue(FORM_FIELD.STATE_PROVINCE, null)
  }

  if (isError) return <ViewError error={error} />
  if (isPending) return <ViewLoadingSelect />

  return (
    <FormSelect
      label={FORM_LABEL[FORM_FIELD.COUNTRY]}
      name={FORM_FIELD.COUNTRY}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.COUNTRY]}
      {...(editMode && { required: true })}
      options={data.countriesSelectOptions}
      customOnChange={handleCountryChange}
      disabled={!editMode}
      className="w-full"
      wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
    />
  )
}
