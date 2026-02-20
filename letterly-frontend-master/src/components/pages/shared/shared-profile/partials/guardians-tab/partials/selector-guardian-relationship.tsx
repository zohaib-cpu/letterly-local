import React from 'react'
import { useOrganization } from '../../../../../../../hooks/useOrganization'
import { useFilters } from '../../../../../../../services/query/useFilters'
import { FormSelect } from '../../../../../../common/form/components/form-select'
import { ViewLoadingSelect } from '../../../../../../common/view-loading/view-loading-select'
import { FORM_FIELD, FORM_LABEL, FORM_PLACEHOLDER } from '../../consts'
import { ViewError } from '@/components/common/view-error/view-error'

export const SelectorGuardianRelationship: React.FC<{ editMode: boolean }> = (props) => {
  const { editMode } = props
  const { organization } = useOrganization()
  const { data, isPending, isError, error } = useFilters([{ organization }])

  if (isPending) {
    return <ViewLoadingSelect />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <FormSelect
      name={FORM_FIELD.RELATIONSHIP}
      placeholder={FORM_PLACEHOLDER[FORM_FIELD.RELATIONSHIP]}
      label={FORM_LABEL[FORM_FIELD.RELATIONSHIP]}
      {...(editMode && { required: true })}
      options={data?.userLinkTypes || []}
      disabled={!editMode}
      className="w-full"
      wrapperClass="space-y-2 grid lg:grid-cols-[100px_1fr] items-center gap-4"
    />
  )
}
