import { useFiltersAdmin } from '@/services/query/useFiltersAdmin'
import { FormSelect } from '@/components/common/form/components/form-select'

import { ViewLoadingSelect } from '@/components/common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'
import React from 'react'
import {
  FORM_FIELD,
  FORM_PLACEHOLDER,
  FORM_LABEL
} from '@/components/pages/admin/admin-organization-users/partials/dialog-users/consts'

export const SelectorUserType: React.FC = () => {
  const { data, isPending, isError, error } = useFiltersAdmin([{ includeInactive: 'false' }])

  if (isPending) {
    return <ViewLoadingSelect label />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <FormSelect
      name={FORM_FIELD.USER_TYPE}
      label={FORM_LABEL[FORM_FIELD.USER_TYPE]}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.USER_TYPE]}
      className="w-full"
      options={data.userTypes}
      required
    />
  )
}
