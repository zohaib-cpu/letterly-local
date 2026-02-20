import { PenIcon } from 'lucide-react'
import React, { Dispatch, SetStateAction, useState } from 'react'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../../consts'
import { useSubmitUpdateAddress } from '../hooks/useSubmitUpdateAddress'
import { SubmitButton } from '../../../../../../../common/form/components/form-btn-submit'
import { FormCheckbox } from '../../../../../../../common/form/components/form-checkbox'
import { ADDRESS_FORM_SCHEMA } from '../schemas'
import { SelectorCity } from './selector-city'
import { SelectorCountry } from './selector-country'
import { SelectorPostalCode } from './selector-postal-code'
import { SelectorStateProvince } from './selector-state-province'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FormProvider } from 'react-hook-form'
import { FormText } from '@/components/common/form/components/form-text'
import { cn } from '@/utils/cn'
import { UserProfileModel } from '@/services/models/UserProfileModel'

interface AddressInformationProps {
  street: UserProfileModel['rawData']['address1']
  isSameAsBillingAddress: UserProfileModel['rawData']['sameAsBillingAddress']
  stateProvinceOption: UserProfileModel['stateProvinceOption']
  postalCodeOption: UserProfileModel['postalCodeOption']
  cityOption: UserProfileModel['cityOption']
  countryOption: UserProfileModel['countryOption']
  isParentChildScope: boolean
  setSameAddress: Dispatch<SetStateAction<boolean | undefined>>
}

export const Address: React.FC<AddressInformationProps> = (props) => {
  const {
    setSameAddress,
    stateProvinceOption,
    postalCodeOption,
    cityOption,
    countryOption,
    street,
    isSameAsBillingAddress,
    isParentChildScope
  } = props

  const getFormValues = () => ({
    [FORM_FIELD.STREET]: street || '',
    [FORM_FIELD.STATE_PROVINCE]: stateProvinceOption,
    [FORM_FIELD.CITY]: cityOption,
    [FORM_FIELD.COUNTRY]: countryOption,
    [FORM_FIELD.POSTAL_CODE]: postalCodeOption,
    [FORM_FIELD.SAME_AS_BILLING_ADDRESS]: isSameAsBillingAddress
  })

  const [editMode, setEditMode] = useState(false)

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: getFormValues()
    },
    ADDRESS_FORM_SCHEMA
  )

  const { handleSubmit } = useSubmitUpdateAddress(form, setEditMode)

  const toggleEditMode = () => {
    form.reset(getFormValues())
    setSameAddress((prev) => isSameAsBillingAddress ?? prev)
    setEditMode(!editMode)
  }

  return (
    <Card
      className={cn('mb-6 p-4 rounded-lg', {
        'border-2 border-primary': editMode
      })}
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium">Address Information</CardTitle>
        <Button variant="ghost" disabled={isParentChildScope} onClick={toggleEditMode}>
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
                  label={FORM_LABEL[FORM_FIELD.SAME_AS_BILLING_ADDRESS]}
                  wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
                  onCheckedChange={(checked) => {
                    setSameAddress(checked)
                  }}
                  disabled={!editMode}
                />
              </div>
              <SelectorCountry editMode={editMode} />
              <SelectorStateProvince editMode={editMode} />
              <SelectorCity editMode={editMode} />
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
