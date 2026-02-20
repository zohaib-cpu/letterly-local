'use client'
import React from 'react'
import { useAdminOrganizationControl } from '../../../../../context/admin-organization-provider'
import { Select } from '@/components/common/form/components/form-select'
import { ViewLoadingSelect } from '../../../../common/view-loading/view-loading-select'
import { ViewError } from '@/components/common/view-error/view-error'

export const SelectorOrganization = () => {
  const { selectedOrganization, handleOrganizationSelect, clearOrganization, organizationsData } =
    useAdminOrganizationControl()

  if (organizationsData.isPending) {
    return <ViewLoadingSelect className="w-[180px] h-10" />
  }

  if (organizationsData.isError) {
    return <ViewError error={organizationsData.error} />
  }

  return (
    <Select
      options={organizationsData.data.organizationOptions}
      value={selectedOrganization}
      onChange={handleOrganizationSelect}
      placeholder="Select organization"
      searchPlaceholder="Search organization"
      onClear={clearOrganization}
      showClearButton
      className="w-full mx-2.5"
    />
  )
}
