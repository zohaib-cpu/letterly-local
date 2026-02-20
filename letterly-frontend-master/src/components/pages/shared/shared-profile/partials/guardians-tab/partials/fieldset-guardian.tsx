import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { UserGuardianDto } from '../../../../../../../services/LetterlyApi'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../consts'
import { SelectorCity } from '../../personal-tab/fieldset-address-details/partials/selector-city'
import { SelectorCountry } from '../../personal-tab/fieldset-address-details/partials/selector-country'
import { SelectorPostalCode } from '../../personal-tab/fieldset-address-details/partials/selector-postal-code'
import { SelectorStateProvince } from '../../personal-tab/fieldset-address-details/partials/selector-state-province'
import { GUARDIANS_FORM_SCHEMA } from '../schemas'
import { useSubmitUpdateGuardians } from '../hooks/useSubmitUpdateGuardians'
import { Card, CardContent } from '@/components/ui/card'
import { Form as FormProvider } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { FormText } from '@/components/common/form/components/form-text'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import React, { useState } from 'react'
import { PenIcon } from 'lucide-react'
import { SelectorGuardianRelationship } from './selector-guardian-relationship'
import { cn } from '@/utils/cn'
import { useAdminSubmitUpdateGuardians } from '../hooks/useAdminSubmitUpdateGuardians'
import { useScope } from '@/hooks/useScope'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_LABEL,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import { FormPhoneNumber } from '@/components/common/form/components/form-phone-number'

export const FieldsetGuardian: React.FC<
  UserGuardianDto & { guardianNumber: number; isParentChildScope: boolean }
> = (props) => {
  const {
    id,
    city,
    country,
    firstName,
    lastName,
    userEmail,
    userPhone,
    stateProvince,
    postalCode,
    userType,
    address1,
    guardianNumber,
    isParentChildScope
  } = props

  const { isAdminScope } = useScope()
  const [editMode, setEditMode] = useState(false)

  const getFormValues = () => ({
    [FORM_FIELD.GUARDIAN_ID]: id,
    [FORM_FIELD.RELATIONSHIP]: {
      label: userType.userType,
      value: Number(userType.id),
      id: Number(userType.id)
    },
    [FORM_FIELD.FIRST_NAME]: firstName,
    [FORM_FIELD.LAST_NAME]: lastName,
    [FORM_FIELD.EMAIL]: userEmail.email,
    [SHARED_FORM_FIELD.PHONE_NUMBER]: userPhone?.phoneNumber ?? '',
    [FORM_FIELD.STREET]: address1,
    [FORM_FIELD.CITY]: createSelectOptionSafe(city, 'cityName'),
    [FORM_FIELD.POSTAL_CODE]: createSelectOptionSafe(postalCode, 'postalCode'),
    [FORM_FIELD.STATE_PROVINCE]: createSelectOptionSafe(stateProvince, 'stateName'),
    [FORM_FIELD.COUNTRY]: createSelectOptionSafe(country, 'countryName')
  })

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: getFormValues()
    },
    GUARDIANS_FORM_SCHEMA
  )

  const { handleSubmit: userHandleSubmit } = useSubmitUpdateGuardians(form, setEditMode)
  const { handleSubmit: adminHandleSubmit } = useAdminSubmitUpdateGuardians(form, setEditMode)

  const handleSubmit = isAdminScope ? adminHandleSubmit : userHandleSubmit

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
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="flex items-center grid-cols-2 justify-between space-x-2 mb-4">
              <div className="flex items-center gap-2">Guardian {guardianNumber + 1}</div>
              <Button
                disabled={isParentChildScope}
                type="button"
                variant="ghost"
                onClick={toggleEditMode}
              >
                <PenIcon className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <SelectorGuardianRelationship editMode={editMode} />
                <FormText
                  name={FORM_FIELD.FIRST_NAME}
                  label={FORM_LABEL[FORM_FIELD.FIRST_NAME]}
                  placeholder={FORM_PLACEHOLDER[FORM_FIELD.FIRST_NAME]}
                  {...(editMode && { required: true })}
                  className="w-full"
                  wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
                  disabled={!editMode}
                  variant="form"
                />
                <FormText
                  name={FORM_FIELD.LAST_NAME}
                  label={FORM_LABEL[FORM_FIELD.LAST_NAME]}
                  placeholder={FORM_PLACEHOLDER[FORM_FIELD.LAST_NAME]}
                  {...(editMode && { required: true })}
                  className="w-full"
                  wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
                  disabled={!editMode}
                  variant="form"
                />
                <FormText
                  name={FORM_FIELD.EMAIL}
                  label={FORM_LABEL[FORM_FIELD.EMAIL]}
                  placeholder={FORM_PLACEHOLDER[FORM_FIELD.EMAIL]}
                  {...(editMode && { required: true })}
                  className="w-full"
                  wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4 [&>div]:flex"
                  disabled={!editMode}
                  variant="form"
                />
                <FormPhoneNumber
                  name={SHARED_FORM_FIELD.PHONE_NUMBER}
                  placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.PHONE_NUMBER]}
                  label={SHARED_FORM_LABEL[SHARED_FORM_FIELD.PHONE_NUMBER]}
                  className="w-full"
                  wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4 [&>div]:flex"
                  variant="form"
                  disabled={!editMode}
                />
              </div>
              <div>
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
                <SelectorCountry editMode={editMode} />
                <SelectorStateProvince editMode={editMode} />
                <SelectorCity editMode={editMode} />
                <SelectorPostalCode editMode={editMode} />
              </div>
            </div>
            {editMode && (
              <div className="flex justify-end space-x-2 mt-4">
                <Button variant="outlined" onClick={toggleEditMode}>
                  Close
                </Button>
                <SubmitButton className="bg-primary text-white">Save</SubmitButton>
              </div>
            )}
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  )
}
