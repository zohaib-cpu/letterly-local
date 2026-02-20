import { Form as FormProvider } from '../../../../../../../ui/form'
import { Button } from '../../../../../../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../../../ui/card'
import { PenIcon } from 'lucide-react'
import React, { useState } from 'react'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../../consts'

import { SubmitButton } from '../../../../../../../common/form/components/form-btn-submit'
import { useSubmitUpdateBillingAddress } from '../hooks/useSubmitUpdateBillingAddress'
import { ADDRESS_FORM_SCHEMA } from '../schemas'
import { SelectorCity } from './selector-city'
import { SelectorCountry } from './selector-country'
import { SelectorPostalCode } from './selector-postal-code'
import { SelectorStateProvince } from './selector-state-province'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormText } from '@/components/common/form/components/form-text'
import { cn } from '@/utils/cn'
import { UserProfileModel } from '@/services/models/UserProfileModel'

interface BillingAddressInformationProps {
  billingStreet: UserProfileModel['rawData']['billingAddress1']
  billingStateProvinceOption: UserProfileModel['billingStateProvinceOption']
  billingCityOption: UserProfileModel['billingCityOption']
  billingCountryOption: UserProfileModel['billingCountryOption']
  billingPostalCodeOption: UserProfileModel['billingPostalCodeOption']
  isParentChildScope: boolean
}

export const BillingAddress: React.FC<BillingAddressInformationProps> = (props) => {
  const {
    billingStateProvinceOption,
    billingCityOption,
    billingCountryOption,
    billingPostalCodeOption,
    billingStreet,
    isParentChildScope
  } = props

  const getFormValues = () => ({
    [FORM_FIELD.STREET]: billingStreet || '',
    [FORM_FIELD.STATE_PROVINCE]: billingStateProvinceOption,
    [FORM_FIELD.CITY]: billingCityOption,
    [FORM_FIELD.COUNTRY]: billingCountryOption,
    [FORM_FIELD.POSTAL_CODE]: billingPostalCodeOption
  })

  const [editMode, setEditMode] = useState(false)

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: getFormValues()
    },
    ADDRESS_FORM_SCHEMA
  )

  const { handleSubmit } = useSubmitUpdateBillingAddress(form, setEditMode)

  const toggleEditMode = () => {
    setEditMode(!editMode)
    form.reset(getFormValues())
  }

  return (
    <Card
      className={cn('mb-6 p-4 rounded-lg', {
        'border-2 border-primary': editMode
      })}
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium">Billing Address Information</CardTitle>
        <Button variant="ghost" disabled={isParentChildScope} onClick={toggleEditMode}>
          <PenIcon className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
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
