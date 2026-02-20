'use client'

import React from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormProvider } from 'react-hook-form'
import { FormColorPicker } from '@/components/common/form/components/form-color-picker'
import { COLOR_ORGANIZATION_SCHEMA } from './schemas'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { OrganizationColorsDto, OrganizationDto } from '@/services/LetterlyApi'
import { useUpdateOrganizationColors } from './hooks/useUpdateOrganizationColors'

export const ColorsOrganizationForm: React.FC<{
  colors?: OrganizationColorsDto
  organizationId: OrganizationDto['id']
}> = ({ colors, organizationId }) => {
  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.PRIMARY]: colors?.primary ?? '',
        [FORM_FIELD.SECONDARY]: colors?.secondary ?? '',
        [FORM_FIELD.GRAY_500]: colors?.gray500 ?? '',
        [FORM_FIELD.GRADIENT_MAIN_START]: colors?.gradientMainStart ?? '',
        [FORM_FIELD.GRADIENT_MAIN_END]: colors?.gradientMainEnd ?? '',
        [FORM_FIELD.BODY]: colors?.body ?? ''
      }
    },
    COLOR_ORGANIZATION_SCHEMA
  )

  const handleSubmit = useUpdateOrganizationColors({ id: String(organizationId) })

  return (
    <section>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
          <div className="border p-4 rounded-md">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormColorPicker
                name={FORM_FIELD.PRIMARY}
                label={FORM_LABEL[FORM_FIELD.PRIMARY]}
                variant="solid"
              />
              <FormColorPicker
                name={FORM_FIELD.SECONDARY}
                label={FORM_LABEL[FORM_FIELD.SECONDARY]}
                variant="solid"
              />
              <FormColorPicker
                name={FORM_FIELD.GRAY_500}
                label={FORM_LABEL[FORM_FIELD.GRAY_500]}
                variant="solid"
              />
              <FormColorPicker
                name={FORM_FIELD.GRADIENT_MAIN_START}
                label={FORM_LABEL[FORM_FIELD.GRADIENT_MAIN_START]}
                variant="solid"
              />
              <FormColorPicker
                name={FORM_FIELD.GRADIENT_MAIN_END}
                label={FORM_LABEL[FORM_FIELD.GRADIENT_MAIN_END]}
                variant="solid"
              />
              <FormColorPicker
                name={FORM_FIELD.BODY}
                label={FORM_LABEL[FORM_FIELD.BODY]}
                variant="solid"
              />
            </div>
          </div>

          <SubmitButton>Save Colors</SubmitButton>
        </form>
      </FormProvider>
    </section>
  )
}
