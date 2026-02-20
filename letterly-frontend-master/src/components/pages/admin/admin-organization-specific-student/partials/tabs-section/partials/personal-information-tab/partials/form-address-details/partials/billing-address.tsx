import { PenIcon } from 'lucide-react'
import React, { useState } from 'react'
import { useSubmitUpdateBillingAddress } from '../hooks/useSubmitUpdateBillingAddress'
import { ADDRESS_FORM_SCHEMA } from '../schemas'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { FormText } from '@/components/common/form/components/form-text'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { useAdminSpecificStudent } from '@/services/query/useAdminSpecificStudent'
import { cn } from '@/utils/cn'
import { ViewLoadingVerificationBox } from '@/components/common/view-loading/view-loading-verification-box'
import { ViewError } from '@/components/common/view-error/view-error'
import { useOrganization } from '@/hooks/useOrganization'
import { useStudentId } from '@/hooks/useStudentId'
import { SelectorCountry } from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-address-details/partials/selector-country'
import { SelectorCity } from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-address-details/partials/selector-city'
import { SelectorStateProvince } from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-address-details/partials/selector-state-province'
import { SelectorPostalCode } from '@/components/pages/shared/shared-profile/partials/personal-tab/fieldset-address-details/partials/selector-postal-code'

export const BillingAddress = () => {
  const { organization } = useOrganization()
  const { studentId } = useStudentId()

  const { data, isPending, isError, error } = useAdminSpecificStudent([
    String(studentId),
    organization
  ])
  const [editMode, setEditMode] = useState(false)

  const getFormValues = () => ({
    [FORM_FIELD.STREET]: data?.rawData?.billingAddress1 || '',
    [FORM_FIELD.STATE_PROVINCE]: data?.studentBillingStateProvinceOption,
    [FORM_FIELD.CITY]: data?.studentBillingCityOption,
    [FORM_FIELD.COUNTRY]: data?.studentBillingCountryOption,
    [FORM_FIELD.POSTAL_CODE]: data?.studentBillingPostalCodeOption
  })

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: getFormValues()
    },
    ADDRESS_FORM_SCHEMA
  )

  const { handleSubmit } = useSubmitUpdateBillingAddress(form, studentId, setEditMode)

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
        <CardTitle className="text-lg font-medium">Billing Information</CardTitle>
        <Button variant="ghost" onClick={toggleEditMode}>
          <PenIcon className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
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
