'use client'
import React from 'react'
import { useParentChildrenControl } from '../../../../../context/parent-children-provider'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useParentChildren } from '../../../../../services/query/useParentChildren'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'
import { Select } from '../../../../common/form/components/form-select'
import { ViewLoadingSelect } from '../../../../common/view-loading/view-loading-select'

export const SelectorStudents = () => {
  const { organization } = useOrganization()
  const { data, isError, isPending, error } = useParentChildren([
    organization,
    {
      includePendingRelations: true
    }
  ])
  const { selectedChild, handleChildSelect, clearChildren } = useParentChildrenControl()

  if (isPending) {
    return <ViewLoadingSelect className="w-[180px] h-10" />
  }

  if (isError) {
    return catchAxiosError(error)
  }

  return (
    <Select
      options={data.organizationOptions}
      value={selectedChild}
      onChange={handleChildSelect}
      placeholder="Select student"
      searchPlaceholder="Search student"
      onClear={clearChildren}
      showClearButton
    />
  )
}
