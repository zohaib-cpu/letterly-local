'use client'

import React from 'react'
import { TableDocumentTags } from './partials/table-document-tags'
import { FiltersDocumentTagHeader } from '@/components/pages/admin/admin-organization-document-tag-management/partials/filters-document-tag-header'
import { useFiltersContext } from '@/context/filters/filters-provider'

export const AdminOrganizationDocumentTagManagement = () => {
  const filterProps = useFiltersContext()

  return (
    <section className="space-y-2">
      <FiltersDocumentTagHeader {...filterProps} />
      <TableDocumentTags {...filterProps} />
    </section>
  )
}
