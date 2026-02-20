import React from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FormProvider } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { SubmitButton } from '@/components/common/form/components/form-btn-submit'
import { DialogClose } from '@/components/ui/dialog'
import { useDialogContext } from '../../../../../../common/form/dialog-form/dialog-provider'
import { OrganizationDto } from '@/services/LetterlyApi'
import { ORGANIZATION_SCHEMA } from '../schemas'
import { FormText } from '../../../../../../common/form/components/form-text'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../consts'
import { FormSwitch } from '../../../../../../common/form/components/form-switch'
import { useSubmitAddOrganization } from '../hooks/useSubmitAddOrganization'
import { OrganizationCategoriesSelect } from './organization-categories-select'
import { FormImageUpload } from '../../../../../../common/form/components/file-upload-field'
import { FormTextArea } from '../../../../../../common/form/components/form-textarea'
import { createSelectOptionSafe } from '@/utils/create-select-option-safe'
import { CloneOrganizationSelect } from './clone-organization-select'
import { OrganizationDialogProps } from '../types'
import { useSubmitUpdateOrganization } from '../hooks/useSubmitUpdateOrganization'
import { processFiles } from '@/utils/processFiles'
import { FormNumber } from '@/components/common/form/components/form-number'
import {
  SHARED_FORM_FIELD,
  SHARED_FORM_PLACEHOLDER
} from '@/components/common/form/shared-form-fields/consts'
import { FormPhoneNumber } from '@/components/common/form/components/form-phone-number'

export const OrganizationDialog = (props: OrganizationDialogProps) => {
  const { isEdit } = props

  const { dialogData } = useDialogContext<OrganizationDto>()
  const {
    active,
    meetingPortal,
    organizationName,
    organizationShortName,
    pointOfContactName,
    pointOfContactEmailAddress,
    pointOfContactPhoneNumber,
    notes,
    organizationCategory,
    isTemplate,
    logo,
    videoMaxFileSize,
    documentMaxFileSize,
    frontendUrl
  } = dialogData

  const submitCreate = useSubmitAddOrganization()
  const submitUpdate = useSubmitUpdateOrganization()

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.ACTIVE]: active ?? false,
        [FORM_FIELD.MEETING_PORTAL]: meetingPortal ?? false,
        [FORM_FIELD.TEMPLATE]: isTemplate ?? false,
        [FORM_FIELD.NAME]: organizationName ?? '',
        [FORM_FIELD.SHORT_NAME]: organizationShortName ?? '',
        [FORM_FIELD.POINT_OF_CONTACT]: pointOfContactName ?? '',
        [FORM_FIELD.POINT_OF_CONTACT_EMAIL]: pointOfContactEmailAddress ?? '',
        [SHARED_FORM_FIELD.PHONE_NUMBER]: pointOfContactPhoneNumber ?? '',
        [FORM_FIELD.NOTES]: notes ?? '',
        [FORM_FIELD.VIDEO_MAX_FILE_SIZE]: videoMaxFileSize
          ? videoMaxFileSize / (1000 * 1000)
          : undefined,
        [FORM_FIELD.DOCUMENT_MAX_FILE_SIZE]: documentMaxFileSize
          ? documentMaxFileSize / (1000 * 1000)
          : undefined,
        [FORM_FIELD.LOGO]: {
          filesToUpload: [],
          initialFiles: processFiles(logo),
          filesToRemove: []
        },
        [FORM_FIELD.ORGANIZATION_CATEGORIES]: createSelectOptionSafe(
          organizationCategory,
          'organizationCategoryName'
        ),
        [FORM_FIELD.FRONTEND_URL]: frontendUrl ?? ''
      }
    },
    ORGANIZATION_SCHEMA
  )

  const onSubmit = form.handleSubmit(isEdit ? submitUpdate : submitCreate)

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex gap-4 flex-col">
        <div className="grid grid-cols-2 gap-4">
          <FormText
            label={FORM_LABEL[FORM_FIELD.NAME]}
            name={FORM_FIELD.NAME}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.NAME]}
            required
            wrapperClass="space-y-2"
            className="w-full"
          />
          <FormText
            label={FORM_LABEL[FORM_FIELD.SHORT_NAME]}
            name={FORM_FIELD.SHORT_NAME}
            required
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.SHORT_NAME]}
            wrapperClass="space-y-2"
            className="w-full"
          />
          <OrganizationCategoriesSelect />
          {!isEdit && <CloneOrganizationSelect />}
          <FormText
            label={FORM_LABEL[FORM_FIELD.POINT_OF_CONTACT]}
            name={FORM_FIELD.POINT_OF_CONTACT}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.POINT_OF_CONTACT]}
            required
            wrapperClass="space-y-2"
            className="w-full"
          />
          <FormText
            label={FORM_LABEL[FORM_FIELD.POINT_OF_CONTACT_EMAIL]}
            name={FORM_FIELD.POINT_OF_CONTACT_EMAIL}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.POINT_OF_CONTACT_EMAIL]}
            required
            wrapperClass="space-y-2"
            className="w-full"
            type="email"
          />
          <FormPhoneNumber
            name={SHARED_FORM_FIELD.PHONE_NUMBER}
            placeholder={SHARED_FORM_PLACEHOLDER[SHARED_FORM_FIELD.PHONE_NUMBER]}
            label="Point of Contact Phone Number"
            wrapperClass="w-full"
            className="w-full"
            required
          />
          <FormNumber
            name={FORM_FIELD.VIDEO_MAX_FILE_SIZE}
            label={FORM_LABEL[FORM_FIELD.VIDEO_MAX_FILE_SIZE]}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.VIDEO_MAX_FILE_SIZE]}
          />
          <FormNumber
            name={FORM_FIELD.DOCUMENT_MAX_FILE_SIZE}
            label={FORM_LABEL[FORM_FIELD.DOCUMENT_MAX_FILE_SIZE]}
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.DOCUMENT_MAX_FILE_SIZE]}
          />
          <FormText
            name={FORM_FIELD.FRONTEND_URL}
            label={FORM_LABEL[FORM_FIELD.FRONTEND_URL]}
            type="text"
            placeholder={FORM_PLACEHOLDER[FORM_FIELD.FRONTEND_URL]}
            className="w-full"
          />
        </div>
        <FormTextArea
          label={FORM_LABEL[FORM_FIELD.NOTES]}
          name={FORM_FIELD.NOTES}
          placeholder={FORM_PLACEHOLDER[FORM_FIELD.NOTES]}
          className="resize-none"
        />
        <div className="grid grid-cols-2 gap-4">
          <FormImageUpload
            accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.svg'] }}
            name={FORM_FIELD.LOGO}
            // @ts-expect-error -- api type
            initialFiles={processFiles(logo, true) || []}
            classNameList="w-2/4"
            label={FORM_LABEL[FORM_FIELD.LOGO]}
          />
        </div>
        <FormSwitch
          label={FORM_LABEL[FORM_FIELD.MEETING_PORTAL]}
          name={FORM_FIELD.MEETING_PORTAL}
          wrapperClass="space-y-2"
        />
        <FormSwitch
          label={FORM_LABEL[FORM_FIELD.TEMPLATE]}
          name={FORM_FIELD.TEMPLATE}
          wrapperClass="space-y-2"
        />
        <FormSwitch
          label={FORM_LABEL[FORM_FIELD.ACTIVE]}
          name={FORM_FIELD.ACTIVE}
          wrapperClass="space-y-2"
        />
        <div className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="outlined" type="button">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton>{isEdit ? 'Update Organization' : 'Add Organization'}</SubmitButton>
        </div>
      </form>
    </FormProvider>
  )
}
