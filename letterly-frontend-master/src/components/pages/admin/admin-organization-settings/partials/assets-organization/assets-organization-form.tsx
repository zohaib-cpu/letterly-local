'use client'

import React from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { FormProvider } from 'react-hook-form'
import { FORM_FIELD, FORM_LABEL } from './consts'
import { OrganizationDto } from '@/services/LetterlyApi'
import { FormImageUpload } from '@/components/common/form/components/file-upload-field'
import { ASSETS_ORGANIZATION_SCHEMA } from './schemas'
import { processFiles } from '@/utils/processFiles'
import { useUpdateOrganizationAssets } from './hooks/useUpdateOrganizationAssets'

export const AssetsOrganizationForm: React.FC<OrganizationDto> = ({
  logo,
  banner,
  favicon,
  id
}) => {
  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.LOGO]: {
          filesToUpload: [],
          initialFiles: processFiles(logo),
          filesToRemove: []
        },
        [FORM_FIELD.HEADER_BANNER]: {
          filesToUpload: [],
          initialFiles: processFiles(banner),
          filesToRemove: []
        },
        [FORM_FIELD.FAVICON]: {
          filesToUpload: [],
          initialFiles: processFiles(favicon),
          filesToRemove: []
        }
      }
    },
    ASSETS_ORGANIZATION_SCHEMA
  )

  const handleSubmit = useUpdateOrganizationAssets({ id: String(id) })

  return (
    <section>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
          <div className="border p-4 rounded-md space-y-4">
            <FormImageUpload
              accept={{ 'image/*': ['.png', '.jpg', '.jpeg'] }}
              name={FORM_FIELD.FAVICON}
              // @ts-expect-error -- api type
              initialFiles={processFiles(favicon, true) || []}
              className="w-1/2"
              classNameImage="max-h-[48px] w-12"
              label={FORM_LABEL[FORM_FIELD.FAVICON]}
            />
            <FormImageUpload
              accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.svg'] }}
              name={FORM_FIELD.LOGO}
              // @ts-expect-error -- api type
              initialFiles={processFiles(logo, true) || []}
              className="w-1/2"
              classNameImage="max-h-[70px] w-40"
              label={FORM_LABEL[FORM_FIELD.LOGO]}
            />
            <FormImageUpload
              accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.svg'] }}
              name={FORM_FIELD.HEADER_BANNER}
              // @ts-expect-error -- api type
              initialFiles={processFiles(banner, true) || []}
              classNameImage="max-h-[107px] w-full"
              label={FORM_LABEL[FORM_FIELD.HEADER_BANNER]}
            />
          </div>

          <SubmitButton>Save Assets</SubmitButton>
        </form>
      </FormProvider>
    </section>
  )
}
