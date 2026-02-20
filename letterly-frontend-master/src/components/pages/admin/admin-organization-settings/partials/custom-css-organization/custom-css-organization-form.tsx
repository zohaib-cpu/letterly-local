'use client'

import React from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormProvider } from 'react-hook-form'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { OrganizationDto } from '@/services/LetterlyApi'
import { FormCSSEditor } from '@/components/common/form/components/form-css-editor'
import { CUSTOM_CSS_SCHEMA } from './schemas'
import { useUpdateOrganizationCustomCSS } from './hooks/useUpdateOrganizationCustomCSS'

export const CustomCSSOrganizationForm: React.FC<OrganizationDto> = ({ css, id }) => {
  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.CUSTOM_CSS]: css ?? ''
      }
    },
    CUSTOM_CSS_SCHEMA
  )

  const handleSubmit = useUpdateOrganizationCustomCSS({ id: String(id) })

  return (
    <section>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
          <div className="border p-4 rounded-md space-y-4">
            <FormCSSEditor
              name={FORM_FIELD.CUSTOM_CSS}
              label={FORM_LABEL[FORM_FIELD.CUSTOM_CSS]}
              height="300px"
            />
          </div>

          <SubmitButton>Save</SubmitButton>
        </form>
      </FormProvider>
    </section>
  )
}
