import { useLetterlyAdministratorOrganizations } from '@/services/query/useLetterlyAdministratorOrganizations'
import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import { FormSelect } from '@/components/common/form/components/form-select'
import {
  FORM_FIELD,
  FORM_LABEL,
  FORM_PLACEHOLDER
} from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/dialog-users/consts'
import React from 'react'

export const SelectorOrganization: React.FC = () => {
  const { data, isPending, isError, error } = useLetterlyAdministratorOrganizations([])

  if (isPending) {
    return <ViewLoadingSelect label />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <FormSelect
      name={FORM_FIELD.ORGANIZATION}
      label={FORM_LABEL[FORM_FIELD.ORGANIZATION]}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.ORGANIZATION]}
      className="w-full"
      options={data?.organizationOptions}
      required
    />
  )
}
