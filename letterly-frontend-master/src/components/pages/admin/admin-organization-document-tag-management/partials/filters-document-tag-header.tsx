import { AddNewDocumentTag } from '@/components/pages/admin/admin-organization-document-tag-management/partials/document-tag-dialog/add-new-document-tag'
import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersDocumentTagHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={[]}
      filtersData={{}}
      header={'Document Tag Management'}
      isSearchVisible={false}
      isFiltersVisible={false}
      headerComponent={<AddNewDocumentTag />}
      {...props}
    />
  )
}
