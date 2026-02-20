import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentId } from '@/hooks/useStudentId'
import { useAdminSpecificStudent } from '@/services/query/useAdminSpecificStudent'
import { Dispatch, SetStateAction, useState } from 'react'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { ADDRESS_FORM_SCHEMA } from '../schemas'
import { useSubmitUpdateAddress } from '../hooks/useSubmitUpdateAddress'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormCheckbox } from '@/components/common/form/components/form-checkbox'
import { FormText } from '@/components/common/form/components/form-text'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { GetUserDto } from '@/services/LetterlyApi'
import { PenIcon } from 'lucide-react'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { ViewLoadingVerificationBox } from '@/components/common/view-loading/view-loading-verification-box'
import { ViewError } from '@/components/common/view-error/view-error'
import { cn } from '@/utils/cn'
import { SelectorCountry } from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-address-details/partials/selector-country'
import { SelectorCity } from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-address-details/partials/selector-city'
import { SelectorStateProvince } from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-address-details/partials/selector-state-province'
import { SelectorPostalCode } from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-address-details/partials/selector-postal-code'

interface AddressInformationProps extends GetUserDto {
  setSameAddress: Dispatch<SetStateAction<boolean>>
}

export const Address: React.FC<AddressInformationProps> = (props) => {
  const { organization } = useOrganization()
  const { studentId } = useStudentId()

  const { setSameAddress } = props

  const { data, isPending, isError, error } = useAdminSpecificStudent([
    String(studentId),
    organization
  ])
  const [editMode, setEditMode] = useState(false)

  const getFormValues = () => ({
    [FORM_FIELD.STREET]: data?.rawData.address1 || '',
    [FORM_FIELD.SAME_AS_BILLING_ADDRESS]: data?.rawData.sameAsBillingAddress,
    [FORM_FIELD.STATE_PROVINCE]: data?.studentStateProvinceOption,
    [FORM_FIELD.CITY]: data?.studentCityOption,
    [FORM_FIELD.COUNTRY]: data?.studentCountryOption,
    [FORM_FIELD.POSTAL_CODE]: data?.studentPostalCodeOption
  })

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: getFormValues()
    },
    ADDRESS_FORM_SCHEMA
  )

  const { handleSubmit } = useSubmitUpdateAddress(form, studentId, setEditMode)

  const toggleEditMode = () => {
    setEditMode(!editMode)
    form.reset(getFormValues())
  }

  if (isPending) {
    return <ViewLoadingVerificationBox />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <Card className={cn('p-4 rounded-lg', editMode && 'border-2 border-primary')}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium">Address Information</CardTitle>
        <Button variant="ghost" onClick={toggleEditMode}>
          <PenIcon className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <FormCheckbox
                  name={FORM_FIELD.SAME_AS_BILLING_ADDRESS}
                  label="Use same billing address"
                  wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
                  onCheckedChange={(checked) => {
                    setSameAddress(checked)
                  }}
                  disabled={!editMode}
                />
              </div>
              <SelectorCountry editMode={editMode} />
              <SelectorCity editMode={editMode} />
              <SelectorStateProvince editMode={editMode} />
              <SelectorPostalCode editMode={editMode} />
              <FormText
                name={FORM_FIELD.STREET}
                label={FORM_LABEL[FORM_FIELD.STREET]}
                placeholder={FORM_PLACEHOLDER[FORM_FIELD.STREET]}
                {...(editMode && { required: true })}
                className="w-full"
                wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
                variant={'form'}
                disabled={!editMode}
              />
            </div>
            {editMode && (
              <div className="flex justify-end space-x-2 mt-4">
                <Button variant="outlined" onClick={toggleEditMode}>
                  Close
                </Button>
                <SubmitButton className="bg-primary text-white"> Save</SubmitButton>
              </div>
            )}
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  )
}
